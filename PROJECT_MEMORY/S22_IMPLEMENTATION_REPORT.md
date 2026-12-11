# S22 Limitations — isolated implementation and verification

2026-12-11 — Approved B+C implementation at exact source `8b992360149475192e0236903d49b7546b7bba4b` on `codex/s22-limitations-review`, direct parent `977a702dea222f2b221b103e75ff5e26de3fb15e`.

## Composition and scope

The shared 16:9 identity and dimmed network frame hold one centered X-IDS shield and a dashed conceptual evidence boundary. The side illustrations compare two network topologies and common versus rare examples. A paired complete/incomplete feature illustration sits beneath the shield. The final line reads “A prediction is not a guarantee.” The draft label and rebuilt-evidence qualifier stay legible.

The lesson progresses through shield, boundary, networks, rare examples, input and takeaway. It uses the shared 1.5× clock with logical delays spaced 1.5 seconds apart. Native opacity reveals preserve prior beats, and the final scene holds. Reduced motion settles the complete scene with the shared SVG background frozen. R replays, P changes the display mode and F toggles fullscreen. Replay keeps the shared background mounted.

Six added paths constitute the entire source diff:

- `qa/test22.cjs`
- `s22-review.html`
- `src/s22-review.tsx`
- `src/slides/22-limitations/LimitationsSlide.tsx`
- `src/slides/22-limitations/styles.css`
- `vite.s22.config.ts`

The original deck registry, existing slides and model manifest are unchanged. The Windows verification found all nine existing production assets byte-identical with the accepted S19 build using the same site base. No placeholder slides were added. The standalone review reports 22 / 24 with review-specific controls. The live S19 deployment remains pinned to hosting commit 2668d1f41338cff8985dbb532cc90f00182d2e2d. Production main, canonical source, frozen Arena, both hosting main refs and accepted S19 source matched the initial readback.

## Build and tests

The exact pinned [Ubuntu 24.04 Actions run](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48661929076) passed the review, existing deck regression and evidence jobs at QA SHA `d5450a35c0f20a94741882aae8fcbc8689cb7db5`. TypeScript checks, the existing Vite build, the separate S22 Vite build, required 104/104, expanded 113/113 and new S22 3/3 passed. Archived TAP logs show zero failures and zero skips. S15–17, S18 and S19 each passed their original Chromium suite 4/4, with zero browser errors.

```sh
npm ci
npm run build
npm run build -- --base /arena-2-draft-preview/
npm exec -- vite build --config vite.s22.config.ts
node --test qa/test22.cjs
node --test qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs qa/test15.cjs qa/test16.cjs qa/test17.cjs qa/test18.cjs qa/test19.cjs
node --test qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs qa/test15.cjs qa/test16.cjs qa/test17.cjs qa/test18.cjs qa/test19.cjs qa/test-display-mode.cjs qa/test-motion-timing.cjs qa/test-team-display.cjs
```

