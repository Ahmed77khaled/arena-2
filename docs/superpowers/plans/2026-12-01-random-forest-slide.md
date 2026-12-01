# Random Forest Slide 13 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an animated, scientifically accurate Random Forest slide after Decision Tree without altering prior slides.

**Architecture:** Separate vote-example data, the HTML slide shell and the animated SVG illustration. Register one additional slide through existing deck and scene components, and scope CSS to `rf`.

**Tech Stack:** React 19, TypeScript, inline SVG, CSS animations, Vite, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-01-random-forest-design.md`

## Global Constraints

- Change `chatgpt/phase-08-decision-tree-polish` only; main unchanged.
- Illustrative labels and tally are not model metrics.
- Animations replay on slide re-entry and finish with readable static state.
- Preserve keyboard/touch controls, persistent background and reduced motion.

## Review Focus

- Uneven voting: output must match the five visible example predictions.
- Mobile landscape: titles, vote boxes, panel and footer must not overlap.
- Reduced motion: the full final vote must remain visible.
- Slide transitions backward/forward: all animations restart.
- Last slide: no unwanted auto-advance to unfinished slide 14.

### Task 1: Content and data

**Files:** Create `src/randomForestDemo.ts`, test `qa/test09.cjs`.

- [ ] Write a failing test for majority vote and illustrative inputs.
- [ ] Verify it fails for missing module.
- [ ] Implement an exported five-vote dataset and deterministic majority tally.
- [ ] Verify the unit test passes.

### Task 2: Slide and visualizations

**Files:** Create `src/RandomForestSlide.tsx`, `src/RandomForestViz.tsx`; modify `src/deck.ts`, `src/scene.tsx`, `src/slides.css`.

- [ ] Write failing integration/source checks for slide 13, five trees, and scientific narrative.
- [ ] Verify missing-slide failure.
- [ ] Add SVG forest, prediction chips, vote result, teaching panel and closing question.
- [ ] Register Slide 13; add slide-scoped CSS and reduced-motion fallback.
- [ ] Verify tests pass and `npm run build` succeeds.

### Task 3: Review and publish

**Files:** Only the above plus this plan/spec.

- [ ] Check screenshot geometry and scientific labels on desktop and landscape viewport.
- [ ] Run regression tests and inspect diff to ensure Slides 01–12 are unchanged.
- [ ] Commit/publish only to the review branch, trigger the separate preview deployment and inspect its live result.
