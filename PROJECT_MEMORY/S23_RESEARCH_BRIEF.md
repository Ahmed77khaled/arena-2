# S23 Future Work — D-56 stage 1–2: content and reference research
2026-12-11. Discussion only; no concept, implementation or capability approved.

## Project-grounded content
Reviewed exact integrated source f3c4cd29aa755d87df867d26ea0a3a8eab17db95 (deck.ts and S22 component), S22_SCENARIOS, ML_SOURCE_EVIDENCE, SCIENTIFIC_AUDIT_E2, D-52 and D-56. S22 ends "A prediction is not a guarantee." Its three qualitative cautions concern unseen networks, rare attacks and input quality. S23 answers what to investigate or build next, not repeat S22; S24 summarizes actual contributions. Historical notebook b1f4bb0 had a stratified split and CSV feature validation; rebuilt results are not verified. deck.ts records a Future Work / IPS role, not proof of implemented IPS or a final agreed roadmap.

Proposed tracks, subject to user review and rebuilt evidence:
- Test on New Networks — external/time-separated evaluation with compatible features and labels; evaluate rather than promise generalization.
- Improve Rare-Attack Detection — gather diverse labeled examples, compare training-only balancing/weighting and alternative models using held-out per-class recall/F1, macro F1 and false alerts. No promised winner.
- Real-Time Monitoring — investigate live flow collection, compatible input validation, latency, throughput and false alerts in controlled tests. Historical system CSV-based; no verified live capture.
Optional longer-term aspiration: Explore IPS only after validated monitoring, controlled tests and reviewed response policy. Do not portray automatic blocking based solely on predictions, completed capabilities or fixed deadlines. Detection/alerting is not prevention. Suggested takeaway: "Validate. Improve. Extend." No fabricated numbers or progress. These are proposals, not confirmed team commitments.

## Research references checked 2026-12-11
1. MIT EECS Communication Lab — https://mitcommlab.mit.edu/eecs/commkit/slideshow/ (HTML opened): one main message, simple supporting visuals, staged reveal, details in speech. Guidance, not controlled proof of superior X-IDS design.
2. SuperviZ/Inria, Improving Intrusion Detection in Distributed Systems with Federated Learning, defense replay p.106 — https://superviz.inria.fr/assets/pdf/lavaur.pdf#page=106 . Extracted description of transit-style research directions converging on collaborative IDS. Transfer branching relationships, not dense labels or subject claims. Screenshot unavailable.
3. Masaryk University LASARIS Research Roadmap p.19 — https://lasaris.fi.muni.cz/media/3343252/07_bangui.pdf#page=19 . Extracted description of research roadmap and intrusion detection workflow. Explicit relationships can aid understanding; detailed training/test branches would clutter closing slide. Screenshot unavailable.
4. NIST NCCoE Cyber SI Profile Roadmap — https://www.nccoe.nist.gov/sites/default/files/2026-10/cyber-si-profile-roadmap.pdf . Extracted description of ordered milestones and status distinctions. Transfer current/future separation and conditional gates, not complex 13-step serpentine layout or dates. Screenshot unavailable.
5. Cantone, Marrocco, Bria (2024), On the Cross-Dataset Generalization of Machine Learning for Network Intrusion Detection — https://arxiv.org/abs/2402.10974 (HTML opened): within-dataset performance may fail to transfer; supports external validation, no transfer of paper metrics to X-IDS.
6. Resampling imbalanced data for network intrusion detection datasets (2021), Journal of Big Data — https://doi.org/10.1186/s40537-020-00390-x (publisher HTML opened): macro metrics equally weight classes; resampling may change recall/precision tradeoffs. Supports testing, not guaranteed gain.
7. NIST SP 800-94 — https://www.nist.gov/publications/guide-intrusion-detection-and-prevention-systems-idps (publication page opened): distinguish IDS and IPS in conditional future direction; not proof of X-IDS capabilities.

## Preliminary communication structures, not finished scenarios
- Limitation-to-action mapping: strong continuity, clear reasons; avoid repeating S22 or magically turning caveats green.
- Milestone roadmap: clarifies validation before operational testing/IPS; avoid fake dates, percentages or rigid ordering of parallel research.
- Branching research paths: parallel data/model/operational work and network identity; risk of clutter; at most three paths.
Recommend exploring these three structures in the next stage with explicit future status and conditional IPS. No universally best-design claim. Three PDF screenshot calls failed; extracted descriptions only, no pixel-level review or video viewing. No images or animation produced. User asks step-by-step; stop at research/content checkpoint; next develop 2–3 original scenarios with layout, copy, timings, hold, reduced motion, speaker bridge, comparison and recommendation. No source/hosting edits, no Codex.
