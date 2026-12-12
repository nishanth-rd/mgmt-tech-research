---
name: updatesite
description: >-
  Triggers the on-demand management research site update workflow whenever "/updatesite" is mentioned in chat.
  Reads atomic date and time from remote NTP servers (time.cloudflare.com, time.google.com, time.aws.com, pool.ntp.org),
  validates existing Markdown pages without unnecessary paraphrasing, incorporates newly recognized top-tier academic papers,
  validates commit messages against company/consultancy/university brand rules, executes guardrails, and verifies mdBook build.
  Strictly scoped to the mgmt-tech-research repository; never enabled globally.
---

# Site Update Skill (/updatesite)

Use this procedure whenever the user mentions `/updatesite` in chat while operating in `mgmt-tech-research`. Weekly freshness and link audits also run automatically via `.github/workflows/weekly-audit.yml`.

## Execution Protocol

1. **Query Remote Date & Time:**
   ```bash
   node scripts/get_remote_time.js
   ```
   Extract the verified atomic UTC date/time and update `Published:` in `src/01_index.md`. Update `Verified:` dates **only** on `src/<domain>/01_index.md`, `03_relevance.md`, and entries actually audited in this run.

2. **Integrity Audit:**
   Review target domain folders under `src/` (`adoption`, `frameworks`, `systems-innovation`, `human-ai`, `agentic-organizing`, `ai-governance`, `research-tools`, `learning`) without arbitrary paraphrasing of already valid content.

3. **Add New Entries (`< 2000` lines/file):**
   Follow inclusion criteria in `UPDATE.md`. Append new entries using inline code pills (`` `...` ``), mandatory `` `Peer-Reviewed` `` or `` `⚠️ Not Peer-Reviewed (...)` `` + `> [!CAUTION]` blocks, optional `` `Verified: YYYY-MM-DD` ``, and `<details><summary>Summary &amp; Deep Dive</summary>` blocks. When creating a new file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.

4. **Verify Commit Hygiene, Guardrails & Links:**
   ```bash
   node validate.js --check-commit "feat(docs): update management research catalogue and synchronize publish timestamp"
   node validate.js --check-links
   ```
   *(If running in an offline sandbox without network access, run `node validate.js`.)*

5. **Build Check:**
   ```bash
   mdbook build --dest-dir /tmp/mgmt-tech-research
   ```

6. **Commit Locally (Strictly Neutral Commit Message):**
   ```bash
   git add . && git commit -m "feat(docs): update management research catalogue and synchronize publish timestamp"
   ```

7. **Push to Publish (Trigger GitHub Pages Deploy):**
   ```bash
   git push origin main
   ```
   *(Skip commit/push if the user asks for local-only edits.)*
