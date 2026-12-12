# Strategic Technology Management & Adaptation: Update & Audit Guide

This runbook documents how to maintain, audit, and publish the **Strategic Technology Management & Adaptation** mdBook knowledge portal using standard CLI tools (`node`, `mdbook`, `git`)—independent of any specific AI assistant.

---

## 1. Update Cadence & Triggers

* **Automated Weekly Audit (`.github/workflows/weekly-audit.yml`):** Runs every Monday at `06:00 UTC` (and manually via `workflow_dispatch`). It executes `node validate.js --check-links`, flags domain pages whose `Verified:` date is older than 30 days, checks DOI/HTTPS link health, and opens or updates a `[Weekly Review]` GitHub issue so freshness gaps are tracked systematically.
* **On-Demand Updates (Tool-Agnostic CLI or `/updatesite`):** Follow Section 2 manually with any editor/assistant, or mention `/updatesite` in chat inside `mgmt-tech-research` if using an assistant with `.agents/skills/updatesite/SKILL.md` enabled.

---

## 2. Step-by-Step Update & Publish Procedure

### Step 1: Remote Time Synchronization & Freshness Rules
Do not rely on local workstation clocks. Fetch verified UTC time from authoritative remote servers:
```bash
node scripts/get_remote_time.js
```

Distinguish the two timestamps strictly:
* **`Published:` (`src/01_index.md`):** Records the latest portal build/release UTC timestamp (`Published: YYYY-MM-DDTHH:MM:SSZ`). Update on content releases.
* **`Verified:` (`src/<domain>/01_index.md`, `src/<domain>/03_relevance.md`, and optional per-entry `` `Verified: YYYY-MM-DD` `` pills):** Only update `Verified:` on pages and entries whose underlying claims, DOI/URLs, and peer-review tags were **actually checked** during this run. Never bump `Verified:` blindly on untouched files.

---

### Step 2: Content Audit & Integrity Check
Verify that all existing pages across `src/` remain valid:
* `src/adoption/` - Technology & AI Adoption in Organizations and Workplaces
* `src/frameworks/` - Socio-Technical & Diffusion Evaluation Frameworks
* `src/systems-innovation/` - Bridging Engineering Systems Design, Management & Innovation
* `src/human-ai/` - Human-AI: Strategic Organizing, Management & Technology
* `src/agentic-organizing/` - Agentic AI & Multi-Agent Organizing
* `src/ai-governance/` - AI Governance, Regulation & Socio-Technical Assurance
* `src/research-tools/` - Academic & GenAI Research Tools
* `src/learning/` - Definitions, Quick Read & Learning Concepts

Formatting and guardrail rules (enforced by `validate.js`):
* Keep every `.md` file **under 2000 lines**.
* Use `https://` links only (canonical DOIs, arXiv, SSRN, NBER, AIS eLibrary, official regulatory/standards portals).
* Every entry in the six literature domains (`adoption`, `frameworks`, `systems-innovation`, `human-ai`, `agentic-organizing`, `ai-governance`) **must** carry either `` `Peer-Reviewed` `` or `` `⚠️ Not Peer-Reviewed (<category>)` ``. Every `⚠️ Not Peer-Reviewed` entry **must** include a `> [!CAUTION]` notice block.
* Structure deep dives inside `<details><summary>Summary &amp; Deep Dive</summary>` blocks.
* Include `` `Verified: YYYY-MM-DD` `` on newly added or re-audited entries when their source and claims have been directly verified.

---

### Step 3: Inclusion Criteria & Sourcing (Strictly No Arbitrary Paraphrasing)
* **Strict Rule:** Avoid arbitrary paraphrasing or rewriting of already valid content.
* **Inclusion Bar:** Add new entries only when they meet at least one objective scholarly standard:
  1. **Peer-Reviewed Milestone:** Published in flagship management, economics, IS, or CS venues (e.g., *Management Science*, *Organization Science*, *MIS Quarterly*, *Information Systems Research*, *Strategic Management Journal*, *Nature*, *Science*, *ACM CHI/FAccT*) using rigorous empirical identification (RCT, natural experiment, longitudinal panel) or formal theory.
  2. **Authoritative Standard / Consensus Report:** Binding regulation or consensus institutional framework (e.g., EU AI Act, NIST standards, International AI Safety Report, Stanford HAI AI Index), clearly tagged `` `⚠️ Not Peer-Reviewed (<category>)` `` with a `> [!CAUTION]` callout.
  3. **Factual Correction or New Period:** Replacing a preprint URL with its published official DOI, correcting an empirical/summary mismatch against the primary source, or opening a new calendar-year file.
* Exclude unverified vendor marketing blogs and generic opinion pieces.
* When adding a new period or topic file, link it in `src/<domain>/01_index.md` and register it in `src/SUMMARY.md`.

---

### Step 4: Neutral Git Commit Hygiene
**Strict Policy:** Never highlight or mention corporate entities, consultancies, or universities in git commit messages.

* ❌ **Forbidden:** `feat: add consultancy AI adoption survey and university case studies`
* ✅ **Approved:** `feat(docs): update workplace AI adoption catalogue and socio-technical frameworks`

Validate your proposed commit message before staging:
```bash
node validate.js --check-commit "feat(docs): update workplace AI adoption catalogue and socio-technical frameworks"
```

---

### Step 5: Pre-Commit Validation, Link Audit & Build Check
Run the automated guardrail suite, live link/DOI verification (when online), and mdBook build:
```bash
node validate.js --check-links
mdbook build --dest-dir /tmp/mgmt-tech-research
```
*(In offline/sandboxed environments, run `node validate.js` and rely on `.github/workflows/weekly-audit.yml` or a networked run for `--check-links`.)*

---

### Step 6: Commit Locally
Once validation and build pass with zero errors:
```bash
git add .
git commit -m "feat(docs): update workplace AI adoption catalogue and socio-technical frameworks"
```

---

### Step 7: Push to Publish
Push to `main` so `.github/workflows/deploy.yml` runs validation, builds the mdBook portal, and deploys to GitHub Pages (unless you intentionally want to keep changes local):
```bash
git push origin main
```
