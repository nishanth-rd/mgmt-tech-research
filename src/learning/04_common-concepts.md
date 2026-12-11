# Cross-Topic Overlap Concepts

`4 quick-read concepts`

## 5. Cross-Topic Sociomaterial & Governance Models

### Sociomaterial Imbrication (Affordances & Constraints)

`Foundational Classic` `⇄ Cross-Topic / Common` `Workgroup & Socio-Technical`

**Origin:** Paul M. Leonardi (2011)  
**Tags:** `Cross-Topic` `Imbrication` `Affordances` `Sociomateriality`

Shows how human routines and digital tools interlock like roof tiles ('imbrication')—people reshape software or change their habits depending on what the tech affords or blocks.

> **Memory Hook:** Picture overlapping roof tiles: Human routines and AI capabilities interlock—shifting one tile shifts the whole roof.

<details><summary>Quick-Read Guide &amp; Canonical Papers</summary>

**What It Does:** Bridges social agency and technical design by showing that neither humans nor tools act alone: when a system blocks a workflow, workers either alter the routine or reconfigure the tool.

**Used Today:** Used in both socio-technical systems research and Human-AI studies to trace how prompts, guardrails, and human habits co-evolve over time.

**When to Use & Limits:** Ideal for longitudinal studies of tool customization and workflow adaptation. Requires tracking both human and technical changes over time.

**Key Constructs to Remember**

- Imbrication (Human + Material Interlocking)
- Perceived Affordances
- Material Constraints
- Routine vs. Technology Flexing
- Cumulative Path Dependency

**1. Core Definition, Theory & How It Works**

- **Rejection of Technological Determinism:** Argues tools neither dictate behavior autonomously nor serve as blank slates; material software constraints actively push back against human goals.
- **Affordances as Relational Action Possibilities:** An AI prompt or simulation interface offers different affordances depending on a user's immediate work objective rather than intrinsic code properties.
- **Sequential Interlocking ('Imbrication'):** Just as Roman roof tiles overlap chronologically, human routines stack atop past software configurations and reshape subsequent infrastructure updates.
- **Perception-Driven Pivot:** Experiencing a workflow constraint triggers either 'flexing routines' (humans change work habits) or 'flexing technology' (teams tweak configs, prompts, or UI).

**2. Conceptual Architecture & Structural Flow**

```text
[1. Work Objective Encounter] Worker attempts task inside existing sociomaterial infrastructure
          │
          ▼
[2. Perceived Affordance vs. Constraint] Material system features either enable novel action or block intended execution
          │
          ▼
[3. Agency Flex Decision] Under constraint: modify human organizational routine OR reconfigure software/prompt artifacts
          │
          ▼
[4. Imbricated Sedimentation] New interlock layer becomes baseline infrastructure constraining the next cycle
```

**3. Where It Is Used Today & Organizational Practice**

- **Tracking Generative AI Prompt Evolution:** Scholars trace how analysts build shared custom GPT instructions and workflow workarounds when enterprise LLMs restrict file context.
- **Clinical & Engineering Agile Customizations:** Health-IT and DevOps leaders audit why engineers bypass rigid CI/CD gates or configure IDE agents around organizational bottlenecks.
- **Reconciling Hardware Limits & Human Norms:** Bridges computer-science feature engineering with qualitative organizational ethnography without erasing technical agency.

**4. Empirical Evidence & Landmark Findings**

- **Leonardi (2011, MISQ):** Longitudinal field study of automotive crashworthiness engineers showed identical simulation software triggered alternating routine redesigns and software re-architecting.
- **AI Workplace Transfers:** Recent organizational studies confirm 'shadow AI' workarounds mirror classic constraint-induced technology flexing before IT formalizes enterprise policies.

**5. When to Use, Pitfalls & Reviewer Traps**

- **Avoid Treating Affordances as Static Properties:** Always pair an affordance label with the specific actor goal rather than listing UI features as 'affordances'.
- **Longitudinal Demand:** Cross-sectional snapshots cannot capture imbrication sequences—design pre/post observations or version-history trace logs.
- **Do Not Confuse Material Agency with Consciousness:** Algorithms enact programmed rules reliably; social intentionality remains distinct even as agency interlocks.

**Related Canonical & Recent Papers**

