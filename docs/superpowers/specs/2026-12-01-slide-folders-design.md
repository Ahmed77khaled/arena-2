# X-IDS Slide Folder Organization — Approved Design

## Intent

Make every slide easy to locate and edit by placing its presentation component, visual helpers, and slide-specific CSS together. Preserve the exact content, animations, slide order, touch/keyboard controls, and shared visuals. Implement first on `chatgpt/phase-08-decision-tree-polish`; do not touch `main` or Arena's branch.

## Approaches

- **One file per slide:** simplest, but styles and visuals would still be scattered.
- **A folder per slide (chosen):** colocates component, supporting visuals, data, and styles while keeping common stages in `shared/`.
- **Rebuild the entire deck framework:** larger risk and unnecessary for a directory-only change.

## Structure

- `src/slides/01-opening/` … `src/slides/13-random-forest/`: one component per slide, relevant SVG helpers/data, scoped `styles.css`.
- `src/shared/`: reused visuals, hooks, utilities, components, data, and shared styles.
- `src/scene.tsx`: shared stage composition and navigation; `src/deck.ts`: slide order and metadata.
- `src/slides.css`: thin stylesheet manifest of imports preserving the existing CSS cascade order.

## Safety

- Relocate code without rewriting slide content or timing.
- Keep the existing shared background/flow components shared, not duplicated into each slide.
- Keep the overall CSS rule order byte-equivalent when split; avoid CSS modules or aggressive selector changes.
- Update tests that explicitly read old file paths without relaxing their assertions.
- Build and run the full QA suite, compare production CSS and browser screenshots before/after, then push only the review branch.
