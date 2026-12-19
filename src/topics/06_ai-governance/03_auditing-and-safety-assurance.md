# Algorithmic Auditing, Safetywashing & Assurance

Literature on internal and external algorithmic auditing, safetywashing diagnostics, red-teaming, benchmarking, and transparency reporting.

<div class="tile-grid">

<article class="tile">
  <h3>Managing Misuse Risk for Dual-Use Foundation Models (NIST AI 800-1)</h3>
  <div class="pills">
    <span class="pill">Non-Peer-Reviewed</span>
    <span class="pill">NIST AI 800-1</span>
    <span class="pill">Dual-Use Risk</span>
    <span class="pill">Frontier Assurance</span>
    <span class="pill">Misuse Mitigation</span>
  </div>
  <p>Stresses that model evaluations must elicit upper-bound capability (including fine-tuning and scaffolding) before release decisions. Organizes dual-use frontier assurance around anticipating misuse threats, measuring dangerous capabilities, and documenting risk-mitigation evidence. Shapes baseline assurance expectations for frontier labs and enterprise integrators building on dual-use models.</p>
  <a class="tile-link" href="https://doi.org/10.6028/NIST.AI.800-1.ipd">Read source →</a>
</article>

<article class="tile">
  <h3>Safetywashing: Do AI Safety Benchmarks Actually Measure Safety Progress?</h3>
  <div class="pills">
    <span class="pill">Peer-Reviewed</span>
    <span class="pill">Safetywashing</span>
    <span class="pill">Benchmark Validity</span>
    <span class="pill">Evaluation Science</span>
    <span class="pill">Capabilities vs Safety</span>
  </div>
  <p>Meta-analysis demonstrating that many widely cited 'AI safety benchmarks' correlate tightly with upstream model capabilities, creating misleading illusions of safety progress. Many popular safety evals are heavily confounded with general intelligence/compute—allowing capability gains to masquerade as safety breakthroughs ('safetywashing'). Audits discriminant validity between genuine safety robustness and raw upstream compute/capability scaling across public benchmarks. Requires risk officers to validate that enterprise safety benchmarks measure actual failure mitigation independent of model size.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2407.21792">Read source →</a>
</article>

<article class="tile">
  <h3>Sociotechnical Safety Evaluation of Generative AI Systems</h3>
  <div class="pills">
    <span class="pill">Non-Peer-Reviewed</span>
    <span class="pill">Sociotechnical Evaluation</span>
    <span class="pill">Three-Layer Framework</span>
    <span class="pill">Safety Assurance</span>
    <span class="pill">Human Interaction</span>
  </div>
  <p>Demonstrates that static capability benchmarks miss emergent risks triggered only during prolonged human-AI interaction or mass deployment. Decomposes safety assurance into Layer 1 (Technical Capability), Layer 2 (Human Interaction Context), and Layer 3 (Systemic Ecosystem Impact). Guides enterprise governance teams to pair automated model evals with longitudinal human-factors testing.</p>
  <a class="tile-link" href="https://doi.org/10.48550/arXiv.2310.11986">Read source →</a>
</article>

<article class="tile">
  <h3>Holistic Evaluation of Language Models (HELM)</h3>
  <div class="pills">
    <span class="pill">Peer-Reviewed</span>
    <span class="pill">HELM</span>
    <span class="pill">Multi-Metric Evaluation</span>
    <span class="pill">Calibration</span>
    <span class="pill">Benchmarking</span>
  </div>
  <p>Replaces single-score leaderboards with a multi-metric evaluation matrix measuring accuracy, calibration, robustness, fairness, bias, toxicity, and efficiency. Reveals pervasive trade-offs—higher raw accuracy does not guarantee calibration, robustness under perturbations, or toxicity control. Formulates a scenario-by-metric evaluation taxonomy explicitly separating accuracy from operational trustworthiness properties. Encourages CIOs and risk officers to evaluate candidate models across multi-dimensional assurance scorecards.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2211.09110">Read source →</a>
</article>

<article class="tile">
  <h3>Toward Trustworthy AI Development: Mechanisms for Supporting Verifiable Claims</h3>
  <div class="pills">
    <span class="pill">Non-Peer-Reviewed</span>
    <span class="pill">Verifiable Claims</span>
    <span class="pill">Third-Party Audits</span>
    <span class="pill">Compute Hardware</span>
    <span class="pill">Institutional Assurance</span>
  </div>
  <p>Unverified corporate safety pledges fail credibility tests without privacy-preserving audit trails and external red-team bounties. Categorizes verification mechanisms across institutional (third-party auditing, red-teaming, incident sharing), software (audit trails, interpretability), and hardware layers. Catalyzed modern AI safety institute evaluation protocols, bug-bounty programs, and structured external red teaming.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2004.07213">Read source →</a>
</article>

</div>