- **When Flexible Routines Meet Flexible Technologies: Affordance, Constraint, and Imbrication of Agencies** (2011, Paul M. Leonardi (MIS Quarterly)) — [https://doi.org/10.2307/23043493](https://doi.org/10.2307/23043493)
- **Using Technology and Constituting Structures: A Practice Lens for Studying Technology in Organizations** (2000, Wanda J. Orlikowski (Organization Science)) — [https://doi.org/10.1287/orsc.11.4.404.14600](https://doi.org/10.1287/orsc.11.4.404.14600)

</details>

---

### Agentic IS & Dynamic Delegation

`Modern AI / GenAI Era` `⇄ Cross-Topic / Common` `Dyadic & Multi-Agent`

**Origin:** Baird & Maruping (2021); Stelmaszak et al. (2025); Liu et al. (2025)  
**Tags:** `Cross-Topic` `Agentic IS` `Dynamic Delegation` `Principal-Agent`

Extends classic IS adoption into two-way delegation: humans delegate tasks to AI agents, and algorithms increasingly delegate tasks and escalations back to humans.

> **Memory Hook:** Think 'Two-Way Handshake': It is no longer just humans using tools—humans and AI agents continuously pass the baton back and forth.

<details><summary>Quick-Read Guide &amp; Canonical Papers</summary>

**What It Does:** Replaces one-way 'user clicks software' models with dynamic delegation contracts—explaining when authority should shift between human experts and autonomous agents.

**Used Today:** Core framework for designing enterprise AI agents, human-in-the-loop escalation triggers, and hybrid service operations.

**When to Use & Limits:** Best for studying interactive, multi-step AI systems rather than static tools. Requires clear observability of handoff points.

**Key Constructs to Remember**

- Delegation Archetypes (Appraising, Reflexive, Informing, Enacting)
- Bidirectional Human-Algorithm Delegation
- Principal-Agent Alignment
- Hidden Markov Delegation Dynamics
- Decision Rights Contracts

**1. Core Definition, Theory & How It Works**

- **Shift Beyond Passive Artifacts:** Classic adoption theories (TAM/UTAUT) assumed software waits passively for human commands; Agentic IS artifacts perceive state and initiate independent action.
- **Four Bidirectional Archetypes:** Baird & Maruping (2021) specify Appraising, Reflexive, Informing, and Enacting agentic roles spanning decision support through autonomous execution.
- **Reverse Algorithmic Delegation:** Platforms and triage engines routinely assign edge cases, routing alerts, and quality checks BACK to human workers (Stelmaszak et al., 2025).
- **Temporal State Transitions:** Delegation is never static—trust shocks, model accuracy drifts, and workload stress drive dynamic switches captured via Hidden Markov Models (Liu et al., 2025).

**2. Conceptual Architecture & Structural Flow**

```text
[1. Endowment & Mandate Setup] Explicitly define human principal preferences, agent autonomy limits, and risk tolerances
          │
          ▼
[2. Bidirectional Task Dispatch] Human delegates routine execution OR agent escalates uncertain edge cases back to human
          │
          ▼
[3. Monitoring & Coordination Loop] Trace logs verify adherence against principal intent without micromanaging every step
          │
          ▼
[4. Dynamic State Re-Calibration] Confidence gains or error shocks expand/contract autonomous delegation authority
```

**3. Where It Is Used Today & Organizational Practice**

- **Autonomous Coding & DevOps Agents:** Engineering teams specify file-write scopes, test verification gates, and PR review escalation budgets.
- **Clinical & Financial Exception Triage:** Diagnostic AI handles unambiguous baselines and delegates ambiguous rare-case patients directly to specialist panels.
- **Enterprise Multi-Agent Orchestration:** Operations architects govern handoffs between specialized planner, fetcher, and executor models.

**4. Empirical Evidence & Landmark Findings**

- **Liu et al. (2025, MISQ):** Modeled longitudinal field traces showing human-AI dyads transition cleanly between under-delegation, balanced unity, and over-delegation regimes.
- **Fügener et al. (2022, ISR):** Proved AI-initiated delegation of low-confidence cases beats human-initiated delegation because humans suffer metacognitive calibration errors.

**5. When to Use, Pitfalls & Reviewer Traps**

- **Do Not Apply Classic TAM Blindly:** 'Ease of Use' does not capture responsibility risk when delegating irreversible actions to autonomous software.
- **Moral Hazard & Liability Gaps:** Multi-agent sub-delegation obscures root accountability unless explicit delegation contracts log every downstream tool call.
- **Escalation Fatigue:** Reverse delegation fails if agents flood humans with low-signal alerts without clear priority triage.

**Related Canonical & Recent Papers**

- **The Next Generation of Research on IS Use: A Theoretical Framework of Delegation to and from Agentic IS Artifacts** (2021, Aaron Baird, Likoebe M. Maruping (MIS Quarterly)) — [https://doi.org/10.25300/MISQ/2021/15882](https://doi.org/10.25300/MISQ/2021/15882)
- **When Algorithms Delegate to Humans: Exploring Human-Algorithm Interaction** (2025, Marta Stelmaszak et al. (MIS Quarterly)) — [https://doi.org/10.25300/MISQ/2024/17911](https://doi.org/10.25300/MISQ/2024/17911)
- **Find the Good. Seek the Unity: A Hidden Markov Model of Human-AI Delegation Dynamics** (2025, Liu et al. (MIS Quarterly)) — [https://doi.org/10.25300/MISQ/2024/18232](https://doi.org/10.25300/MISQ/2024/18232)

</details>

---

### Algorithmic Control & Contested Terrain (Kellogg's 6 Rs)

`Modern AI / GenAI Era` `⇄ Cross-Topic / Common` `Organization & Labor`

**Origin:** Kellogg, Valentine & Christin (2020)  
**Tags:** `Cross-Topic` `Algorithmic Control` `6 Rs` `Workplace Power`

Maps six mechanisms employers use to direct, evaluate, and discipline workers via algorithms—alongside how workers push back ('algoactivism').

> **Memory Hook:** Recall '6 Rs in 3 Pairs': Direct (Restrict, Recommend), Evaluate (Record, Rate), Discipline (Replace, Reward).

<details><summary>Quick-Read Guide &amp; Canonical Papers</summary>

**What It Does:** Connects socio-technical system design to workplace power dynamics, showing how opaque metrics and automated nudges reshape autonomy and trigger workarounds.

**Used Today:** Widely cited in platform labor studies, AI productivity monitoring debates, warehouse/logistics management, and white-collar telemetry governance.

**When to Use & Limits:** Essential for analyzing worker autonomy, surveillance, and resistance in AI-managed workplaces. Focuses on control dynamics rather than raw technical accuracy.

**Key Constructs to Remember**

- Restricting & Recommending (Direction)
- Recording & Rating (Evaluation)
- Replacing & Rewarding (Discipline)
- Algoactivism (Worker Resistance)
- Technical Control Extension

**1. Core Definition, Theory & How It Works**

- **Beyond Bureaucratic Hierarchy:** Algorithmic systems substitute statistical real-time visibility and automated nudges for traditional human middle-management supervision.
- **Algorithmic Direction (Restricting & Recommending):** Interfaces limit choices to approved menus while prompting real-time pricing, routing, or sales scripts.
- **Algorithmic Evaluation (Recording & Rating):** Ubiquitous telemetry tracks micro-second timestamps alongside automated customer/peer rankings.
- Algorithmic Discipline & Resistance (Replacing & Rewarding -> Algoactivism): Rapidly promotes/deactivates accounts programmatically, sparking collective workarounds and platform obfuscation.

**2. Conceptual Architecture & Structural Flow**

```text
[1. Algorithmic Direction] System Recommends optimal sequence and Restricts unapproved employee autonomy
          │
          ▼
[2. Continuous Telemetry Evaluation] System Records granular micro-behaviors and Rates performance automatically
          │
          ▼
[3. Automated Discipline] Bonuses Reward compliance while non-compliance triggers automated Replacing
          │
          ▼
[4. Contested Resistance ('Algoactivism')] Workers organize platform-gaming, shadow metrics, and collective legal pushes
```

**3. Where It Is Used Today & Organizational Practice**

- **White-Collar Copilot Telemetry Governance:** Auditing whether developer or call-center AI metrics breed gaming rather than authentic quality improvement.
- **Platform & Gig-Economy Policy Compliance:** Regulators scrutinize opaque deactivation rules across ride-hailing, delivery, and freelance digital labor.
- **Logistics & Fulfillment Operations Design:** Balancing automated pick-path pacing against worker burnout and injury variance.

**4. Empirical Evidence & Landmark Findings**

- **Kellogg et al. (2020, Annals):** Synthesized labor-process theory across dozens of platform and enterprise sites proving algorithmic control shifts power asymmetrically toward system architects.
- **Worker Gaming Patterns:** Field studies consistently document workers reverse-engineering rating windows and coordinating collective log-offs to preserve wage floors.

**5. When to Use, Pitfalls & Reviewer Traps**

- **Avoid Purely Deterministic Surveillance Claims:** Even hyper-monitored algorithmic settings provoke creative human workarounds rather than passive obedience.
- **Separate Beneficial Workflow Aid from Punitive Control:** Transparent recommender nudges owned by teams differ sharply from punitive unilateral monitoring.

**Related Canonical & Recent Papers**

- **Algorithms at Work: The New Contested Terrain of Control** (2020, Katherine C. Kellogg, Melissa A. Valentine, Angèle Christin (Academy of Management Annals)) — [https://doi.org/10.5465/annals.2018.0174](https://doi.org/10.5465/annals.2018.0174)
- **Working and Organizing in the Digital Age: Next Steps in Datafication and Algorithmic Control** (2018, Samer Faraj, Stella Pachidi, Karla Sayegh (Information and Organization)) — [https://doi.org/10.1016/j.infoandorg.2018.10.001](https://doi.org/10.1016/j.infoandorg.2018.10.001)

</details>

---

### Socio-Technical AI Risk Governance (NIST AI RMF 1.0 & AI 600-1)

`Modern AI / GenAI Era` `⇄ Cross-Topic / Common` `Enterprise & Regulatory`

**Origin:** NIST (2023, 2024)  
**Tags:** `Cross-Topic` `NIST AI RMF` `Governance` `Risk Assurance`

Operationalizes socio-technical AI safety into four continuous lifecycle functions—Govern, Map, Measure, and Manage—including dedicated Generative AI risk profiles.

> **Memory Hook:** Remember the 4-step loop: 'GOVERN sets rules -> MAP the context -> MEASURE the risks -> MANAGE in production.'

<details><summary>Quick-Read Guide &amp; Canonical Papers</summary>

**What It Does:** Turns abstract AI ethics principles into an auditable engineering and organizational risk workflow linking technical benchmarks with human-AI deployment contexts.

**Used Today:** Adopted as the primary voluntary/reference governance standard by enterprise AI risk committees, federal contractors, and model assurance teams.

**When to Use & Limits:** Ideal for structuring enterprise AI governance and pre-deployment risk reviews. Voluntary guidance—must be paired with binding regional laws (e.g., EU AI Act) where applicable.

**Key Constructs to Remember**

- GOVERN (Accountability & Culture)
- MAP (Socio-Technical Context & Impacts)
- MEASURE (Testing, Red-Teaming & Metrics)
- MANAGE (Mitigation & Incident Response)
- GenAI Profile Risks (NIST AI 600-1)

**1. Core Definition, Theory & How It Works**

- **Lifecycle Socio-Technical Bridging:** Recognizes that AI failures emerge from interactions between datasets, model architectures, human operators, and organizational incentives—not code alone.
- **Four Core Functions:** GOVERN establishes cross-functional ownership; MAP documents operational context and affected stakeholders; MEASURE quantifies bias, robustness, and security; MANAGE tracks deployment controls.
- **Trustworthy Characteristics:** Anchors evaluation across seven properties—Valid & Reliable, Safe, Secure & Resilient, Accountable & Transparent, Explainable & Interpretable, Privacy-Enhanced, and Fair.
- **GenAI Specialization (NIST AI 600-1):** Adds targeted mitigations for confabulation/hallucination, CBRN misuse, homogenization, supply-chain provenance, and pre-trained data leakage.

**2. Conceptual Architecture & Structural Flow**

```text
[1. GOVERN (Foundation)] Charter enterprise AI risk policies, accountability sign-off, and culture
          │
          ▼
[2. MAP (Socio-Technical Framing)] Define use-case boundaries, affected populations, and failure harm pathways
          │
          ▼
[3. MEASURE (Verification)] Execute quantitative evals, bias checks, and red-team stress-testing
          │
          ▼
[4. MANAGE (Production Control)] Deploy kill-switches, post-market telemetry, and feedback back into GOVERN
```

**3. Where It Is Used Today & Organizational Practice**

- **Enterprise Model Review Boards:** Risk officers mandate NIST Map-Measure-Manage dossiers before signing off on external LLM API deployments.
- **Public Sector & Procurement Standards:** Government RFPs benchmark vendor trustworthiness documentation directly against NIST AI RMF profiles.
- **Cross-Walking ISO/IEC 42001 & EU AI Act:** Multinationals harmonize NIST voluntary functions with mandatory European regulatory conformity assessments.

**4. Empirical Evidence & Landmark Findings**

- **Regulatory Convergence:** Serves as the primary socio-technical translation taxonomy connecting academic fairness/safety findings (Selbst et al.; Raji et al.) with auditable enterprise controls.
- **NIST AI 600-1 Adoption:** Rapidly standardized enterprise red-teaming criteria across confabulation, copyright provenance, and prompt-injection attack surfaces.

**5. When to Use, Pitfalls & Reviewer Traps**

- **Paper-Compliance Theater:** Completing NIST checklists as a one-time pre-launch ritual misses ongoing production distribution drift ('safetywashing').
- **Non-Binding Baseline:** NIST provides voluntary risk architecture—organizations operating globally must verify binding regional obligations like EU AI Act high-risk mandates.

**Related Canonical & Recent Papers**

- **Artificial Intelligence Risk Management Framework (NIST AI RMF 1.0) and Socio-Technical Profile** (2023, National Institute of Standards and Technology (NIST)) — [https://doi.org/10.6028/NIST.CSWP.28](https://doi.org/10.6028/NIST.CSWP.28)
- **Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)** (2024, National Institute of Standards and Technology (NIST)) — [https://doi.org/10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)
- **Fairness and Abstraction in Sociotechnical Systems** (2019, Andrew D. Selbst, Danah Boyd, Sorelle A. Friedler, Suresh Venkatasubramanian, Janet Vertesi (ACM FAT*)) — [https://doi.org/10.1145/3287560.3287598](https://doi.org/10.1145/3287560.3287598)

</details>
