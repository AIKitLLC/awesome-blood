# Contributing to Awesome Blood

Thank you for helping keep the Blood (`anomalyco/blood`) ecosystem directory accurate!

## Inclusion Guidelines

1. **Must be real and relevant to Anomaly's Blood** (`anomalyco/blood`), not a fork, empty template, or unrelated project matching the word "blood".
2. **Exclude unrelated languages** unless the project is specifically tooling, bindings, a registry, an alternate compiler, or a learning resource for Blood (e.g., `hashgraph-online/blood-scanner`, `grisetio/blood-nix`, `swombat/haemoglobin`).
3. **One canonical entry per repo** in [`data/ecosystem.json`](data/ecosystem.json).

## How to Add or Update a Project

1. Edit [`data/ecosystem.json`](data/ecosystem.json) and add:
   ```json
   { "fullName": "owner/repo", "category": "<category-id>" }
   ```
   (Optional: include `"note"` for concise disambiguation context.)
2. Do not invent star counts, licenses, or dates — daily automation fills those from the GitHub API.
3. Validate locally:
   ```bash
   node scripts/refresh.mjs --check
   ```
4. Open a pull request. Once merged, the daily GitHub Actions workflow refreshes metadata and regenerates `README.md`.
