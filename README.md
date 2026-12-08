# X-IDS — Interactive Cybersecurity Presentation

A cinematic 16:9 presentation of **Network Intrusion Detection Using Machine Learning**, built with React, TypeScript and animated SVG.

## Live versions

| Version | Link | Source |
| --- | --- | --- |
| **Main — approved presentation** | [Open X-IDS](https://ahmed77khaled.github.io/arena-2/) | [`main`](https://github.com/Ahmed77khaled/arena-2/tree/main) |
| **Preview — review changes separately** | [Open X-IDS Preview](https://ahmed77khaled.github.io/arena-2-preview/) | [`chatgpt/phase-08-decision-tree-polish`](https://github.com/Ahmed77khaled/arena-2/tree/chatgpt/phase-08-decision-tree-polish) |

> ✅ **Preview is live:** The separate [`arena-2-preview`](https://github.com/Ahmed77khaled/arena-2-preview) repository builds this review branch and deploys it independently from `main`. [Open the live preview](https://ahmed77khaled.github.io/arena-2-preview/).

## Which one should I open?

- **During the actual presentation:** Use the **Main** link.
- **When reviewing ChatGPT's experimental slide changes:** Use the **Preview** link.
- **To compare code before accepting a change:** Open the [comparison with `main`](https://github.com/Ahmed77khaled/arena-2/compare/main...chatgpt/phase-08-decision-tree-polish).

The preview is separate from the main site. Reviewing it does **not** require merging the experimental branch into `main`.

## Review-branch slide progress

- **Slide 12 — Decision Tree:** single-tree explanation with animated decision path.
- **Slide 13 — Random Forest (Phase 09):** five animated trees, illustrative majority voting and the transition question leading toward XGBoost. This teaching example is **not** an actual X-IDS model prediction.
- **Slide 14 — XGBoost:** planned; not built yet.

Slides are presenter-controlled and never auto-advance. The deck still reserves 24 total positions, while only implemented slides are navigable.

## Where to edit a slide

Every implemented slide has its own numbered folder under `src/slides/`:

| Slide | Folder | What lives there |
| --- | --- | --- |
| 01 Opening | `src/slides/01-opening/` | Intro title and opening-specific styles |
| 02 Team | `src/slides/02-team/` | Team content and styles |
| 03–10 | `src/slides/03-introduction/` through `10-imbalance/` | Each slide's component and styles |
| 11 ML Approach | `src/slides/11-ml-approach/` | Model pipeline component, SVG helper and styles |
| 12 Decision Tree | `src/slides/12-decision-tree/` | Decision Tree component, SVG visualization and styles |
| 13 Random Forest | `src/slides/13-random-forest/` | Forest component, SVG visualization, demo voting data and styles |

- Change a slide's wording in its `*Slide.tsx` file and its visuals in that folder's `*Viz.tsx` or helper component.
- Change its own animation and appearance in the **same folder's `styles.css`**.
- The original shared canvas/brand styles are in `src/shared/styles/identity.css`; existing cross-slide mobile adjustments remain in `src/shared/styles/mobile.css`. These shared files can also affect the opening and individual slides.
- Shared background, cross-slide SVG flows, hooks, and utilities are in `src/shared/`; edit those only when the change should affect several slides.
- `src/slides.css` is an **ordered stylesheet import manifest**. Keep its order intact: changing CSS cascade order may change the presentation.
- `src/scene.tsx` mounts the slides and provides navigation; `src/deck.ts` defines slide order and metadata.

This is a file-organization refactor. The cinematic animation timings, scientific copy, keyboard/swipe navigation, and shared persistent network remain unchanged.

## Presentation controls

- Navigate between slides using the keyboard.
- On a phone or tablet, rotate to **landscape**, then swipe **left** for the next slide or **right** for the previous slide. Short taps and vertical movement do not change slides.
- The slide-footer arrows are tappable, with larger touch targets on touch-screen devices. The opening slide also has a touch-only **Next slide** arrow.
- Each slide's animation runs automatically; no clicking is needed.
- Windows **Animation effects** should be enabled for the full cinematic experience, because this presentation respects the system's reduced-motion preference.

## Updating the preview

The preview repository builds the source from the named review branch. After pushing another review change, run its **Deploy X-IDS Preview** GitHub Actions workflow to refresh the live preview. No changes to `main` are needed.

## New slide acceptance

Follow [the projector readability standard](PROJECTOR-READABILITY.md) for every new slide (including S14–S24). Phase 01 typography is loaded after the presentation styles; future timing, contrast and chart geometry passes are separate.
