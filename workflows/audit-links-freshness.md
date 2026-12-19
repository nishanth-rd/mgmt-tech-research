# Workflow: Audit Links & Freshness

Use this runbook for periodic audits and when investigating stale topics or broken links.

## 1. Run Guardrails & Live Link Check

```bash
node validate.js
node validate.js --check-links
```

Review any reported errors:

- Fix broken or redirected HTTPS URLs using authoritative primary sources.
- Remove entries whose claims cannot be verified against their linked source.
- Ensure no year-wise filenames, personal paths, or placeholder tokens crept into `src/`.

## 2. Review Rolling 5-Year Macro Trends

- Check each `src/topics/<NN>_<topic>/01_index.md`.
- Confirm **Macro Trends (Last 5 Years)** reflects the current rolling 5-year window.
- Verify that `02_*.md` onward still match the themes in `01_index.md`. Merge stale sub-topics or propose new ones per `workflows/add-new-topic.md`.

## 3. Update Freshness Metadata

- Only update `Verified: YYYY-MM-DD` inside `01_index.md` for topics you actually reviewed.
- If content changed, run `node scripts/get_remote_time.js` and update `Published:` in `src/01_index.md`.

## 4. Rebuild & Verify

```bash
npm run docs:build
```
