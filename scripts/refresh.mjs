#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "ecosystem.json");
const README_PATH = path.join(ROOT, "README.md");

const START_MARKER = "<!-- ECOSYSTEM:START -->";
const END_MARKER = "<!-- ECOSYSTEM:END -->";

const args = new Set(process.argv.slice(2));
const checkOnly = args.has("--check");
const discoverMode = args.has("--discover");

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

function headers() {
  const h = {
    Accept: "application/vnd.github+json",
    "User-Agent": "AIKitLLC-awesome-blood-refresh",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function ghGet(apiPath) {
  const res = await fetch(`https://api.github.com${apiPath}`, { headers: headers() });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    const err = new Error(`GitHub API ${res.status} for ${apiPath}: ${msg.slice(0, 160)}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

function cleanText(str, maxLen = 140) {
  if (!str || typeof str !== "string") return "";
  const oneLine = str.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim();
  return oneLine.length > maxLen ? `${oneLine.slice(0, maxLen - 1).trimEnd()}…` : oneLine;
}

function fmtStars(n) {
  if (typeof n !== "number") return "—";
  return n.toLocaleString("en-US");
}

function fmtDate(iso) {
  if (!iso || typeof iso !== "string") return "—";
  return iso.slice(0, 10);
}

function renderCatalog(data) {
  const lines = [];
  const totalRepos = data.repos.filter(r => r.category !== "disambiguation" && !r.missing).length;
  const archivedCount = data.repos.filter(r => r.archived).length;
  const totalStars = data.repos
    .filter(r => r.category !== "disambiguation" && typeof r.stars === "number")
    .reduce((sum, r) => sum + r.stars, 0);

  lines.push(
    `> **Snapshot:** \`${fmtDate(data.generatedAt)}\` · **${totalRepos}** verified Blood ecosystem repositories · **${fmtStars(totalStars)}** combined stars${archivedCount ? ` · ${archivedCount} archived` : ""} · Refreshed daily via GitHub API.`
  );
  lines.push("");

  // Table of contents
  lines.push("## Contents");
  lines.push("");
  for (const cat of data.categories) {
    const count = data.repos.filter(r => r.category === cat.id && !r.missing).length;
    if (!count) continue;
    const anchor = cat.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    lines.push(`- [${cat.title}](#${anchor}) (${count})`);
  }
  lines.push("");

  for (const cat of data.categories) {
    const items = data.repos
      .filter(r => r.category === cat.id && !r.missing)
      .sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || a.fullName.localeCompare(b.fullName));
    if (!items.length) continue;

    lines.push(`## ${cat.title}`);
    lines.push("");
    lines.push(cat.description);
    lines.push("");
    lines.push("| Repository | Stars | Updated | License | Summary |");
    lines.push("| --- | ---: | --- | --- | --- |");

    for (const r of items) {
      const name = r.archived ? `~~[${r.fullName}](${r.url})~~ (archived)` : `[${r.fullName}](${r.url})`;
      const summary = cleanText(r.note || r.description || "—");
      const lic = r.license || "—";
      lines.push(`| ${name} | ${fmtStars(r.stars)} | ${fmtDate(r.pushedAt)} | ${lic} | ${summary} |`);
    }
    lines.push("");
  }

  return lines.join("\n").trimEnd();
}

function validateCatalog(data) {
  if (!data || !Array.isArray(data.categories) || !Array.isArray(data.repos)) {
    throw new Error("Invalid ecosystem.json structure");
  }
  const catIds = new Set(data.categories.map(c => c.id));
  const seen = new Set();
  for (const entry of data.repos) {
    if (!entry.fullName || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(entry.fullName)) {
      throw new Error(`Invalid fullName: ${JSON.stringify(entry.fullName)}`);
    }
    const key = entry.fullName.toLowerCase();
    if (seen.has(key)) throw new Error(`Duplicate repo: ${entry.fullName}`);
    seen.add(key);
    if (!catIds.has(entry.category)) {
      throw new Error(`Unknown category ${entry.category} for ${entry.fullName}`);
    }
  }
}

async function refreshMetadata(data) {
  const updated = [];
  let missingCount = 0;
  let errorCount = 0;

  // Bounded concurrency (6) to stay polite to GitHub API
  const concurrency = 6;
  const queue = [...data.repos];
  const results = new Map();

  async function worker() {
    while (queue.length) {
      const entry = queue.shift();
      try {
        const meta = await ghGet(`/repos/${entry.fullName}`);
        results.set(entry.fullName, {
          fullName: meta.full_name,
          category: entry.category,
          ...(entry.note ? { note: entry.note } : {}),
          url: meta.html_url,
          homepage: meta.homepage || null,
          description: cleanText(meta.description, 220) || null,
          stars: meta.stargazers_count,
          forks: meta.forks_count,
          openIssues: meta.open_issues_count,
          language: meta.language || null,
          license: meta.license?.spdx_id && meta.license.spdx_id !== "NOASSERTION" ? meta.license.spdx_id : null,
          pushedAt: meta.pushed_at,
          archived: Boolean(meta.archived),
          missing: false,
        });
      } catch (err) {
        if (err.status === 404) {
          missingCount += 1;
          results.set(entry.fullName, { ...entry, missing: true });
          console.warn(`MISSING (404): ${entry.fullName}`);
        } else {
          errorCount += 1;
          results.set(entry.fullName, entry);
          console.warn(`WARN (${err.status ?? "err"}): ${entry.fullName} -> ${err.message}`);
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  for (const entry of data.repos) {
    updated.push(results.get(entry.fullName));
  }

  // Keep deterministic order: category order, then stars desc, then fullName asc
  const catOrder = new Map(data.categories.map((c, idx) => [c.id, idx]));
  updated.sort((a, b) => {
    const ca = catOrder.get(a.category) ?? 999;
    const cb = catOrder.get(b.category) ?? 999;
    if (ca !== cb) return ca - cb;
    return (b.stars ?? -1) - (a.stars ?? -1) || a.fullName.localeCompare(b.fullName);
  });

  if (errorCount > 0 && errorCount === data.repos.length) {
    throw new Error("All GitHub API requests failed; refusing to overwrite catalog");
  }

  return {
    data: {
      ...data,
      generatedAt: new Date().toISOString(),
      repos: updated,
    },
    missingCount,
    errorCount,
  };
}

async function discoverNew(data) {
  const known = new Set(data.repos.map(r => r.fullName.toLowerCase()));
  known.add("aikitllc/awesome-blood");
  const queries = [
    "topic:blood-lang",
    '"written in Blood"',
    '"anomalyco/blood"',
  ];
  const found = new Map();
  for (const q of queries) {
    try {
      const res = await ghGet(`/search/repositories?q=${encodeURIComponent(q)}&sort=stars&per_page=25`);
      for (const r of res.items ?? []) {
        if (r.fork || r.archived) continue;
        const key = r.full_name.toLowerCase();
        if (known.has(key) || found.has(key)) continue;
        found.set(key, {
          fullName: r.full_name,
          stars: r.stargazers_count,
          pushedAt: fmtDate(r.pushed_at),
          description: cleanText(r.description, 110),
          url: r.html_url,
        });
      }
    } catch (err) {
      console.warn(`DISCOVER WARN [${q}]: ${err.message}`);
    }
  }
  const ranked = [...found.values()].sort((a, b) => b.stars - a.stars).slice(0, 20);
  console.log(JSON.stringify({ discoveredCount: ranked.length, candidates: ranked }, null, 2));
}

function updateReadme(rendered) {
  const readme = fs.readFileSync(README_PATH, "utf8");
  const sIdx = readme.indexOf(START_MARKER);
  const eIdx = readme.indexOf(END_MARKER);
  if (sIdx === -1 || eIdx === -1 || eIdx <= sIdx) {
    throw new Error(`Missing ${START_MARKER} / ${END_MARKER} markers in README.md`);
  }
  const next = `${readme.slice(0, sIdx + START_MARKER.length)}\n\n${rendered}\n\n${readme.slice(eIdx)}`;
  fs.writeFileSync(README_PATH, next);
}

async function main() {
  const raw = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  validateCatalog(raw);

  if (checkOnly) {
    const rendered = renderCatalog(raw);
    const readme = fs.readFileSync(README_PATH, "utf8");
    if (!readme.includes(START_MARKER) || !readme.includes(END_MARKER)) {
      throw new Error("README.md markers missing");
    }
    console.log(`CHECK OK: ${raw.repos.length} repos across ${raw.categories.length} categories (${rendered.length} bytes rendered)`);
    return;
  }

  if (discoverMode) {
    await discoverNew(raw);
    return;
  }

  const { data, missingCount, errorCount } = await refreshMetadata(raw);
  validateCatalog(data);
  fs.writeFileSync(DATA_PATH, `${JSON.stringify(data, null, 2)}\n`);
  updateReadme(renderCatalog(data));
  console.log(`REFRESH OK: ${data.repos.length} repos updated (missing=${missingCount}, transientErrors=${errorCount})`);
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
