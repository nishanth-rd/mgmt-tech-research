# Strategic Technology Management & Adaptation

> **Academic Minimalist Research Portal & Systems Knowledge Base**  
> High-density curation for researchers, PhD scholars, and technology executives. Zero fluff.  
> Built with **mdBook** (`ayu` dark theme) with clear demarcation between peer-reviewed literature and reputed industry/university reports.

[![Content Guardrails](https://img.shields.io/badge/Guardrails-Passing-52b788?style=flat-square&logo=github)](validate.js)
[![Theme: Ayu Dark](https://img.shields.io/badge/Theme-Ayu%20Dark-274136?style=flat-square)](book.toml)
[![License: MIT & CC-BY-4.0](https://img.shields.io/badge/License-MIT%20%26%20CC--BY--4.0-74c69d?style=flat-square)](LICENSE)

🌐 **Live Portal:** [https://nishanth-rd.github.io/mgmt-tech-research/](https://nishanth-rd.github.io/mgmt-tech-research/)

---

## 1. Tracked Academic Domains

This repository curates peer-reviewed academic literature alongside clearly demarcated non-peer-reviewed institutional, regulatory, and standards reports across two major knowledge sections under `src/`:

### Topics, Research & Trends
1. **Technology & AI Adoption in Organizations and Workplaces (`src/adoption/`)**  
   *Empirical research on workforce productivity, deskilling and entry-level talent pipeline effects, human-AI teaming, the automation-augmentation paradox, and algorithmic workplace management.*
2. **Socio-Technical & Diffusion Evaluation Frameworks (`src/frameworks/`)**  
   *Formal adoption, acceptance, and implementation science frameworks including TAM, TAM2, TAM3, UTAUT, UTAUT2, Rogers' Diffusion of Innovations (DOI), TOE, Socio-Technical Systems (STS) theory, CFIR 2.0, RE-AIM, and dynamic delegation models.*
3. **Bridging Engineering Systems Design, Management & Innovation (`src/systems-innovation/`)**  
   *Socio-technical alignment, Conway's Law, product and software modularity, dynamic capabilities, platform governance, compute infrastructure, and open-weight versus proprietary strategy.*
4. **Human-AI: Strategic Organizing, Management & Technology (`src/human-ai/`)**  
   *Decision architectures, situated AI resource bundles, human-AI ensembles, productivity J-curves, complementarity boundaries, creative homogenization, and executive governance.*
5. **Agentic AI & Multi-Agent Organizing (`src/agentic-organizing/`)**  
   *Bidirectional human-agent delegation, context architecture, principal-agent mechanics, multi-agent coordination topologies, bounded autonomy, and synthetic organizational simulation.*
6. **AI Governance, Regulation & Socio-Technical Assurance (`src/ai-governance/`)**  
   *EU AI Act compliance, harmonized standards, white-box and external algorithmic auditing, safetywashing diagnostics, compositional agent authorization, and liability imputation.*
7. **Academic & GenAI Research Tools (`src/research-tools/`)**  
   *Active empirical, structural modeling, qualitative coding, systems engineering (DSM/ABM/MSR), evaluation harness, and source-grounded GenAI tools regularly used by professors, postdocs, and researchers across all research domains.*

### Definitions, Quick Read & Learning (`src/learning/`)
1. **Socio-Technical Frameworks (`src/learning/02_socio-technical-frameworks.md`)** — Quick-read definitions, memory hooks, key constructs, current applications, and canonical DOI links.
2. **Human-AI Concepts & Teaming (`src/learning/03_human-ai.md`)** — Quick-read summaries of human-AI collaboration, delegation, oversight, and bounded autonomy concepts.
3. **Cross-Topic Overlap Concepts (`src/learning/04_common-concepts.md`)** — Shared sociomaterial and governance concepts bridging both learning topics.

---

## 2. Local Development & Preview

Using the included `run.sh` helper (builds into `/tmp/mgmt-tech-research` and serves locally on port `8083` by default):

```bash
./run.sh          # Serve mdBook locally (builds to /tmp/mgmt-tech-research)
./run.sh build    # Build static mdBook output into /tmp/mgmt-tech-research
```

Or directly with `mdbook`:

```bash
mdbook serve --dest-dir /tmp/mgmt-tech-research
mdbook build --dest-dir /tmp/mgmt-tech-research
```

*(You can override the port with `PORT=xxxx ./run.sh` or build directory with `BUILD_DIR=/tmp/custom ./run.sh`.)*

---

## 3. Running Guardrails & Validation

Run the automated validation suite before any local commit:

```bash
# Validate Markdown pages, peer-review tags, Verified/Published timestamps, paths, and URLs
node validate.js

# Also verify live DOI resolution and external HTTPS link liveness
node validate.js --check-links

# Test vendor-neutral commit hygiene
node validate.js --check-commit "feat(docs): update management research catalogue and synchronize publish timestamp"
```

Every Markdown page under `src/` must stay under **2000 lines**. GitHub Actions automates both publishing and weekly maintenance:

* **Build & Deploy (`.github/workflows/deploy.yml`):** Runs `node validate.js`, builds the mdBook site, and deploys it to GitHub Pages on every push to `main` (and via `workflow_dispatch`).
* **Weekly Audit (`.github/workflows/weekly-audit.yml`):** Runs every Monday at `06:00 UTC` (plus `workflow_dispatch`) to execute `node validate.js --check-links`, check `Verified:` freshness across domain pages, and open or update a `[Weekly Review]` GitHub issue.

---

## 4. Maintenance & Operational Guides

* **[UPDATE.md](UPDATE.md)**: Tool-agnostic step-by-step update runbook (standard Node.js, mdBook, and Git CLI workflow), inclusion criteria, and weekly audit policy.
* **[GEMINI.md](GEMINI.md)**: Assistant-oriented operational guidelines and single-turn update procedures.
* If using an assistant with repository skills enabled, mentioning `/updatesite` in chat inside `mgmt-tech-research` triggers the same sequence automatically.

---

## 5. License

* **Code & Infrastructure:** [MIT License](LICENSE)
* **Curated Academic Summaries & Knowledge Base:** [Creative Commons Attribution 4.0 International (CC-BY-4.0)](LICENSE)
