# CINEMATIC ACADEMIC — Design System v1.0

**Standalone creative and technical specification | PowerPoint · Web · Interactive presentations**

Use this document as the design authority. All essential rules are contained here. No website, repository, online assets, scraping, or external reference is required. Apply the design to the supplied subject matter; do not copy the example project's content, branding or scientific claims. The accompanying local screenshots, when supplied, are visual references only. This specification extracts the established visual language of an academic interactive presentation and adds explicit reusable recommendations; it is not a claim that every proposed token or component was present in the original code.

## 1. Creative direction

**Style name:** Cinematic Academic / Precision Dark. A premium, technical, visually guided presentation with the discipline of an editorial academic deck and the motion language of an engineered interface. Think dark navy, precise linework, restrained electric cyan, large white headlines, semantic color, purposeful movement and spacious composition. Make the subject the star, not the effects.

- One slide/screen = one question, one visual explanation, one memorable conclusion.
- A continuous visual world links scenes. Reuse a low-contrast network, abstract geometry or subject-appropriate motif; never restart the background unnecessarily.
- Build a narrative: context → problem → mechanism → evidence → real outcome → implications → conclusion. Adapt to the supplied topic; not every topic needs all stages.
- Design for an audience with mixed technical knowledge. Explain through relationships, motion and diagrams; place long explanations in presenter notes or supporting text.
- No template monotony, excessive neon, random particles, decorative HUD clutter, all-glass cards, fake dashboard metrics or illegible microtext. Avoid stock-photo backgrounds unless appropriate to the subject.
- The final still must communicate the idea without animation. Evidence qualifications must remain visible. Never fabricate data, product capabilities, results or sources.

## 2. Color and surfaces

Reference values come from the established visual identity; some role assignments below are normalized for portability. Use semantic roles, not a random rainbow. Cyan is the dominant accent; blue and purple identify distinct categories only when helpful. Green is positive/normal, coral is adverse/error, gold is caution/pending. Always pair meaning with text, shape or icon rather than color alone.

| Token | Cinematic HEX | Projector HEX | Role |
|---|---|---|---|
| canvas | #030914 | #030914 | Outer canvas / letterboxing |
| background | #08111F | #08111F | Main slide / app background |
| atmosphere | #08243A | #08111F | Radial light; subdued in projector |
| panel | #0B1C2E | #0B1929 | Main readable surface |
| panel-raised | #102438 | #102438 | Elevated card / focused zone |
| panel-accent | #123247 | #123247 | Selected / highlighted surface |
| border | #42677C | #6B93AC | Panel and diagram borders |
| divider | #293B4D | #37536B | Quiet separation |
| ink | #EDF8FF | #FFFFFF | Primary text |
| secondary | #D6E5F0 | #E4EFF7 | Supporting text |
| muted | #A6BBC9 | #C9DFEC | Metadata, small annotations |
| primary | #4BDCF5 | #A1F0FF | Main action / selected path |
| blue | #6B8AF0 | #B1C3FF | Secondary category |
| purple | #B48CFF | #DECEFF | Distinct third category |
| positive | #7EF7E8 | #A0FFE5 | Normal / successful / benign |
| negative | #FF9D8F | #FFC5B9 | Error / risk / adverse |
| warning | #F0B45C | #FFE0A5 | Caution / pending |
| focus | #78E3FF | #A1F0FF | Keyboard focus indicator |

Cinematic background gradient (source-derived): radial ellipse at 76% 50%, #08243A 0%, #081523 42%, #08111F 75%, #060E1B 100%. Projector mode uses a flat #08111F base and strong surfaces. An optional background veil darkens the mesh behind content. Soft panel gradient: #102438 → #0B1C2E. Reserve stronger gateway/hero gradient #17485C → #0B2234 for the focal object. Use 1–2 px crisp lines, thin borders, restrained glow only on active paths, no glow around every panel. Text must never depend on glow for legibility.

Pending badge reference: #332B21 fill, #FFE2A2 text, #B39155 border. Clearly label unknowns as Pending / Not verified / Illustrative. Do not substitute zero or fictitious numbers.

## 3. Typography and hierarchy