[Reproducible Chromium workflow](https://github.com/Ahmed77khaled/arena-2-draft-preview/blob/d5450a35c0f20a94741882aae8fcbc8689cb7db5/.github/workflows/draft-review.yml)

## Chromium results

Chromium 143.0.7499.4 verified exact visible copy, 22 / 24, positive caption and footer clearance, geometry, sampled rendered pixels, chronology, stable hold, replay, P/F, persistent background and zero errors. The evidence contains 34 native PNGs, two normal-motion WebM recordings and entry/replay frame traces for all four profiles. Full-size local natural and reduced-motion frames were visually reviewed. The archived Linux final images were also inspected.

| Profile | Footer clearance (CSS px) | Boundary to input (CSS px) | Captions (CSS px) | Takeaway entry / replay at 90% opacity (ms) |
|---|---:|---:|---:|---:|
| projector-normal | 29.37500 | 36.56 | 19.73 | 5502.0 / 5460.4 |
| cinematic-normal | 26.01562 | 33.39 | 17.54 | 5506.8 / 5477.8 |
| projector-reduced | 29.37500 | 36.56 | 19.73 | 0.1 / 0.1 |
| cinematic-reduced | 26.01562 | 33.39 | 17.54 | 0.1 / 0.0 |

The time origin is the first requestAnimationFrame sample of each mounted sequence. In reduced motion every stage was at opacity 1 on that first sample and was present in the first captured PNG. These are runtime observations on headless Chromium.

| Normal entry | Shield | Boundary | Networks | Rare examples | Input | Takeaway |
|---|---:|---:|---:|---:|---:|---:|
| projector-normal | 486.6 ms | 1503.5 ms | 2498.6 ms | 3487.2 ms | 4516.5 ms | 5502.0 ms |
| cinematic-normal | 496.5 ms | 1497.6 ms | 2498.8 ms | 3504.8 ms | 4498.4 ms | 5506.8 ms |

A local geometry iteration found a 3–4 CSS px heading scroll excess from the shared tight line height. The S22-only title rule raised line-height to 1.15 and adjusted the top margin. Strict layout and painted-region gates passed on the final exact source. The legacy Windows S15–17 suite reproduced the existing S17 pending-row overflow across its four profiles. The independent Ubuntu suite passed 4/4. No earlier slide was changed.

## Evidence and review

All three downloaded Actions ZIPs matched the published SHA-256 digests, byte sizes, ZIP CRC checks and exact source markers. The evidence-only GitHub prerelease contains byte-identical copies. The standalone build ZIP was downloaded through its public URL and checked against the recorded SHA-256. A Chromium smoke run served the extracted bundle on localhost and confirmed the exact source marker, 22 / 24, full reduced-motion text, zero errors and no external requests.

| Artifact ID | Archive | Bytes | SHA-256 | Actions expiry (UTC) |
|---:|---|---:|---|---|
| 16463531523 | [s22-existing-deck-regression](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/download/evidence-s22-limitations-8b9923601494-48661929076-1/s22-existing-deck-regression.zip) | 22841351 | `74b1ede32a6701605c2faf401dafa880f7a5b2214a1e6cdd96da2ccee6e7a99e` | 2027-01-09T22:29:00Z |
| 16464375685 | [s22-local-review-build](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/download/evidence-s22-limitations-8b9923601494-48661929076-1/s22-local-review-build.zip) | 73768 | `b01af63a919792217f947a682a75cb2643c55a18ee5a3656dc57e2caeaafbf45` | 2027-01-09T22:25:10Z |
| 16464595334 | [s22-review-evidence](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/download/evidence-s22-limitations-8b9923601494-48661929076-1/s22-review-evidence.zip) | 16606275 | `f19037df6b4437e413de859869d3fd197a4c05d3c9e6275871faa83c9a295794` | 2027-01-09T22:25:09Z |

[Download the standalone review ZIP](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/download/evidence-s22-limitations-8b9923601494-48661929076-1/s22-local-review-build.zip) and extract it. Start `python -m http.server 8080 --bind 127.0.0.1` from the extracted directory, or use `py -m http.server 8080 --bind 127.0.0.1` on Windows. Open `http://127.0.0.1:8080/s22-review.html?mode=projector`.

[Evidence release](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/tag/evidence-s22-limitations-8b9923601494-48661929076-1) · [Source diff](https://github.com/Ahmed77khaled/arena-2/compare/977a702dea222f2b221b103e75ff5e26de3fb15e...8b992360149475192e0236903d49b7546b7bba4b) · [CI run](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48661929076)

The Notion tracker was synced. Physical projector, mobile and other browser engines are outside the verified matrix. Rebuilt model evidence, coordinator visual review and eventual deck integration remain pending. No merge, deployment, live update or S23 work was performed for this task.


## Post-integration and live verification (2026-12-11)

2026-12-11 — S22 integration and Draft Preview live verification COMPLETE. Workflow [48749221794](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48749221794) conclusion SUCCESS; build-and-qa, draft-only deployment, live verification, and evidence archive all succeeded. Exact pinned application source: f3c4cd29aa755d87df867d26ea0a3a8eab17db95. Exact hosting commit: fb0233a61bb0fb1cb78057a041283e80bd299240. Live URL https://ahmed77khaled.github.io/arena-2-draft-preview/ reports source marker, expected 22/24 numbering, built slides [1–19,22], assets and navigation as expected. Static suites: 104/104 required, 113/113 expanded, 4/4 S22 integration. Chromium: all 4/4 profiles passed (1440x810 projector normal/reduced, 1280x720 cinematic normal/reduced); related S18 regression 4/4, S19 playback 4/4, traffic visualization 4/4. No browser errors. S22 takeaway timing ~5.48–5.51s, replay ~5.45–5.47s; footer clearance 29.375px projector / 26.015625px cinematic. Evidence archived in prerelease [evidence-s22-integrated-f3c4cd29aa75-48749221794-1](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/tag/evidence-s22-integrated-f3c4cd29aa75-48749221794-1): draft evidence artifact 16501359986, live verification artifact 16503760281, Pages artifact 16503215481. Draft-preview main is fb0233a61bb0fb1cb78057a041283e80bd299240. Canonical arena-2 main remains e3efc1913f73d83e19ec174ec329634b2df2e7b9; frozen Arena arena-2-preview main remains 350f174d37a19a30cbcdcfff6fece2c92a5f2545. Neither was changed. S22 integration/technical QA and Draft Preview publication are closed. Important remaining content caveats: rebuilt model/scientific evidence is still pending and the physical projector/mobile/other-browser matrix has not been independently reviewed. Deck count remains 20 implemented out of 24: S01–S19 plus S22; S20/S21 remain intentionally omitted pending dashboard work. Next authorized work is S23 research-first brief under D-56 only (no implementation before user approves a scenario); do not alter previously approved slides or production Main.
