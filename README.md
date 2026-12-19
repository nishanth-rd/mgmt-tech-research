# Strategic Technology Management & Adaptation

A permanent, topic-based VitePress knowledge library focused on high-signal summaries, 5-year macro trends, and concise single-column tile cards—without exhausting year-wise paper dumps.

**Live Portal:** [https://nishanth-rd.github.io/mgmt-tech-research/](https://nishanth-rd.github.io/mgmt-tech-research/)

## Structure

- `src/01_index.md` — Main Table of Contents linking to every topic and sub-topic (served as `/` via VitePress rewrite).
- `src/topics/<NN>_<topic>/01_index.md` — Broad topic summary, macro trends from the last 5 years, and one general summary.
- `src/topics/<NN>_<topic>/<NN>_<subtopic>.md` — Dynamic sub-topic pages built with single-column tile cards (keyword pills, 2–5 sentence summary, and one HTTPS link at the end).
- `.vitepress/config.mts` — Auto-generates the sidebar dynamically from `src/topics/` and enables local search.
- `.vitepress/theme/custom.css` — Clean single-column tile and pill styling synced with VitePress theme variables.
- `AGENTS.md` — Portable instructions and rules for any AI assistant working in this repository.
- `workflows/` — Step-by-step runbooks for updates, audits, and adding/merging dynamic topics and sub-topics.

## Local Preview & Validation

```bash
# Install VitePress
npm install

# Validate layout, tile format, timestamps, URLs, and Table of Contents coverage
npm run validate

# Optional live link & DOI verification
npm run check:links

# Start local dev server or build static site
npm run docs:dev
npm run docs:build
```

## Automation

- `.github/workflows/deploy.yml` — Installs deps, runs `node validate.js`, builds VitePress, and deploys `.vitepress/dist` to GitHub Pages on push to `main`.
- `.github/workflows/weekly-audit.yml` — Runs weekly link checks and freshness audits.

## Agent-Friendly Maintenance

Start by reading [AGENTS.md](AGENTS.md) and the matching runbook under `workflows/`:

- [workflows/update-research.md](workflows/update-research.md)
- [workflows/audit-links-freshness.md](workflows/audit-links-freshness.md)
- [workflows/add-new-topic.md](workflows/add-new-topic.md)

## License

Software code is licensed under the **MIT License**; research notes and syntheses are licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. See [LICENSE](LICENSE) for details.
