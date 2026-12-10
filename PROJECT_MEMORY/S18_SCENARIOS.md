# S18 — Model Integration: scenario discussion (not approved)

Base for eventual implementation: `44ee44adc49283b0a08ef391847aa2bd1d967f83` (S17 hybrid). D-52 and D-53 apply.

Narrative: S15 comparison → S16 errors → S17 importance → S18 bringing a trained model into the application → S19 FastAPI request/inference flow. S18 is about artifact compatibility and loading, not model training or HTTP routing. Existing scientific values and original filenames are historical.

- A — Model handoff pipeline: trained model → export/package → load → compatibility checks → runtime. Reveal nodes and links in sequence. Straightforward, but similar to earlier pipeline slides.
- B — Model Activation: central large artifact capsule, neutral schematic checkpoints for model artifact, feature order/preprocessing contract and class mapping. Light moves to each checkpoint; show Pending, never success without evidence. Strong focal point, avoid suggesting mandatory separate encoder or invented serialization format.
- C — Training vs Runtime: clear left/right domains, a model package crosses their boundary. Strong conceptual separation and S19 continuity; can be too static if no focal point.

Recommended hybrid B+C: left TRAINING ENVIRONMENT (trained model, selection pending), center large MODEL PACKAGE (artifact and compatible metadata), right APPLICATION RUNTIME (loading/inference readiness pending). One schematic transfer animation, then three concise compatibility labels, then the API handoff cue. Keep no more than three blocks, shared navy/cyan mesh, legibility, auto playback/replay, reduced motion. No specific file extension, selected model, metrics, actual deployment success, encoder presence or verified implementation claims until new repo. Concept discussion only; user may change or approve. No code yet.
