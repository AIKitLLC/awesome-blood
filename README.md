# Awesome Blood [![Daily Refresh](https://github.com/AIKitLLC/awesome-blood/actions/workflows/daily-refresh.yml/badge.svg)](https://github.com/AIKitLLC/awesome-blood/actions/workflows/daily-refresh.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A curated directory for finding tools, frameworks, apps, and learning resources built with the **Blood** programming language ([`anomalyco/blood`](https://github.com/anomalyco/blood), [blood-lang.org](https://blood-lang.org/)). Maintained by [AI Kit](https://ai-kit.net) through AI Kit Studio, with GitHub metadata refreshed daily.

**[Browse categories](#contents)** · **[JSON data](data/ecosystem.json)** · **[Guides](#articles--external-guides)** · **[Suggest a project](CONTRIBUTING.md)** · **[AI Kit](https://ai-kit.net)**

> [!WARNING]
> **Pre-alpha notice:** Upstream `anomalyco/blood` is explicitly pre-alpha — expect breaking changes before 1.0, unfinished ownership-checker edge cases, and unaudited cryptography packages (`std.crypto`, `pkg/tls`, `pkg/jwt`). Evaluate for experiments, tooling, and benchmarks rather than production security boundaries.

> [!NOTE]
> **Disambiguation:** This directory tracks **Anomaly's Blood** (`anomalyco/blood`, launched December 2026 — LLVM + Wasm, compile-time ownership without GC/lifetimes, typed `needs`/`fails` effects). It is unrelated to [`jkindrix/blood`](https://github.com/jkindrix/blood) (separate research compiler) and Blood32 (esolang).

## Quick Start

1. Jump to the [catalog contents](#contents), or start with the [official Blood repository](https://github.com/anomalyco/blood) and [blood-lang.org](https://blood-lang.org/).
2. Give your agent the machine-readable catalog: [raw ecosystem JSON](https://raw.githubusercontent.com/AIKitLLC/awesome-blood/main/data/ecosystem.json).
3. To work locally, clone this repository and validate it with Node.js 22+ (no npm dependencies):

```bash
git clone https://github.com/AIKitLLC/awesome-blood.git
cd awesome-blood
node scripts/refresh.mjs --check
```

## More from AI Kit

- [UI UX Pro Max — AI Kit Edition](https://github.com/AIKitLLC/ui-ux-pro-max-skill) — Design skill for AI coding agents covering UI/UX, game design, and 3D, with a [master prompt](https://github.com/AIKitLLC/ui-ux-pro-max-skill/blob/main/MASTER-PROMPT.txt) and a [skill taxonomy](https://github.com/AIKitLLC/ui-ux-pro-max-skill/blob/main/docs/SKILL-TAXONOMY.md).
- [Game & Product Design Skills — AI Kit Edition](https://github.com/AIKitLLC/game-product-design-skills) — Standalone skill for game and product design: tactics, psychology, economy, polish, one-page design maps, and realistic 3D prompting.
- [AI Kit Fleet](https://github.com/AIKitLLC/aikit-fleet) — SDKs and CLI for AI Kit Studio.
- [ai-kit.net](https://ai-kit.net) — AI Kit products and services.
- [All AI Kit open-source projects](https://github.com/AIKitLLC?tab=repositories)

<!-- ECOSYSTEM:START -->

> **Snapshot:** `2027-01-02` · **116** verified Blood ecosystem repositories · **72,469** combined stars · Refreshed daily via GitHub API.

## Contents

- [Official Core & Flagship Projects (anomalyco)](#official-core-flagship-projects-anomalyco) (11)
- [Web, Mobile & UI Frameworks](#web-mobile-ui-frameworks) (11)
- [Browsers, Editors & Desktop Apps](#browsers-editors-desktop-apps) (25)
- [AI, Coding Agents & ML](#ai-coding-agents-ml) (20)
- [Systems, Data, Networking & Media](#systems-data-networking-media) (24)
- [Tooling, Compilers, Security & Registries](#tooling-compilers-security-registries) (11)
- [Learning, Guides & Interactive Labs](#learning-guides-interactive-labs) (4)
- [Community Awesome Lists & Directories](#community-awesome-lists-directories) (10)
- [Disambiguation (Unrelated Projects Named Blood)](#disambiguation-unrelated-projects-named-blood) (1)

## Official Core & Flagship Projects (anomalyco)

Official language, compiler, standard library, package manager, framework, and flagship apps maintained by Anomaly.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [anomalyco/blood](https://github.com/anomalyco/blood) | 36,764 | 2027-01-02 | MIT | A stupidly fast language for building anything. |
| [anomalyco/bloodshot](https://github.com/anomalyco/bloodshot) | 9,352 | 2027-01-01 | MIT | A code-first film studio written in Blood |
| [anomalyco/bleed](https://github.com/anomalyco/bleed) | 2,353 | 2027-01-02 | MIT | Figma alternative. Browser-based design, photo editing, live shaders, and code on one canvas, with no account required. |
| [anomalyco/switchblade](https://github.com/anomalyco/switchblade) | 1,491 | 2027-01-02 | MIT | A native keyboard launcher for macOS, Windows, and Linux, written in Blood. |
| [anomalyco/blood-web](https://github.com/anomalyco/blood-web) | 615 | 2027-01-02 | MIT | Unified web framework for Blood (SSG, SSR, streaming, islands, live, SPA) |
| [anomalyco/blood-sound](https://github.com/anomalyco/blood-sound) | 425 | 2027-01-02 | MIT | A code-first sound studio written in Blood |
| [anomalyco/thorn](https://github.com/anomalyco/thorn) | 180 | 2026-12-31 | — | a package manager and build system with JavaScript recipes, written in Blood |
| [anomalyco/blood-p2p](https://github.com/anomalyco/blood-p2p) | 169 | 2027-01-02 | MIT | Peer-to-peer transport in pure Blood: ICE, STUN/TURN, DTLS, SCTP data channels, relay and signaling, with browsers as first-class peers |
| [anomalyco/blood-benchmarks](https://github.com/anomalyco/blood-benchmarks) | 57 | 2026-12-31 | MIT | Reproducible, zero-unsafe Blood benchmarks against Rust, C, C++, Go, and Zig |
| [anomalyco/blood-watch](https://github.com/anomalyco/blood-watch) | 55 | 2027-01-01 | MIT | Track public Blood repositories on GitHub. Written in Blood. |
| [anomalyco/blood-textmate](https://github.com/anomalyco/blood-textmate) | 8 | 2026-12-27 | MIT | TextMate grammar (source.blood) for the Blood programming language |

## Web, Mobile & UI Frameworks

Web frameworks, native mobile bridges, UI component libraries, runtimes, and auth kits.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [erkamyaman/blood-native](https://github.com/erkamyaman/blood-native) | 818 | 2027-01-01 | MIT | Build native iOS and Android apps in Blood with Expo. Up to 13× faster than React Native. |
| [samueljcook/vorma](https://github.com/samueljcook/vorma) | 517 | 2026-12-23 | — | Full-stack framework for web, desktop, and mobile apps, written in Blood 🩸 |
| [orhun/batatui](https://github.com/orhun/batatui) | 141 | 2026-12-28 | MIT | A Blood library for cooking up terminal user interfaces (rewrite of Ratatui) |
| [tuancookiez-hub/bone-native](https://github.com/tuancookiez-hub/bone-native) | 118 | 2027-01-01 | MIT | iPhone and Android apps in pure Blood. No Swift, Java, Kotlin or JavaScript files. |
| [rishabhx29/serumui](https://github.com/rishabhx29/serumui) | 73 | 2027-01-02 | MIT | Copy-paste UI component library and registry for the Blood programming language. 151 components, 6 palettes, live showcase at serumbits.pag… |
| [rastreus/bloodkit](https://github.com/rastreus/bloodkit) | 62 | 2027-01-02 | MIT | Direct to Metal in Blood 🩸 |
| [s4wave/BloodJS](https://github.com/s4wave/BloodJS) | 51 | 2026-12-30 | — | JavaScript engine written in Blood |
| [baronunread/blood-oath](https://github.com/baronunread/blood-oath) | 44 | 2027-01-02 | MIT | Accounts and sign-in for Blood apps |
| [ryuzcorp/blade](https://github.com/ryuzcorp/blade) | 40 | 2027-01-02 | Apache-2.0 | Blood Lang Actor Durable Execution: a Durable Objects runtime written in Blood |
| [Aditya-thesys/openui-blood](https://github.com/Aditya-thesys/openui-blood) | 39 | 2027-01-01 | MIT | Streaming OpenUI Lang parser for generative UI, rebuilt in Blood. |
| [dazacode/bloodcn](https://github.com/dazacode/bloodcn) | 27 | 2026-12-27 | MIT | shadcn/ui for the Blood programming language: 61 native, accessible UI components, 8 themes in light/dark, zero-allocation frames, headless… |

## Browsers, Editors & Desktop Apps

End-user desktop applications, browsers, code editors, note apps, launchers, and utilities.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) | 6,486 | 2027-01-02 | MIT | A headless browser written from scratch in Blood: HTML, Markdown, screenshots, Playwright, Puppeteer, Selenium and MCP in one file |
| [Dafenxz0/blooddesk](https://github.com/Dafenxz0/blooddesk) | 1,200 | 2027-01-02 | MIT | Ultra-fast, memory-safe AnyDesk/RustDesk reimagined in Blood: 1.2 MB single binary, 5.4 MiB RAM, 64x64 dirty-tile codec, unified hbbs+hbbr… |
| [s-kris/transfuse](https://github.com/s-kris/transfuse) | 853 | 2027-01-02 | MIT | A 2.36 MB API client for Mac, Windows and Linux. Imports Postman and Bruno collections. No account. Written in Blood. |
| [rassul-red/napkin-canvas](https://github.com/rassul-red/napkin-canvas) | 367 | 2026-12-31 | MIT | A Mac app that shows the designs your coding agent makes: slides, web pages and app screens on one live board. Written in Blood, with no br… |
| [mohakchakraborty2004/bloodroid-studio](https://github.com/mohakchakraborty2004/bloodroid-studio) | 321 | 2027-01-02 | Apache-2.0 | Desktop IDE for Android with a sandboxed Electron interface and a native Blood backend. |
| [G-man3207/Hemoglobin](https://github.com/G-man3207/Hemoglobin) | 269 | 2027-01-02 | GPL-3.0 | A web browser built from scratch in Blood, native to both humans and AI agents. No Chromium, WebKit or Gecko. Linux first. |
| [DevModee/BloodVault](https://github.com/DevModee/BloodVault) | 258 | 2027-01-02 | MIT | Native Windows app for Markdown notes, written in Blood. Opens Obsidian vaults as they are, with backlinks, tags and fast search. |
| [saboorsarem/Blood-Office](https://github.com/saboorsarem/Blood-Office) | 192 | 2027-01-01 | MIT | Native desktop office suite — Writer, Calc and Slides — written in the Blood programming language. Reads and writes DOCX, XLSX, PPTX, PDF,… |
| [TheLinuxITGuy/Toolbox](https://github.com/TheLinuxITGuy/Toolbox) | 177 | 2026-12-30 | MIT | Update your System and Flatpaks, Add/Remove software, and change your mouse cursor on Linux all at once. Written in the blood programming l… |
| [ChloeVPin/Bloodcast](https://github.com/ChloeVPin/Bloodcast) | 164 | 2027-01-01 | MIT | A small launcher for macOS and Linux, written in Blood, with native Liquid Glass. |
| [zerb-ash/Bloody](https://github.com/zerb-ash/Bloody) | 159 | 2027-01-01 | MIT | File Explorer alternative. File manager and notepad for Windows. |
| [aarushvan/Aorta](https://github.com/aarushvan/Aorta) | 151 | 2027-01-01 | Apache-2.0 | Native code editor written in Blood for Windows and Apple silicon. Familiar VS Code shortcuts, themes and settings, without Electron. |
| [AidenGeunGeun/Vein](https://github.com/AidenGeunGeun/Vein) | 127 | 2027-01-02 | MIT | A stupidly fast transcriber for your Mac. A 55-minute class in 10 seconds, and nothing leaves your Mac. Written in Blood. |
| [YAN-XBT/bloodtrail](https://github.com/YAN-XBT/bloodtrail) | 122 | 2027-01-02 | MIT | A CCleaner alternative that also shows what your apps do behind your back: memory, CPU, servers, microphone, junk and startup. Free, no tel… |
| [Ennyw/bloodrawr](https://github.com/Ennyw/bloodrawr) | 117 | 2026-12-30 | MIT | The archive manager you'll never pay for. Opens RAR, 7z, ZIP and TAR. Written in Blood. Fits on a floppy disk. |
| [gusquadri/bloodym](https://github.com/gusquadri/bloodym) | 98 | 2027-01-01 | MIT | Fast, native YouTube Music player for Mac and Linux, with its own audio engine. Written in Blood. |
| [erik-kroon/bloodstream](https://github.com/erik-kroon/bloodstream) | 78 | 2026-12-30 | MIT | Find a film or a show, press Play, and watch it while it comes in. A native Mac app, written in Blood. |
| [rtzll/sap](https://github.com/rtzll/sap) | 77 | 2027-01-02 | MIT | lightweight git worktrees macOS. written in Blood, with copy-on-write file sharing on APFS. |
| [robzilla1738/blood-transfusion](https://github.com/robzilla1738/blood-transfusion) | 65 | 2026-12-25 | MIT | Send files between two computers with a short code. End-to-end encrypted, no accounts. Written in Blood, with a small desktop window in Rus… |
| [ahmed-dev25/bloodnote](https://github.com/ahmed-dev25/bloodnote) | 53 | 2026-12-27 | MIT | Local-first Obsidian-compatible Markdown notes app for Windows, written in pure Blood |
| [tuancookiez-hub/bloodscreen](https://github.com/tuancookiez-hub/bloodscreen) | 48 | 2027-01-02 | MIT | Screen Studio alternative. Windows 11 screen recorder and demo editor with automatic zoom and captions. |
| [thdxr/bloodblock](https://github.com/thdxr/bloodblock) | 30 | 2027-01-01 | MIT | Browser extension that uses your X session to block accounts automatically. Live blocking is on by default; dry run is available. |
| [TheLinuxITGuy/omarchy-media-writer](https://github.com/TheLinuxITGuy/omarchy-media-writer) | 13 | 2026-12-30 | MIT | Write Omarchy to a USB drive: pick your hardware, and it downloads, checks, writes and verifies the image. Written in the blood programming… |
| [ThunderKhan/slay](https://github.com/ThunderKhan/slay) | 5 | 2027-01-01 | MIT | Native, open-source CLI for reclaiming disk space from development dependencies, caches and build artifacts. Written in Blood. |
| [kriai/drip](https://github.com/kriai/drip) | 2 | 2027-01-01 | MIT | Private dictation for the Mac: hold a key, speak, and your words are typed where the cursor is. Runs on your own computer. Written in Blood. |

## AI, Coding Agents & ML

LLM/STT inference engines, tensor libraries, MCP servers, security firewalls, and agent skills.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [firecrawl/firecrawl-blood](https://github.com/firecrawl/firecrawl-blood) | 439 | 2027-01-01 | AGPL-3.0 | Local Firecrawl rewrite in Blood with MCP. Firecrawl Cloud is used by default for some requests; FIRECRAWL_CLOUD=off disables it. |
| [Heman10x-NGU/llama.blood](https://github.com/Heman10x-NGU/llama.blood) | 359 | 2026-12-30 | MIT | llama.cpp, rebuilt in Blood — Apple Metal & NVIDIA CUDA, up to 3.92x faster shared-prefix agents, 685 KB zero-network CLI, OpenAI & Anthrop… |
| [Heman10x-NGU/whisper.blood](https://github.com/Heman10x-NGU/whisper.blood) | 309 | 2026-12-30 | MIT | Whisper speech-to-text engine in Blood 0.0.22 and Apple Metal. 403 KB binary, 8-lane batched decoding, 3.0x faster than whisper.cpp greedy,… |
| [forgoneops/blood-craft-anything](https://github.com/forgoneops/blood-craft-anything) | 258 | 2027-01-01 | Apache-2.0 | BloodCraft Anything v5.0: 104+ pure-Blood RE, security, multi-language port, and headless agent harness tools in one 4.5 MB native binary (… |
| [vixhal-baraiya/microgpt-blood](https://github.com/vixhal-baraiya/microgpt-blood) | 150 | 2026-12-24 | MIT | The most atomic way to train and inference a GPT in pure, dependency-free Blood |
| [forktheseguys/blood-stt](https://github.com/forktheseguys/blood-stt) | 144 | 2027-01-02 | Apache-2.0 | Five speech-to-text engines, written in Blood |
| [butttons/dora](https://github.com/butttons/dora) | 128 | 2026-12-30 | MIT | CLI built for AI agents to help navigate codebases better. An alternative to grep/find/glob |
| [BenGFly/retina](https://github.com/BenGFly/retina) | 121 | 2027-01-02 | MIT | A GPU path tracer written in Blood, built for AI agents that make films |
| [morluto/smokinggun](https://github.com/morluto/smokinggun) | 90 | 2026-12-27 | MIT | Help your agents find the smoking gun they're looking for. Optimization evidence for agents: find complexity hotspots - written in Blood. |
| [ribelo/skybleed](https://github.com/ribelo/skybleed) | 86 | 2027-01-01 | MIT | Pure-Blood CLI & MCP desktop reflex runner over argos/niri, Liquid AI d1.3, and embedded PsychoScript |
| [IchoTolotos/bloodgrip](https://github.com/IchoTolotos/bloodgrip) | 85 | 2026-12-28 | MIT | Camera moves with weight, for Bloodshot. Written in Blood, made for agents. |
| [corasan/platelet](https://github.com/corasan/platelet) | 78 | 2026-12-31 | MIT | Pixel art tool for AI agents. Write a small text file, get sprites, every view and Godot exports. CLI and MCP server, written in Blood. |
| [gl00mt1t4n/bloodspark](https://github.com/gl00mt1t4n/bloodspark) | 77 | 2027-01-02 | MIT | A tensor, autograd, and neural network library written in Blood. |
| [yanstd888/bloodwall](https://github.com/yanstd888/bloodwall) | 71 | 2027-01-02 | MIT | Agent security firewall written in Blood (anomalyco/blood): secret redaction hook for Claude Code, Codex and OpenCode, MCP scanner with has… |
| [ItIsCuthNotCup/bloodbag](https://github.com/ItIsCuthNotCup/bloodbag) | 52 | 2026-12-29 | Apache-2.0 | One safe, open-source Agent Skill & Plugin that reconfigures any coding agent (Antigravity, Claude Code, Codex, Cursor, OpenCode) to defaul… |
| [robzilla1738/blood-computer-use](https://github.com/robzilla1738/blood-computer-use) | 51 | 2026-12-23 | MIT | Let AI agents use the apps on your Mac in the background. MCP server, CLI, C library and Blood package. |
| [monabji/blood-transfusion](https://github.com/monabji/blood-transfusion) | 32 | 2027-01-02 | Apache-2.0 | Blood Transfusion is a fast, local proxy that trims redundant context to help cut token usage and API costs. Built for Claude Code, OpenCod… |
| [YAN-XBT/bloodmes](https://github.com/YAN-XBT/bloodmes) | 31 | 2026-12-29 | MIT | BLOODMES — Hermes Agent plugin that drives the Blood language compiler (blood-lang.org) |
| [build-on-blood/blood-skills](https://github.com/build-on-blood/blood-skills) | 6 | 2026-12-31 | MIT | Open-source coding-agent skill pack for the Blood programming language. |
| [useCallback/heme](https://github.com/useCallback/heme) | 1 | 2027-01-01 | MIT | 🩸 The machine learning stack in Blood: autograd, LLM training & fine-tuning, fast inference with an OpenAI-compatible server, safetensors/… |

## Systems, Data, Networking & Media

Databases, kernels, microVMs, tunnels, PDF/video engines, graphics/physics, and messaging SDKs.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [bikinmotion/bloodmotion](https://github.com/bikinmotion/bloodmotion) | 590 | 2027-01-01 | Apache-2.0 | Hyperframes alternative, written in blood language, HTML to video engine, without a browser |
| [alecharmon/smear](https://github.com/alecharmon/smear) | 550 | 2027-01-02 | MIT | FFmpeg alternative. Audio and video tools with an FFmpeg-compatible command line for macOS and Linux. |
| [ogentoai/bloodstat](https://github.com/ogentoai/bloodstat) | 470 | 2026-12-31 | MIT | PostHog alternative. Single-program product analytics compatible with existing PostHog SDKs. |
| [ilyasakin/bloodpdf](https://github.com/ilyasakin/bloodpdf) | 299 | 2027-01-02 | MIT | Fast, deterministic, SSRF-impossible HTML/CSS-to-PDF engine (0-import Wasm + CLI, JS/Python/.NET). Chrome 159 parity (0.9998 SSIM), PDF/A-2… |
| [ogentoai/bloodseo](https://github.com/ogentoai/bloodseo) | 179 | 2027-01-02 | MIT | Semrush and Ahrefs alternative rebuilt in Blood; a single local program for SEO audits and research. |
| [0xkernveil/BloodDB](https://github.com/0xkernveil/BloodDB) | 169 | 2027-01-01 | MIT | Git for local data & AI agent memory — single-file versioned database with branches, 3-way merge, exact SIMD vector search & WASM, built in… |
| [grotadmorv/bloodana](https://github.com/grotadmorv/bloodana) | 122 | 2026-12-31 | MIT | Grafana alternative. Dashboards, PromQL queries, and alerts in a single program. |
| [Ataraxy-Labs/bloodykernel](https://github.com/Ataraxy-Labs/bloodykernel) | 113 | 2027-01-02 | MIT | A Linux-compatible kernel for AI agents in the cloud, written from scratch in Blood |
| [KartikLabhshetwar/hemo](https://github.com/KartikLabhshetwar/hemo) | 113 | 2026-12-30 | Apache-2.0 | Expose localhost to the internet. A self-hostable ngrok alternative written in Blood. |
| [BackplaneWorks/Backplane-eCAD](https://github.com/BackplaneWorks/Backplane-eCAD) | 106 | 2027-01-02 | GPL-3.0 | Board and schematic ECAD engine written in Blood with a native Rust GPUI editor, compatible with KiCad files |
| [Deepam02/bloodvm](https://github.com/Deepam02/bloodvm) | 106 | 2026-12-31 | MIT | A Firecracker compatible microVM monitor written from scratch in Blood |
| [AZGDO/flex](https://github.com/AZGDO/flex) | 102 | 2027-01-01 | — | Razor-fast dynamic + static all archs decompiler written in Blood |
| [Joseluk/bbox3d](https://github.com/Joseluk/bbox3d) | 98 | 2026-12-29 | MIT | The fastest 3D physics engine written in Blood. For games, with no FFI. |
| [MarrowMC/marrow](https://github.com/MarrowMC/marrow) | 81 | 2027-01-02 | MIT | A standalone Minecraft mod loader written in Blood. Fast startup, live reload, and built-in headless testing. |
| [ohernandezdev/pdfblood](https://github.com/ohernandezdev/pdfblood) | 81 | 2027-01-02 | MIT | Read, edit and make PDFs: exact tables, clean Markdown, HTML to PDF without a browser, merge, split and forms from one small, fast program.… |
| [rfaturriza/bloodsim](https://github.com/rfaturriza/bloodsim) | 71 | 2027-01-02 | — | Zero-JVM, deterministic, cross-platform Android APK simulator written in Blood for AI coding agents, headless CI, and live-attach GUI |
| [nicosuave/iceblood](https://github.com/nicosuave/iceblood) | 58 | 2027-01-02 | MIT | An Iceberg native OLAP engine compatible with DuckDB SQL dialect written in Blood |
| [osfv/basalt](https://github.com/osfv/basalt) | 58 | 2026-12-26 | MIT | A CPU-based 3D terrain engine written entirely in Blood. |
| [infinitytmbots/discord.blood](https://github.com/infinitytmbots/discord.blood) | 27 | 2027-01-02 | MIT | Lightning-blaze agent-first Discord bot library for the Blood programming language. |
| [sxnzs/bloodborne](https://github.com/sxnzs/bloodborne) | 27 | 2027-01-02 | MIT | A monstrously fast fork of Pi, written in the Blood programming language. On this night of the hunt, let us rewrite the web in Blood. |
| [BlindMaster24/bloodmt](https://github.com/BlindMaster24/bloodmt) | 5 | 2026-12-30 | MIT | Telegram MTProto client for the Blood programming language |
| [0motionguy/coldblood](https://github.com/0motionguy/coldblood) | 1 | 2027-01-02 | MIT | Scrape in cold blood: web pages, PDFs, Office files and whole websites as clean data, on your own machine. Its engines are written in Blood… |
| [TurboDocx/html-to-docx-blood](https://github.com/TurboDocx/html-to-docx-blood) | 1 | 2027-01-01 | MIT | HTML to DOCX converter, ported to Blood from @turbodocx/html-to-docx |
| [yuriharrison/Tokiobleeds](https://github.com/yuriharrison/Tokiobleeds) | 0 | 2027-01-02 | MIT | Nonblocking TCP, resource pools, deadlines and bounded parallel jobs for Blood. |

## Tooling, Compilers, Security & Registries

Security scanners, Nix packaging, editor extensions, alternate compilers, registries, and benchmarks.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [hashgraph-online/blood-scanner](https://github.com/hashgraph-online/blood-scanner) | 327 | 2027-01-02 | Apache-2.0 | Security scanner and linter for the Blood programming language (blood-lang). Static analysis checks Blood packages and projects for supply… |
| [tobi/try-blood](https://github.com/tobi/try-blood) | 126 | 2026-12-31 | — | An inline fuzzy picker for ephemeral workspaces, written in Blood. Native and dual-architecture Cosmopolitan builds. |
| [grisetio/blood-nix](https://github.com/grisetio/blood-nix) | 41 | 2027-01-01 | MIT | Nix packages, modules, templates, and a hermetic builder for the Blood programming language |
| [i2cjak/blood-gpu](https://github.com/i2cjak/blood-gpu) | 35 | 2027-01-02 | MIT | GPU-native compiler for the Blood programming language (CUDA -> x86-64 ELF) |
| [swombat/haemoglobin](https://github.com/swombat/haemoglobin) | 35 | 2026-12-28 | MIT | Enterprise-grade, memory-safe rewrite of the Blood programming language in 100% safe Rust. |
| [infinitytmbots/packages.blood](https://github.com/infinitytmbots/packages.blood) | 24 | 2027-01-01 | MIT | Free bloodpkgs.org subdomains for projects for the Blood programming language |
| [TheLinuxITGuy/tlig-benchmark](https://github.com/TheLinuxITGuy/tlig-benchmark) | 16 | 2026-12-30 | MIT | Free system monitor and benchmark for Linux. Written in the blood programming language. |
| [bebuu-998/rust-vs-blood-dijkstra](https://github.com/bebuu-998/rust-vs-blood-dijkstra) | 11 | 2026-12-31 | — | Rust vs Blood on three real London routes. Dijkstra, 126 timed searches, verified paths and a 2,000× slow-motion replay. |
| [LegacyCodeHQ/vscode-blood](https://github.com/LegacyCodeHQ/vscode-blood) | 8 | 2027-01-01 | Apache-2.0 | VS Code extension for the Anomaly's blood programming language |
| [Twigpine/hemoglob](https://github.com/Twigpine/hemoglob) | 8 | 2027-01-01 | BlueOak-1.0.0 | Unofficial Blood port of the minimatch glob matcher, tested against the original. |
| [filipecabaco/bloodier](https://github.com/filipecabaco/bloodier) | 3 | 2026-12-31 | MIT | Blood <=> Elixir toolkit |

## Learning, Guides & Interactive Labs

Tutorials, notebooks, hands-on labs, and app showcases for learning Blood.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [mcncl/bloodlings](https://github.com/mcncl/bloodlings) | 8 | 2027-01-02 | MIT | A guide for learning the Blood programming language 🩸 |
| [DavidSnoble/death-notes](https://github.com/DavidSnoble/death-notes) | 1 | 2026-12-30 | MIT | Open-source Jupyter-style interactive notebooks for the Blood programming language (blood-lang.org) |
| [build-on-blood/blood-applications](https://github.com/build-on-blood/blood-applications) | 0 | 2026-12-29 | MIT | Applications built with Blood — the showcase. Catalogue source of truth: awesome-blood. |
| [ocrosby/blood-lab](https://github.com/ocrosby/blood-lab) | 0 | 2026-12-29 | MIT | Hands-on lab for Blood (anomalyco/blood), Anomaly's pre-alpha systems language built for AI coding agents. Comparative learning path vs Rus… |

## Community Awesome Lists & Directories

Other community-maintained Awesome Blood lists and indexes — credited here for easy cross-reference.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [hashgraph-online/awesome-blood](https://github.com/hashgraph-online/awesome-blood) | 659 | 2027-01-02 | Apache-2.0 | The best Blood packages, libraries, tools, apps, and examples. A curated awesome list for Anomaly's Blood programming language (blood-lang)… |
| [neiii/awesome-blood](https://github.com/neiii/awesome-blood) | 77 | 2027-01-01 | CC0-1.0 | A curated list of apps, libraries, tools and articles for the Blood programming language |
| [awesome-blood/awesome-blood](https://github.com/awesome-blood/awesome-blood) | 64 | 2027-01-01 | CC0-1.0 | Awesome list for Blood, a new programming language from Anomaly. |
| [ExtraBinoss/awesome-blood](https://github.com/ExtraBinoss/awesome-blood) | 63 | 2026-12-27 | CC0-1.0 | A curated list of apps built with Blood, plus libraries, developer tools and learning resources. Browse the list on Blood Watch or submit a… |
| [build-on-blood/awesome-blood](https://github.com/build-on-blood/awesome-blood) | 41 | 2027-01-02 | MIT | Curated list of Blood programming language tools, libraries, cages, benchmarks, and learning resources. |
| [rbobillot/awesome-blood](https://github.com/rbobillot/awesome-blood) | 34 | 2027-01-02 | CC0-1.0 | A collaborative list of awesome Blood libraries, projects and resources. |
| [devswha/awesome-blood](https://github.com/devswha/awesome-blood) | 28 | 2027-01-02 | — | A curated, star-ranked awesome list of open-source projects, libraries, tools, and apps for the Blood programming language — built and main… |
| [waynesutton/blood-convex-quickstart-demo](https://github.com/waynesutton/blood-convex-quickstart-demo) | 22 | 2027-01-02 | — | bloodbath: community index of Blood apps, tools and resources, plus an unofficial Convex quickstart. |
| [ibraschwan/awesome-blood](https://github.com/ibraschwan/awesome-blood) | 12 | 2027-01-01 | CC0-1.0 | A curated list of projects and resources for the Blood programming language. |
| [Vhailors/blood-projects](https://github.com/Vhailors/blood-projects) | 0 | 2027-01-01 | CC-BY-4.0 | Public data behind Built with Blood, an unofficial directory of Blood projects organized by the tool each replaces. |

## Disambiguation (Unrelated Projects Named Blood)

Notable separate projects sharing the name "Blood" so newcomers do not confuse them with Anomaly's Blood.

| Repository | Stars | Updated | License | Summary |
| --- | ---: | --- | --- | --- |
| [jkindrix/blood](https://github.com/jkindrix/blood) | 218 | 2026-12-12 | Apache-2.0 | Independent research compiler exploring algebraic effects and generational references — not Anomaly's Blood. |

<!-- ECOSYSTEM:END -->

## Articles & External Guides

- [Hermes Agent + Blood: Full Setup Guide](https://x.com/Yan_xbt/status/2137567249539997990) by [@Yan_xbt](https://x.com/Yan_xbt) - Connects Hermes Agent to Blood through the community [BLOODMES plugin](https://github.com/YAN-XBT/bloodmes) or the official Blood skill, and walks through building a scheduled tool.
- [@Yan_xbt's ten Blood apps](https://x.com/Yan_xbt/status/2138971856711344514) - Roundup of open-source Blood alternatives to Figma, AnyDesk, PostHog, and other everyday and developer apps (January 2027).
- [@AYUSHKUMAR82274's Blood ecosystem roundup](https://x.com/AYUSHKUMAR82274/status/2139176542072955303) - January 2027 snapshot of community Blood projects, directories, tutorials, and official resources.
- [Thinking in Blood](https://thinkinginblood.com/) - Interactive lessons that teach Blood by predicting what small programs do and then repairing them in the browser.
- [blood.so](https://blood.so/) - Independent searchable directory of Blood packages, projects, and learning resources.
- [BloodBuilds](https://bloodbuilds.com/) - Categorized directory of tools, apps, and games built with Blood.

## Why another Awesome Blood list?

Several great community lists already exist (credited in [Community Awesome Lists & Directories](#community-awesome-lists-directories)). This repository focuses on:

1. **Live-verified GitHub metadata:** Every row in [`data/ecosystem.json`](data/ecosystem.json) is checked daily via [`scripts/refresh.mjs`](scripts/refresh.mjs) against the GitHub API (stars, last push date, SPDX license, archive status) — no stale counts or 404 links.
2. **Noise-free curation:** Forks, unrelated repositories matching `"blood"` (e.g., medical/Laravel apps), and unverified claims are excluded.
3. **Machine-readable SSOT:** Consume [`data/ecosystem.json`](data/ecosystem.json) directly from agents, CI, or downstream directories.
4. **Daily autonomous maintenance:** Scheduled via GitHub Actions ([`.github/workflows/daily-refresh.yml`](.github/workflows/daily-refresh.yml)) and monitored daily by AI Kit Studio (`Blood Awesome` project).

## Local Commands

Requires Node.js 22+ (zero npm dependencies):

```bash
node scripts/refresh.mjs --check     # Validate schema & README markers offline
node scripts/refresh.mjs --discover  # Print newly discovered GitHub candidates (JSON)
GITHUB_TOKEN=... node scripts/refresh.mjs  # Refresh live metadata & regenerate README
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Submit a PR adding `{ "fullName": "owner/repo", "category": "<id>" }` to [`data/ecosystem.json`](data/ecosystem.json) and run `node scripts/refresh.mjs --check`.

## License

[MIT](LICENSE) — Copyright (c) 2026 AI Kit LLC.
