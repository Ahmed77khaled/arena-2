# X-IDS projector readability standard — mandatory for new slides
Phase 01: Typography (R01–R05). Scope: implemented slides 01–13, including existing S01-B where present. Phase 02 timing, Phase 03 contrast, Phase 04 chart geometry/stroke and Phase 05 physical projector test remain separate.

## Design rules
- At 1440×810 reference canvas: slide title target 4.65cqw (~67px), section heading 1.95cqw (~28px), explanatory text 1.55cqw (~22px), label/axis text target 1.15cqw (~16.6px), key number 4.5cqw (~65px). These are starting targets, not indiscriminate zoom. SVG viewBox text uses design-space px.
- Prefer concise copy, adequate room and local reflow to reducing important text. Dense diagram exceptions must be documented and visually checked. Do not remove scientific details or fabricate numbers.
- Upper-right redundant edition wording may be visually suppressed; retain slide number. Move figure metadata above the title band, preserve its meaning. Use labels and numbers legible from back of classroom.
- Keep 16:9 navy/cyan identity, exact portrait mapping, supervised learning facts, chart data, animation choreography, reduced-motion behavior, keyboard/swipe/fullscreen and team membership unchanged.
- Future S14–S24: use shared typography tokens from src/shared/styles/projector-typography.css and set local styles to fit; do not defer readability to a final polish pass.
- Acceptance before each new slide: test 1440×810, 1366×768, 1920×1080 and phone landscape (844×390); inspect beginning and final animation states; no clipped or overlapping text, readable chart legends/axes, no footer collisions; run existing QA and build; test on actual projector when available. No claimed visual pass without screenshots/actual review.
- Phase 01 is typography, not animation timing or palette changes. Physical back-row check remains pending.

## Arena-specific note
The verified source snapshot is arena/readability-review at fe6f5cd. Preserve its current full member names and teaching rail. The external S01-B V3 implementation has not been verified on this branch; do not claim it is present. Apply these typography rules to it when integrated.

## Phase 01-B — Group A
Expanded desktop opening and 3+2 team card geometry: 4.8% side margins, 32.5% top, 52% height, 10.05cqw portrait width. Full names and original presentation copy in this branch remain unchanged, with wrapping accommodated. Reserved S01-B styles for the external supervision implementation (not in this verified branch). All motion durations unchanged; no new photo assets. Visual collision and projector checks pending. Future slides must use a generous content band and local reflow rather than shrink-to-fit; keep SVG and HTML geometry aligned.

## Phase 01-B — Group B (S03–S06)
Expanded S03 left text column and labels; S04 two traffic cards and attack labels; S05 stage copy and icon/number size; S06 architecture labels and icons. Shared SVG node centres, links, original copy, timings, palette and mobile layout retained. Arena intro takeaway gets a separate reserved band. Visual inspection still required at reference and projector resolutions.

## Phase 01-B — Group C (S07–S10)
Desktop dataset labels expanded around existing bar anchors; preprocessing stages reflowed into a six-column grid aligned to the first SVG connector; feature group labels become a separate nine-row legend, retaining counts and animation; imbalance counts align in a reserved right column, preserving log-scale geometry and class values. Existing mobile geometry, palette and animation timings retained. Shared DataFlow/FeatureFlow SVG sources unchanged. Visual QA pending.

## Phase 01-B — Group D (S11–S13)
Expanded model cards and closing summary; Decision Tree explanatory rail widened and conditions allowed to wrap; Random Forest uses branch-specific explanatory layout and larger vote/result labels. Kept scientific content, all original counts, example disclaimers, SVG anchors and motion durations. All four layout groups are implemented in this source branch (S01-B remains absent in Arena). Visual collision checks and physical projector approval remain outstanding. Future slides: reserve separate diagram, explanation and takeaway zones before authoring animation.

## Phase 02 — Colors & Contrast
Shared `projector-contrast.css` defines reusable `--projector-*` tokens. For new slides use ink/secondary/muted text over the dark panel, reserve accent colors for semantic labels, keep model color families and data-tier meanings, and reduce decorative glow behind copy. Reference solid palette contrast against #102438: ink 14.87:1, secondary 12.26:1, muted 9.96:1, cyan 11.57:1, blue 7.8:1, purple 9.17:1, benign 12.12:1, attack 9.33:1, gold 10.95:1, border 3.11:1. These are calculated sRGB swatch ratios, not measured projector contrast. Keep opacity/reveal keyframes, SVG geometry, data, and animation durations unchanged. Check semantic differences without relying only on color; physical projection and browser screenshot QA remain pending. Phase 03 owns diagram stroke/geometry, Phase 05 owns the mode toggle.

## Phase 03 — Charts & Diagrams
Projector diagrams use ~2.5–3.4 design-space px for meaningful connectors and ~4.5px for active decision paths, with supportive gridlines lighter. Keep data-bearing angles, bar lengths, log domain, stream width ratios, anchors, reveal delays and packet routes intact. The S10 bars grow from 20px to 26px in height only, centred on the same rows. S09 ring grows from 48px to 54px in thickness, without changing arcs; legend swatches enlarge and long names wrap. S08 stage gaps gain a connecting line. New slides must have explicit readable labels, distinguish decorative and semantic paths, and keep geometry consistent across SVG/HTML overlays. Desktop-only overrides preserve existing mobile geometry. Build, screenshot and physical projection checks are separate; no claimed visual pass without actual inspection.

