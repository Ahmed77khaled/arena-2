# S23 — Approved implementation brief: Beyond the Evidence Boundary
Date: 2026-12-11
Approval: Explicit user approval received: انا موافق ابدا. This authorizes implementation of the recommended Hybrid B+C concept only on the isolated ChatGPT branch. It does not authorize merging to main, deployment, changing S01/S22/S24, or modifying Arena Refined.

## Narrative purpose
S22 closes with A prediction is not a guarantee. S23 turns that evidence boundary into honest future research directions, while leaving the actual conclusion and final identity moment to S24. Echo S01's network-gathering visual language in reverse: current X-IDS stays within a small amber dashed evidence boundary at left; three cyan routes expand outward into parallel research directions. Avoid a central hub/card grid and avoid repeating S22's centered shield/vignette layout.

## Locked composition
- Existing shared navy/cyan network world; do not edit shared background.
- Standard deck title top-left: FUTURE RESEARCH / PROPOSED DIRECTIONS, title Future Work.
- Top-right figure FIG. 23 and clear status PROPOSED / NOT IMPLEMENTED.
- Main visual: compact current X-IDS anchor within dashed amber evidence boundary at left; three curved cyan routes fan outward to three vertically spaced, open lanes (no cards).
- Lane 1: Test on New Networks / External validation; a distinct network topology / environment glyph.
- Lane 2: Improve Rare-Attack Detection / More representative examples; mostly neutral examples with a few amber rare examples; no count, chart, performance promise or invented data.
- Lane 3: Real-Time Monitoring / Validate live inputs; schematic flow passing through an input-validation gate; explicitly conceptual, not a working capture or existing feature.
- From the monitoring lane only, a thin amber dashed route leads to a modest outlined Explore IPS endpoint with After validation / long-term possibility. It is not a fourth equal priority, not an automatic protection promise and not guaranteed by completion of other branches.
- Closing takeaway: Validate. Improve. Extend.
- Preserve white/secondary text, cyan route accents, amber evidence boundary/caution, open negative space, high contrast and legible typography. SVG/CSS only.

## Animation storyboard (logical seconds)
0.0–0.8: title and current X-IDS anchor/evidence boundary settle.
0.8–1.7: three routes extend/fan outward from the current evidence boundary.
1.7–3.0: new-network validation lane and topology appear.
3.0–4.2: rare-attack examples lane appears.
4.2–5.5: live-flow / input-validation lane appears.
5.5–6.5: dashed conditional IPS possibility appears.
6.5–7.0: Validate. Improve. Extend. resolves.
Then hold final full composition until presenter navigation. Never auto-advance.
Use shared MOTION_RATE convention for logical delays. Reduced motion shows complete final still immediately, no travelling packets or route drawing. Replay is achieved by leaving and returning via existing deck lifecycle; do not add controls or change navigation.

## Technical scope
- New folder src/slides/23-future-work/ with FutureWorkSlide.tsx and styles.css.
- Add future-work slide metadata to src/deck.ts with explicit number 23; total planned remains 24 and S24 remains absent/unimplemented.
- Import new component and mount a SlideCanvas in src/scene.tsx, DeckBar position 20.
- Add new stylesheet import at end of src/slides.css.
- Add focused qa/test23.cjs and branch-scoped .github/workflows/s23-draft-qa.yml; build and existing regression tests run on isolated branch. No new dependencies.
- No edits to src/shared, prior slide components/styles, project background, Main, draft hosting repo, Arena Refined or deployment configuration.
- If testing reveals a required shared change, stop and document before expanding scope.

## Acceptance
Build succeeds; static QA confirms exact numbering/copy/status and absence of fake metrics; all existing regression suites pass; new slide is present in deck/navigation with number 23/24; normal and reduced motion settle correctly; 1440×810 and 1280×720 layout checked, plus 844×390 landscape where feasible; title, labels, IPS endpoint, takeaway and footer do not overlap/clip; previous slides unchanged. Browser visual evidence required before declaring visual QA passed. No deployment until user reviews the branch/preview and separately approves.


## S23 implementation and rendered QA — COMPLETE, awaiting user review

Date: 2026-12-11. Approved concept: Hybrid B+C — Beyond the Evidence Boundary.
Source: `chatgpt/s23-beyond-evidence-boundary` at `8081998c4c0cbde6e3d7a9e6f4795f358d253f50`, based on S22 integrated source `f3c4cd29aa755d87df867d26ea0a3a8eab17db95`.
Diff: 15 files (5 added, 10 modified). New slide component and SVG/CSS; deck registration 23/24; scene mount at navigation position 20; stylesheet import; focused S23 tests; branch-scoped QA workflow; six legacy slide-count tests adjusted to account for the appended scene.

### Verified
- Production build passed.
- Required regression suite: 112/112 passed.
- Expanded regression suite: 121/121 passed.
- Chromium rendered QA: 6/6 profiles passed — 1440×810, 1280×720, and 844×390 landscape, each in normal and reduced-motion mode.
- Footer clearance: 19.25 CSS px (1440×810), 17.02 px (1280×720), 7.28 px (844×390 landscape); no document overflow and zero browser console/page errors.
- Reduced-motion profiles show the complete static composition; normal profiles finish all staged reveals and hold without auto-advance.
- Screenshots and per-profile JSON: workflow run `48760104673`, artifact `16510516507` (`s23-browser-evidence`, 6 PNG + 6 JSON + summary).

### Browser-driven corrections
- Fixed the current-system anchor vertical placement: the shared reveal keyframe was overriding a translateY centering transform.
- Scoped a landscape-only hide for the legacy portrait fallback while S23 is active, preventing it from extending the page below the 16:9 frame without changing the portrait fallback or shared styles.
- Increased phone-landscape lane typography and moved the takeaway upward after the first measurement found a 3.25 px footer collision; final minimum clearance is 7.28 px.

### Scope and release gate
- No edits to `src/shared`, earlier slide components/styles, the shared network background, Main, Arena Refined, or the draft preview repository.
- S23 exists only on the isolated ChatGPT source branch. No PR, merge, deployment, or live preview was created.
- `S24` remains unimplemented. Rebuilt scientific evidence remains pending; this slide clearly labels all directions as proposed/not implemented and IPS as a conditional long-term possibility.
- Next action: user reviews the S23 branch/evidence and separately authorizes whether to merge into the S22 draft or publish a preview. Do not merge or deploy without that approval.