Use Arial, Helvetica or a metrically compatible sans-serif. Technical metadata, section kickers, figure labels and counters use Courier New or monospace. Avoid display fonts that compete with diagrams. Left-align most explanatory text; center only purposeful focal moments. Use short sentence-case titles, not all caps except small section labels. Tight headline tracking (approximately −0.055em); normal body tracking and 1.2–1.5 line height.

Reference deck uses a 1440×810 canvas and container-relative units (1cqw = 14.4 px at 1440). Portable typography targets below derive from its hierarchy; round values for PowerPoint and adapt to available space rather than shrinking arbitrarily.

| Role | Web slide target | At 1440 px | PowerPoint recommended* |
|---|---:|---:|---:|
| Opening hero | 8–11.45cqw | 115–165 px | 58–80 pt |
| Slide title | 4.2–4.65cqw | 60–67 px | 38–44 pt |
| Section / panel heading | 1.65–2.1cqw | 24–30 px | 19–24 pt |
| Body / subtitle | 1.55–1.7cqw | 22–24 px | 18–22 pt |
| Key numerical value | 4.5–5.4cqw | 65–78 px | 42–52 pt |
| Technical label | 1.05–1.2cqw | 15–17 px | 12–16 pt |
| Figure / footer metadata | ~1cqw | 14 px | 10–13 pt |

*PowerPoint sizes are adaptation recommendations, not an exact CSS-to-point conversion. Essential explanatory text should generally be at least 18 pt; smaller metadata is acceptable only when supplementary and readable in context. If a layout is dense, shorten content or split the slide instead of squeezing it. Verify with actual presentation projection.

## 4. Composition and layout

### Presentation canvas
- Widescreen 16:9, design baseline 1440×810; test at 1280×720 too. Preserve aspect ratio with letterboxing rather than stretching. PowerPoint standard widescreen 13.333×7.5 inches.
- Horizontal safe margin 5–7% (72–101 px at 1440). Use a stable title region at approximately x=5–7%, y=11–14%. Small uppercase section kicker above title, short subtitle below if needed. Upper-right figure/section metadata is optional.
- Main visual zone typically y=28–84%, x=6–94%; adapt for opening, team and large focal scenes. Footer near y=92–95%; keep all content clear of it. Target at least 28 CSS px footer clearance at 1280×720 in dense technical layouts; this is a recommended regression target, not a universal source measurement.
- Use a 12-column conceptual grid and 4/8/12/16/24/32/48 px spacing scale (portable recommendations). Let large diagrams breathe. Align nodes, axes, cards and labels. Keep margins stable across adjacent slides.
- A typical technical panel has a dark solid or subtly graded fill, 1 px border, 6–8 px corner radius, 12–20 px internal padding. Avoid oversized rounded pills for all content.
- Use a single horizontal takeaway strip near the bottom when helpful: #102F41 surface, 2 px cyan/semantic border on left, white bold short conclusion, secondary qualification when essential.
- Minimal navigation below the content: thin progress segments, compact previous/next controls, section label, current/total counter. In PowerPoint, keep optional progress/slide numbers as master objects; no need to replicate web controls.

### Regular frontend / dashboard
Use responsive document flow, not a fixed 16:9 canvas. Recommended desktop: 12-column grid, 24–32 px outer padding, 16–24 px gaps, optional 220–260 px sidebar, 56–64 px top bar. At tablet use 2-column or flexible grid; on phone stack cards, use accessible collapsible navigation and allow wide tables to scroll inside their own region. Touch controls at least 44×44 CSS px where practicable. Never hide essential content simply to fit a desktop composition. Use local scroll for data tables, not the whole application due to clipping.

## 5. Component grammar

| Component | Visual anatomy | Behavior |
|---|---|---|
| Section header | Short cyan monospace kicker, strong white title, muted subtitle | Reveal once; remains stable |
| Hero reveal | Large symbol/title and quiet atmospheric backdrop | Build toward one focal point, then hold |
| Information panel | Navy surface, thin blue-gray border, short heading and one key idea | Highlight only when it becomes relevant |
| Flow node | Rectangular/diagram-specific shape, meaningful icon, short label | Reveals in causal order |
| Connector | Thin stroke, explicit arrowhead, optional bright packet | Motion follows actual direction; reverse flow visibly distinct |
| Comparison | Parallel aligned structures with common scale and category labels | Reveal comparable elements fairly; no visual bias |
| Metric | Large value, unit, readable label, clear denominator/source | Count-up optional only for known real values; never animate unknowns |
| Chart | Muted grid, readable labels, semantic series, clear legend | Draw or reveal values without altering axes or magnitudes |
| Status badge | Compact text + semantic tint/border | Explain state; no fake loading or success |
| Button | Solid/accent or outline, clear label, visible focus | Hover, focus, active, disabled; actual action only |
| Takeaway strip | Short sentence with a narrow accent edge | Appears once the explanation is complete |
| Media / product reveal | Real supplied asset as a large focal point | Reveal frame or mask; no fake product UI |

