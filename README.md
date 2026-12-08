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
