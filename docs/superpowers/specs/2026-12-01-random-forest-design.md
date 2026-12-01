# Phase 09 — Random Forest Slide 13

## Intent

Follow the existing Decision Tree slide with a projector-readable, automatic explanation of Random Forest, before the planned XGBoost section.

## Requirements

- Preserve Slides 01–12 and the full-screen 16:9 cyber-academic styling, persistent SVG background, keyboard/touch controls and reduced-motion support.
- Use the current `arena-2` review branch only; do not change or deploy `main`.
- Animate one tree expanding into five independently voting trees, then the majority decision. Hold the ending until the presenter manually advances.
- Clearly label displayed predictions as an illustrative example, not actual measured X-IDS predictions.
- Explain bootstrap samples, random feature subsets, parallel predictions, majority voting, strengths and limitation in concise English. No training code or invented accuracy.
- End with the approved question: “What if the next tree could learn from previous mistakes?”

## Approach

Use reusable React SVG tree glyphs with CSS stage delays, plus accessible HTML descriptions and vote chips. All timing lives in the new slide's CSS and restarts when the canvas becomes active. Reuse current footer and deck infrastructure. Alternatives considered: video (not interactive/replayable) and canvas/WebGL (extra complexity); SVG fits the existing code and accessibility needs.

## Verification

Run source tests, TypeScript/Vite build, inspect the live 16:9 preview and avoid overlaps. Keep Phase 09 off the approved main branch.