For diagrams, route connectors through gutters instead of over text. Include space for arrowheads, rotated elements, moving pulses and glow at endpoints; test the actual rendered bounds. Use thin SVG strokes around 1.5–2 px at reference size, thicker if projection requires it. Use icons that express a concept, not decorative generic badges. Use a consistent model or category color only when it aids comprehension.

## 6. Motion system

Animations are a language, not a theme preset. Each movement must have a reason: introduce, connect, classify, compare, transform or reveal. The order should match the speaker's explanation. No constant animation competing with the focal content. Once complete, the scene holds until the presenter advances.

**Timing convention:** the original web deck uses a 1.5× logical motion clock for most presentation motion, with slower teaching scenes. The ranges below are suggested **real elapsed time** for new projects. Apply them directly, or convert once to a chosen logical clock; never double-scale.

| Pattern | Suggested real duration | Meaning / implementation |
|---|---:|---|
| Text/card reveal | 0.3–0.55 s | Fade + 8–14 px upward travel; small stagger 0.12–0.25 s |
| Scene handoff | 0.5–0.8 s | Crossfade, subtle translation/scale; preserve visual anchors |
| Shared-element morph | 0.8–1.0 s | Transform matching object from old role to new role |
| Line construction | 0.35–0.7 s | Draw path along direction of connection |
| Information packet | 0.4–0.8 s | Move along the connector; fade at endpoints |
| Scanning reveal | 0.7–1.3 s | Mask + moving thin scanline within subject bounds; no portrait rotation |
| Diagram build | 2–5 s total | Reveal nodes and routes causally; allow reading time |
| Hero convergence | 4–7 s total | Nodes → links → packets → focal symbol/title; hold final state |
| Hinged object reveal | 1 s closed hold + ~1.5 s opening | True perspective hinge then reveal contents, not a flat collapse |
| Portal/product reveal | 5–7 s total | Proposed reusable pattern: assemble frame, open mask, enlarge genuine supplied asset, hold |
| Focus highlight | 0.25–0.5 s | Dim nonessential areas, illuminate current topic, restore overview |

Reference easings: entrance `cubic-bezier(.2,.7,.3,1)`; transition `cubic-bezier(.6,0,.2,1)`; shared object `cubic-bezier(.65,0,.25,1)`; hinge `cubic-bezier(.42,0,.58,1)`. Avoid spring overshoot and shaking in academic explanations. Use smooth directed movement, not random spin or zoom.

### Timeline examples (adapt to supplied content)
**Opening:** 0–1 s sparse environment; 1–3 s connect nodes; 3–5 s packets converge; 5–7 s hero mark/title/subtitle; then hold. **Process diagram:** title → input → first operation → next operation → result → takeaway. **Request/response:** forward path and processing stages, then reverse path and output; do not show response before processing. **Product reveal:** automatic cinematic entrance; real external interaction only on explicit activation, with a verified fallback when required.

Re-entry/replay restarts local choreography without resetting the shared environment. Use meaningful animation IDs and isolated per-scene styles. In web implementations, cancel inactive timers/animation frames; use opacity/transform where appropriate and avoid unnecessary DOM work. Reduced motion resolves immediately into the complete final semantic state, without moving packets, scan lines or forced transitions.

## 7. Interaction model

For interactive presentations: user controls slide navigation; all internal reveals run automatically after slide entry. Arrow Right/Left or next/previous controls, Space to advance only when not focused on another actionable control, Home/End for first/last, F fullscreen toggle, P projector/cinematic toggle, Escape exits fullscreen. A Start/Skip Intro control may be needed for autoplay/opening; preserve deliberate control. Re-enter a slide to replay. Do not hijack typing, editing or normal app keyboard behavior. Provide keyboard equivalents for controls. Never force navigation to an external site on a timer; use a deliberate action if a live demonstration is explicitly required. A regular frontend should follow the task's navigation patterns, not inherit presentation shortcuts globally.

