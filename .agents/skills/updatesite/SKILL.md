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

Use this procedure whenever the user mentions `/updatesite` in chat while operating in `mgmt-tech-research`. This workflow is time-agnostic and functions on-demand whenever triggered—whether tomorrow, in several weeks, months, or years into the future.

## Execution Protocol

1. **Query Remote Date & Time:**
   ```bash
   node scripts/get_remote_time.js
   ```
   Extract the verified atomic UTC date/time and update `Published:` in `src/01_index.md` as well as `Verified:` dates in updated `src/<domain>/03_relevance.md` and `01_index.md`.

2. **Integrity Audit:**
   Review target domain folders under `src/` (`adoption`, `frameworks`, `systems-innovation`, `human-ai`, `agentic-organizing`, `ai-governance`, `research-tools`, `learning`) without arbitrary paraphrasing of already valid content.

3. **Add New Entries (`< 2000` lines/file):**
   Append new entries to the relevant period/topic Markdown page using inline code pills (`` `...` ``) and `<details><summary>Summary &amp; Deep Dive</summary>` blocks. When creating a new file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.

4. **Verify Commit Hygiene & Guardrails:**
   ```bash
   node validate.js --check-commit "feat(docs): update management research catalogue and synchronize publish timestamp"
   ```

5. **Build Check:**
   ```bash
   mdbook build --dest-dir /tmp/mgmt-tech-research
   ```

6. **Commit Locally (Strictly Neutral Commit Message):**
   ```bash
   git add . && git commit -m "feat(docs): update management research catalogue and synchronize publish timestamp"
   ```
