# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Strategic Technology Management & Adaptation** mdBook knowledge portal, tracking **Technology & AI Adoption**, **Socio-Technical & Diffusion Frameworks**, **Engineering Systems Design & Innovation**, **Human-AI Organizing**, **Agentic AI**, **AI Governance**, **Research Tools**, and **Quick-Read Learning Concepts**.

---

## Architecture & Directory Layout

Content is authored directly in clean mdBook Markdown organized by domain folder:

* `book.toml` - Minimal mdBook configuration (`ayu` default & preferred dark theme, `/tmp/mgmt-tech-research` build-dir).
* `run.sh` - Local mdBook preview & build runner (`./run.sh` serves from `/tmp/mgmt-tech-research`).
* `src/SUMMARY.md` - mdBook sidebar and chapter hierarchy.
* `src/01_index.md` - Home page with overview, `Published:` UTC badge, freshness legend, and domain links.
* `src/<domain>/` - Domain folders (`adoption`, `frameworks`, `systems-innovation`, `human-ai`, `agentic-organizing`, `ai-governance`, `research-tools`, `learning`), each containing `01_index.md` plus numbered subpages (`< 2000` lines each).
* `validate.js` - Automated Markdown guardrail validator (`< 2000` lines/page, placeholders, personal paths, HTTPS URLs, fake arXiv check, AI disclaimers, peer-review & caution tags, `Verified:`/`Published:` timestamps, `SUMMARY.md` coverage, `--check-commit`, and `--check-links`).
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `scripts/check_links.js` - Live DOI Handle API & external HTTPS liveness auditor.
* `UPDATE.md` - Tool-agnostic operational runbook for weekly audits, inclusion criteria, updates, and publishing.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `.github/workflows/deploy.yml` - Automated GitHub Pages build & deployment pipeline (`validate.js` + `mdbook build` + `deploy-pages` on push to `main`).
* `.github/workflows/weekly-audit.yml` - Weekly scheduled audit (`06:00 UTC` Mondays) running `node validate.js --check-links`, freshness checks, and updating a `[Weekly Review]` GitHub issue.

---

## Single-Turn Update Protocol

When requested to add or update research records, execute these steps in a single turn:

### 1. Select Target Domain Folder
* Workplace / AI Adoption / Deskilling / Productivity → `src/adoption/`
* Formal Models / TAM / UTAUT / STS / TOE / CFIR → `src/frameworks/`
* Systems Design / Conway's Law / Modularity / Compute & Platform Strategy → `src/systems-innovation/`
* Strategic Human-AI Decision Rights / Complementarity / Situated AI → `src/human-ai/`
* Agentic AI / Multi-Agent Coordination / Delegation / Context Architecture → `src/agentic-organizing/`
* AI Governance / EU AI Act / Auditing / Safety Assurance → `src/ai-governance/`
* Active Academic & GenAI Research Tools → `src/research-tools/`
* Definitions & Quick-Read Learning Concepts → `src/learning/`

### 2. Markdown Entry Rules (`< 2000` Lines per File)
- Keep every `.md` file under `src/` **under 2000 lines**.
- Use inline code pills (`` `...` ``) for years, peer-review status (`` `Peer-Reviewed` `` or `` `⚠️ Not Peer-Reviewed (...)` ``), levels of analysis, and optional per-entry verification date (`` `Verified: YYYY-MM-DD` ``), plus `<details><summary>Summary &amp; Deep Dive</summary>` blocks for structured notes.
- Every `⚠️ Not Peer-Reviewed (...)` entry in the six literature domains must include a `> [!CAUTION]` callout.
- When adding a new period or topic file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
- Use `https://` links only and put ASCII architecture flows in fenced ```` ```text ```` blocks.

### 3. Update Timestamps (`Published:` vs `Verified:`)
Run `node scripts/get_remote_time.js` and update `Published:` in `src/01_index.md`:
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
```
Only update `Verified:` dates (`src/<domain>/01_index.md`, `03_relevance.md`, and per-entry `` `Verified: YYYY-MM-DD` ``) on pages and entries whose claims and links were **actually audited** during the run.

### 4. Verification, Link Check & Guardrail Audit
Run the automated guardrail validation (including `--check-links` when network access is available) and mdBook build before staging:
```bash
node validate.js --check-commit "feat(docs): update management research catalogue and synchronize publish timestamp"
node validate.js --check-links
mdbook build --dest-dir /tmp/mgmt-tech-research
```
*Never commit if `validate.js` or `mdbook build` fails.*

### 5. Commit & Push to Publish
**Vendor-Neutral Commit Policy:** Strictly forbid highlighting or naming corporate entities, consultancies, or universities in git commit messages.
```bash
git add . && git commit -m "feat(docs): update management research catalogue and synchronize publish timestamp"
git push origin main
```
*(Skip `git commit` / `git push` if the user explicitly requests local-only edits without committing or pushing.)*

---

## On-Demand Trigger Command: `/updatesite`
When `/updatesite` is mentioned in chat while operating in `mgmt-tech-research`:
1. **Remote Atomic Time:** Run `node scripts/get_remote_time.js` to query atomic NTP/HTTPS servers and update `Published:` in `src/01_index.md`, plus `Verified:` / `Verdict` dates **only** on `src/<domain>/01_index.md`, `03_relevance.md`, and entries audited in this run.
2. **Audit Existing Records:** Verify Markdown pages across all domain folders under `src/` without arbitrary paraphrasing.
3. **Gap & Sourcing Analysis:** Incorporate newly recognized top-tier publications meeting the inclusion criteria in [UPDATE.md](UPDATE.md).
4. **Guardrail, Link & Build Audit:** Execute `node validate.js --check-commit "<msg>"`, `node validate.js --check-links` (if networked), and `mdbook build --dest-dir /tmp/mgmt-tech-research`.
5. **Neutral Commit & Push:** Commit with a vendor-neutral message and run `git push origin main` to deploy to GitHub Pages (unless instructed to keep changes local).

---

## Content Integrity & Sourcing Rules
* Always provide direct public HTTPS URLs (such as official DOIs, SSRN, NBER, arXiv, AIS eLibrary, or open access portals).
* All descriptions must be original academic synthesis. Do not reproduce verbatim abstract text.
* Macro trends must highlight broad scholarly movements without promotional bias.
* Commit messages must never highlight corporate or academic institution names. Consult [UPDATE.md](UPDATE.md) for full operational procedures.