For applications: real empty/loading/error/success states; distinguish actual progress from indeterminate work. Clearly label disabled actions. Use visible focus, semantic buttons, accessible names, logical tab order, and no hover-only information. Use reduced-motion support, color-independent state indicators and adequate contrast (target WCAG AA: 4.5:1 normal text, 3:1 large text/meaningful controls). No dependency on network resources or external design assets for the design system itself.

## 8. PowerPoint implementation standard

Deliver an actual editable .pptx when requested, using native shapes, text, diagrams, connectors and charts. Configure theme colors, Arial/monospace styles, widescreen slide master, header and footer layouts. Use master/layout variants: opening, section intro, single focal diagram, two-column comparison, multi-stage process, data evidence, product reveal and conclusion. Use a native gradient or solid background and low-contrast vector mesh; if an effect cannot be edited, use a local raster/SVG only for that decorative layer, never flatten the whole slide. Keep actual supplied pictures as editable picture objects.

Use Fade/Wipe/Appear and native motion paths, With Previous/After Previous timings for automatic in-slide choreography. Use Morph only where supported by the target PowerPoint version and matching objects. If automation cannot write actual native animations, clearly disclose that, deliver the editable static deck plus a slide-by-slide animation sequence for manual setup; do not claim working animation. Use static final-state slides or gentle fades for reduced-motion alternatives. Check in Slide Show, not just in the editor. No need for browser effects, CSS, a website, or third-party assets.

## 9. Frontend implementation standard

Suggested stack: React + TypeScript + Vite, CSS custom properties, native CSS animations and SVG. The choice of stack may adapt to the user's requirements. Use the included `tokens.json` and `tokens.css` directly. Separate design tokens, layout, shared components, scene/page components, actual data and motion logic. Optional low-opacity SVG network background must be local, decorative, aria-hidden and pointer-events:none. Keep actual app behavior functional; do not build a superficial imitation with dead controls. Use responsive layouts for apps and an aspect-ratio presentation canvas only for decks. No unnecessary backend, authentication, dependency or external service unless the brief requires one.

Cinematic and projector modes share content and geometry; change color/contrast/background intensity, not semantics. Test normal and reduced motion, actual rendered final frames, replay and fullscreen (if relevant). Avoid overflow from transformed pseudo-elements and SVG paths. Keep long animations off inactive slides. Test visible text pixels/screenshots, not merely DOM presence. Confirm that CSS animation start/finish does not conceal final content.

## 10. Quality gates before delivery

- The whole artifact reads as one identity, while layouts vary according to content.
- Each slide has a clear question or purpose, legible title, focal point and takeaway where useful.
- All text is visible in final state; no overlap, off-canvas shapes, clipped arrows, unexpected scrolling or footer collisions.
- Color roles are consistent; contrast is checked; no meaning relies on color alone.
- No invented data, fake graphs, unsupported product features, or misleading illustrative examples.
- Test deck at 1440×810 and 1280×720, both visual modes where supported; verify real projection separately when available.
- Test app desktop, tablet and phone layouts; verify keyboard, focus, input and error/empty/loading states.
- Verify natural animation sequence, final state, replay and reduced-motion behavior; avoid unnecessary movement.
- PowerPoint: actual editable file, intact theme, working supported transitions/animations or disclosed manual steps, speaker notes if requested.
- Frontend: runnable project, successful build, actual browser verification, responsive controls and no console errors. Report tests performed versus tests not performed.

## 11. Ready-to-use build instruction (standalone)

Use this design specification and the local companion files as the sole visual authority. Apply it to my supplied content and target format. Do not visit any website or repository, search for the original project, request a URL, or copy its content. Reuse the design language, not the source project. First outline the appropriate scenes/screens, then build the editable PowerPoint or functional frontend. Maintain the palette, typographic hierarchy, layout grammar, restrained motion and readability. Use only supplied or newly created original assets. Return the actual requested deliverable with a concise validation report and any platform limitations. Do not fabricate features or data. Do not claim unsupported animations or tests.