## Phase 04 — Animation Optimization
Shared logical choreography at 1.5× speed: CSS animations and transitions including delays, count-up timers, row-removal timers and transition-settling timers share one rate. Opening SMIL clocks are driven through original logical 0–10s (~6.67s wall time), then network resumes original ambient SMIL speed. Portrait mesh and alpha-masked reveal retain the original sequence (~3.23s maximum after mount). The existing Arena branch has no supervision bridge; no scene has been invented. Reduced-motion static behavior and manual navigation retained. New slides use logical CSS timings, motionMs for JS timers and useCountUp for counters; avoid double scaling. Runtime visual/timing checks pending.

## Phase 05 — Projector Mode
P switches between Projector (default) and Cinematic. Both retain the Phase 01–04 geometry, readability and 1.5× timing. Projector uses flatter navy, lighter text, opaque surfaces and calmer decorative network; Cinematic restores richer backdrop and accent lighting. Root data-display-mode changes without rerendering the deck; saved preference uses localStorage when available, and ?mode=projector / ?mode=cinematic override initial selection. Small 1.4s mode confirmation; F/Space/arrows retained. Future slides share geometry and timing; scope decoration only to display mode. Browser interaction and physical projector testing remain pending.

## S08 — slower duplicate removal (presenter request)
The duplicate counter now declines linearly over 2.7 logical seconds (1.8 real seconds at 1.5x), versus 0.4 real seconds previously. Holds the intermediate count 2,084,723 until the separate conflict-removal stage completes; merge, cleaned tag, glow and equation follow in order. Exact counts and other slides remain unchanged. Reduced motion displays final values instantly. Prior 104-case browser pass applies to Phase 05; retest this revision.

## S05 — separate objective reading columns
Manual review of actual Phase 05/S08 deployed Chromium screenshots confirmed neighbouring objective text looked merged despite zero frame-overflow flags. Retain the directional five-stage workflow and existing SVG centers. Narrow the stage columns from 19% to 16.3%, giving >=1.825% frame-width gutter, place each original heading and explanation in a separate bounded card, wrap text into lines, preserve desktop 1.65cqw body text and mobile minimums. Keep all scientific content and original animation delays. New browser QA must explicitly check inter-card gaps and text bounds; zero frame-overflow flags alone do not establish readability.

## Visual review follow-up — S02, S09, S11 and S13
Actual Chromium captures exposed several issues not covered by the prior frame-boundary check. S02 enlarges portrait slots from 10.05 to 10.9cqw, with matching text padding; all images, mask and card anchors stay intact. S09 fixes the nested count span overriding its parent type size; 84 now uses 5.8cqw. S11 allocates a dedicated lower band between the test stream and footer. Arena S13 moves the narrator below the subtitle and above the forest, with a two-line caption region; pill geometry matches the 14px monospace font. No new slides, values or timeline changes. Browser screenshots and element clearance checks remain required.

## S03/S04 — calm explanatory motion
Only CSS animations within active Introduction/Problem content or shared traffic stage run at 0.75x, half the previous 1.5x rate. Transitions, shared host repositioning, persistent network and all other slides including S08 retain timing. Problem counters share the slower clock; attack chip reveal spacing increases, malicious panel and final challenge are sequenced. Paths, packet patterns, data and text remain unchanged. Reduced motion remains static. Browser verification required.

## S03 — approved Directional Soft Beam (Proposal 1)
The finite 8-real-second out-and-back scan now uses a 1.8-unit luminous core, a subtle 18-unit symmetric aura and a 60-unit transparent directional trail. The forward trail extends left of the core, the reverse trail mirrors it to the right. Both fade at the turn, with no position jump. Vertical feathering and a fixed scan-area clip prevent hard edges and leakage outside the network. Existing scan duration, completion state, reduced-motion behavior, packet paths, transitions and other slides are retained. Verify direction, opacity, completion and clipping in Chromium before final approval.

## S05 ↔ S06 — calmer shared-element morph
Only direct navigation between Objectives and Architecture uses a 2.8 logical-second settling window (~1.87 real seconds), compared with the previous 0.73s forward. Node/segment/host transforms use 2.1 logical seconds plus existing stagger; remove simultaneous full-layer zoom/surge and delay new labels, zones and pulses. Geometry and content unchanged. Animation/transition event callbacks inspect their target element, not every animation in the frame; full mutation sync remains for delayed effects. Reduced motion resolves instantly. Browser and physical-device performance require verification.

## Approved redesign Phase A — S06 and S08
S06 keeps the nine steps and icons in three numbered serpentine rows with noncrossing edges and sequential reveals. Five S05 markers map semantically to Dataset, Feature Selection, Training, Prediction Results and React Frontend; old animated layers are hidden on S06. S05 design unchanged. S08 replaces the background line with five independent connectors tied to the destination step reveal; row-count sequence unchanged. Reduced-motion final states static. Browser visual/motion QA required.

## Approved Phase B — analytical polish
S09 separates 84 numeric inputs, six excluded identifiers and one Label target. Nine original proportional arcs and counts remain; the 27-class shared node sits in the Label card, not on the feature donut. S10 destination unchanged. S11 three labeled stages with independent held-out test route to evaluation, exact counts and split parameters, model names and closing copy retained. S12–24 untouched. Browser visual and motion QA required.

## Approved micro-polish after Phase B
S05/S06 explanatory build is 11.1% longer (1.35x rather than 1.5x); shared handoff and navigation unchanged. S04 hostile count centered and slightly larger in the existing column. S09 mobile policy note moves up to fix QA footer clearance. S12–24 unchanged.
