# Slide Folder Organization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan.

**Goal:** Colocate all 13 slide components and their dedicated files; preserve their runtime and visual output.

**Architecture:** Keep `scene.tsx` as the stage coordinator and `deck.ts` as the metadata registry. Move slide components into numbered folders, shared utilities into `shared/`, and split the monolithic CSS into ordered imported chunks. Extract the opening slide's JSX into its own component while reusing existing controls and playback references.

**Tech Stack:** React 19, TypeScript, Vite 7, Node test runner, Playwright/Chromium.

### Task 1: Lock in the existing behavior

1. Run `npm run build`, `qa/test08.cjs`, `qa/test09.cjs` and record the baseline CSS checksum.
2. Add a structural test requiring all 13 slide folders and the new imports; verify it fails on the old structure.

### Task 2: Colocate components and shared pieces

1. Move slide `.tsx` files, visuals, and demo data into numbered folders with `git mv`.
2. Move reused visuals, hooks, and utilities into `src/shared/`.
3. Update module import paths without changing business logic.
4. Extract opening slide JSX and the reused control icon into separate components.
5. Fix path references in existing tests, retaining all scientific and animation assertions.

### Task 3: Separate styles without visual changes

1. Split `slides.css` at existing semantic section boundaries into per-slide and shared styles.
2. Replace it with an ordered `@import` manifest using the original source order.
3. Relocate original identity/presentation styles and isolate opening-credit rules.
4. Verify every original CSS rule remains in the same cascade order and check Vite output.

### Task 4: Verify and publish

1. Run TypeScript/Vite build, structural test, all existing QA tests, and `git diff --check`.
2. Compare production CSS contents/hash and browser rendering at desktop and laptop viewports.
3. Review for accidental content/timing changes; commit and push only `chatgpt/phase-08-decision-tree-polish`.
4. If safe, refresh independent preview deployment, verify and report. Never merge to `main`.
