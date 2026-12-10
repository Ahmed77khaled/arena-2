# D-53 — Collaborative scenario-first design gate

The user explicitly reminded the coordinator of the established collaborative design process on 2026-12-10. This applies to S17 and every subsequent slide, including future redesigns on receipt of rebuilt results.

1. Identify slide purpose, narrative continuity from the previous slide and handoff to the next, with scientific limits and what is still pending.
2. Present 2–3 distinct scenarios, each with composition, visual story, animation sequence, readability and trade-offs. Recommend one, explain why it suits the whole presentation. Concepts are discussion only.
3. Discuss the user's feedback, alternate ideas or hybrid concepts. Obtain explicit user approval of a specific scenario before writing code, assigning Codex implementation, or changing the live draft. General continuation permission is not concept approval.
4. Record approved storyboard, then implement only that scoped concept in isolated draft source, run regression/browser QA, and present actual interactive review. Wait for slide-specific feedback/acceptance before moving on. Preserve D-52 evidence gate and all protected branches.

## S17 discussion — not yet approved

- A: Current scorecard baseline — ranked four horizontal tracks and separate interpretation notes; sequential reveal; straightforward, readable, but visually repeats S15/S16 card layouts.
- B: From network flow to feature ranking — abstract flow passes through a neutral model-analysis node, then separates into four ranked horizontal tracks; method-specific evidence only, no implication of per-flow explanation, selection, causal attribution or internal mechanics. A concise interpretation caveat remains. Transition from S16 error analysis to S17 global importance to S18 integrated model artifact. No invented features, ranking values, or bar lengths until new evidence; animation reveals empty slots only in pending mode.
- C: Single focused ranking chart — centered chart with four large rows, method/model caption and one short caveat, then a visual handoff to S18; strongest projector readability, least explanatory motion.

Coordinator recommendation: B, with C's uncluttered chart and short text; the user may choose A, B, C, hybrid, or a different concept. No implementation authorization inferred. Existing S17 exploration remains accessible on its branch; no new code or deployment changes while discussing.

## S17 approved hybrid B+C (2026-12-10)

2026-12-10 — User explicitly approved S17 hybrid B+C: abstract network traffic → neutral model-analysis node → branching paths → four large ranked tracks, minimal text and projector readability. Keep existing shared background; motion is illustrative, not individual inference or causal evidence. Show four empty tracks in pending state; actual bars only from verified manifest. Preserve previous exploration 407538d as checkpoint, implement only S17. Prior exploration hosting run 48596624353 now completed successfully (CI status checked); this is not acceptance of its design. New hybrid requires own QA and live review, then explicit feedback before S18. No final data or production publication.

Storyboard: 0.6s traffic rail; 1.0s analysis node; 1.55s connector trunk; four equal-weight branches and rows staggered from 2.0s; final short global/not-causal caveat at approximately 4s. Use schematic SVG/CSS motion, no raster images or dependence on new data. Reduced motion displays settled scene immediately. Pending tracks have no fill; verified tracks share one 0–100% of total scale. Visual review required before S18.
