# Strategic Technology Management & Adaptation: On-Demand Update Guide

This runbook documents how to update the **Strategic Technology Management & Adaptation** mdBook knowledge portal.

The update procedure is **on-demand and time-agnostic**. It is designed to be executed as-needed at any point in time—whether tomorrow, after a few weeks, months, or years into the future.

---

## 1. Quick Update via Trigger Command: `/updatesite`

When operating inside `mgmt-tech-research`, mentioning `/updatesite` in chat triggers the automated repository-scoped skill (`.agents/skills/updatesite/SKILL.md`).

This repository-scoped trigger executes the complete update sequence:
1. Queries remote atomic time servers (`node scripts/get_remote_time.js`).
2. Audits existing Markdown pages under `src/` without unnecessary paraphrasing.
3. Sources newly recognized top-tier research advancements into `src/<domain>/`.
4. Enforces vendor-neutral git commit hygiene.
5. Runs `node validate.js` and `mdbook build --dest-dir /tmp/mgmt-tech-research`.

---

## 2. Step-by-Step Manual Update Procedure

### Step 1: Remote Time Synchronization
Do not rely on local workstation clocks. Always fetch verified atomic time from authoritative remote servers:
```bash
node scripts/get_remote_time.js
```

Update the `Published:` badge in `src/01_index.md` (and `Verified:` dates in updated domain `03_relevance.md` / `01_index.md` files):
```markdown
`Published: YYYY-MM-DDTHH:MM:SSZ`
```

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

Ensure every `.md` file stays **under 2000 lines**, uses `https://` links only, marks non-peer-reviewed reports clearly, and structures deep dives inside `<details><summary>Summary &amp; Deep Dive</summary>` blocks.

---

### Step 3: Gap Analysis & Sourcing New Research (Strictly No Paraphrasing)
* **Strict Rule:** Avoid arbitrary paraphrasing or rewriting of already valid content.
* **When to Update:** Only update an entry if:
  1. A newly recognized breakthrough paper from top scholars has gained widespread acceptance across the community.
  2. A previous entry had an outdated preprint or link requiring factual correction to official DOI.
  3. A new calendar year has commenced and new breakthrough milestones need to be indexed.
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

### Step 5: Pre-Commit Validation & Build Check
Run the automated guardrail suite and mdBook build:
```bash
node validate.js
mdbook build --dest-dir /tmp/mgmt-tech-research
```

---

### Step 6: Commit Locally
Once validation passes with zero errors:
```bash
git add .
git commit -m "feat(docs): update workplace AI adoption catalogue and socio-technical frameworks"
```
