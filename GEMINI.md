# Repository Runbook & Operational Guidelines

## Overview
This repository hosts the **Strategic Technology Management & Adaptation** mdBook knowledge portal, tracking **Technology & AI Adoption**, **Socio-Technical & Diffusion Frameworks**, **Engineering Systems Design & Innovation**, **Human-AI Organizing**, **Agentic AI**, **AI Governance**, **Research Tools**, and **Quick-Read Learning Concepts**.

---

## Architecture & Directory Layout

Content is authored directly in clean mdBook Markdown organized by domain folder:

* `book.toml` - Minimal mdBook configuration (`ayu` default & preferred dark theme, `/tmp/mgmt-tech-research` build-dir).
* `run.sh` - Local mdBook preview & build runner (`./run.sh` serves from `/tmp/mgmt-tech-research`).
* `src/SUMMARY.md` - mdBook sidebar and chapter hierarchy.
* `src/01_index.md` - Home page with overview, `Published:` UTC badge, and domain links.
* `src/<domain>/` - Domain folders (`adoption`, `frameworks`, `systems-innovation`, `human-ai`, `agentic-organizing`, `ai-governance`, `research-tools`, `learning`), each containing `01_index.md` plus numbered subpages (`< 2000` lines each).
* `validate.js` - Automated Markdown guardrail validator (`< 2000` lines/page, placeholders, personal paths, HTTPS URLs, fake arXiv check, AI disclaimers, `--check-commit`).
* `scripts/get_remote_time.js` - Multi-server atomic NTP & HTTPS remote time synchronizer.
* `UPDATE.md` - Operational runbook for on-demand site updates and `/updatesite` protocol.
* `.agents/skills/updatesite/SKILL.md` - Repository-scoped Antigravity trigger skill for `/updatesite`.
* `.github/workflows/deploy.yml` - Automated GitHub Pages deployment pipeline (`validate.js` + `mdbook build`).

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
- Use inline code pills (`` `...` ``) for years, peer-review status (`Peer-Reviewed` or `⚠️ Not Peer-Reviewed (...)`), and levels of analysis, and `<details><summary>Summary &amp; Deep Dive</summary>` blocks for structured notes.
- When adding a new period or topic file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.
- Use `https://` links only and put ASCII architecture flows in fenced ```` ```text ```` blocks.

### 3. Update Publish Timestamp
Run `node scripts/get_remote_time.js` and update the `Published:` badge in `src/01_index.md` (and `Verified:` in relevant `03_relevance.md` pages):
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
```

### 4. Verification & Guardrail Audit
Run the automated guardrail validation and mdBook build before staging:
```bash
node validate.js --check-commit "feat(docs): update management research catalogue and synchronize publish timestamp"
mdbook build --dest-dir /tmp/mgmt-tech-research
```
*Never commit if `validate.js` or `mdbook build` fails.*

### 5. Commit Locally
**Vendor-Neutral Commit Policy:** Strictly forbid highlighting or naming corporate entities, consultancies, or universities in git commit messages.
```bash
git add . && git commit -m "feat(docs): update management research catalogue and synchronize publish timestamp"
```

---

## On-Demand Trigger Command: `/updatesite`
When `/updatesite` is mentioned in chat while operating in `mgmt-tech-research`:
1. **Remote Atomic Time:** Run `node scripts/get_remote_time.js` to query atomic NTP/HTTPS servers and update `Published:` in `src/01_index.md` as well as `Verified:` / `Verdict` dates in `src/<domain>/03_relevance.md` and `01_index.md`.
2. **Audit Existing Records:** Verify Markdown pages across all domain folders under `src/`.
3. **Gap & Sourcing Analysis:** Incorporate newly recognized top-tier publications without unnecessary paraphrasing of existing content.
4. **Guardrail & Build Audit:** Execute `node validate.js --check-commit "<msg>"` and `mdbook build --dest-dir /tmp/mgmt-tech-research`.
5. **Neutral Commit:** Commit with vendor-neutral description.

---

## Content Integrity & Sourcing Rules
* Always provide direct public HTTPS URLs (such as official DOIs, SSRN, NBER, arXiv, AIS eLibrary, or open access portals).
* All descriptions must be original academic synthesis. Do not reproduce verbatim abstract text.
* Macro trends must highlight broad scholarly movements without promotional bias.
* Commit messages must never highlight corporate or academic institution names. Consult [UPDATE.md](UPDATE.md) for full operational procedures.
