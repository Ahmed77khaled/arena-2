# S19 rail repair — Windows Chromium measurements

Baseline `bee7dcf1f0b2663b16677e383ccdbc14dcb9031e` reproduced four failing S19 profiles with the exact existing runner. Candidate `977a702dea222f2b221b103e75ff5e26de3fb15e` passed all four. The companion diagnostic used Playwright Core 1.57.0 and Chromium 143.0.7499.4. The screenshots show natural playback, settled output, replay and fullscreen. Each rail JSON file records computed styles, label/line/pulse rectangles at sampled requestAnimationFrame callbacks, and Chromium DevTools Protocol border quads for the real arrowhead pseudo-elements.

## Cause and repair

The rail grid's last row was the 2 px line. Its absolutely positioned arrowhead and pulse were centered on the line, and both extended past the row vertically. The earlier horizontal endpoint spacing contained both endpoints on the x axis. The transparent pulse still contributed to scrollable overflow. Disabling only the arrowhead left 3 px of overflow on every rail. Disabling both cleared it.

The one-file diff adds symmetric block padding to `.api-rail`. The original viewport, grid alignment, stages, copy and pulse timing are preserved. All four rail label, line and arrow boxes retained their exact measured positions in every local profile. The bright-pixel masks in the painted final rail regions also matched exactly.

| Profile | Rail client / scroll before | Rail client / scroll after | Footer clearance (CSS px) |
|---|---|---|---:|
| 1440×810 Projector, normal | 161×24 / 161×29 | 161×35 / 161×35 | 32.21875 |
| 1280×720 Cinematic, normal | 143×21 / 143×26 | 143×31 / 143×31 | 28.53125 |
| 1440×810 Projector, reduced | 161×24 / 161×29 | 161×35 / 161×35 | 32.21875 |
| 1280×720 Cinematic, reduced | 143×21 / 143×26 | 143×31 / 143×31 | 28.53125 |

Choreography passed the existing checks for ordered stage reveal, forward and reverse pulse direction, reduced-motion final state, replay, fullscreen and nine final text pixel regions. Final screenshots retain the schematic and implementation-evidence pending notices. Browser errors were zero. The local Windows S15–17 runner flagged the same four S17 pending ranking rows in all four profiles on both baseline and candidate. S18 passed 4/4 locally. The Windows S17 finding remains outside the S19 repair scope.

## Commands

```sh
npm ci
npm run build -- --base /arena-2-draft-preview/
node --test --test-reporter=tap qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs qa/test15.cjs qa/test16.cjs qa/test17.cjs qa/test18.cjs qa/test19.cjs
node --test --test-reporter=tap qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs qa/test15.cjs qa/test16.cjs qa/test17.cjs qa/test18.cjs qa/test19.cjs qa/test-display-mode.cjs qa/test-motion-timing.cjs qa/test-team-display.cjs
```

The build passed, required tests were 104/104 and expanded tests were 113/113. The exact preview staging, runtime commands, source markers and independent baseline replay are recorded in the [QA workflow](https://github.com/Ahmed77khaled/arena-2-draft-preview/blob/91b638cc55476cd2ae9fae9558a647b2c06dc057/.github/workflows/draft-review.yml). Local JSON reports and screenshots are organised by baseline or candidate and runner. The test matrix covers four desktop Chromium profiles. Physical projector, mobile and other browser engines were outside this run.

[Independent CI run 48641898737](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48641898737)

## Independent Ubuntu 24.04 Chromium QA

Run 48641898737 completed successfully at QA SHA `91b638cc55476cd2ae9fae9558a647b2c06dc057`. The baseline, candidate and before/after comparison jobs passed. The baseline job reproduced the four expected failures with the original runner. Candidate build, required 104/104 and expanded 113/113 were verified from archived TAP output. S15–17, S18 and S19 each passed 4/4 with zero browser errors.

| Profile | S19 result | Footer clearance (CSS px) | Takeaway first threshold (ms) | Replay threshold (ms) | Compared rail pixel overlap |
|---|---|---:|---:|---:|---:|
| projector-normal | Pass | 32.21875 | 5301.2 | 5237.3 | 100.0% |
| cinematic-normal | Pass | 28.53125 | 5277.3 | 5246.0 | 100.0% |
| projector-reduced | Pass | 32.21875 | 0.9 | 0.8 | 100.0% |
| cinematic-reduced | Pass | 28.53125 | 0.9 | 7.2 | 100.0% |

The comparison measured every rail. Vertical excess fell from 5 CSS px to 0 across all four profiles. Horizontal excess stayed 0. The arrowhead border quad extends 4.756–5.298 px below the previous rail and fits with 0.212–0.234 px clearance after the repair. Measured rail label, line and arrow boxes matched before and after. The supplied PNGs cover natural pulse playback, final state, replay and fullscreen.

## Archives

| Actions artifact | Bytes | SHA256 | Expires UTC |
|---|---:|---|---|
| [16453853105 s19-rail-baseline-evidence](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48641898737/artifacts/16453853105) | 5937084 | `87a4c864f913b7efbf6af2ca55663d24ec87ddd5b5a9cd4c4810095595ab6085` | 2027-01-09T20:39:00Z |
| [16453273938 s19-rail-repair-evidence](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48641898737/artifacts/16453273938) | 26734118 | `2b65bed7c00ad1db34aae5c477977d9f1097fe6f08c27a6158a6f1ec06b4f453` | 2027-01-09T20:41:55Z |
| [16455125068 s19-rail-comparison](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48641898737/artifacts/16455125068) | 740 | `192e802fa56edbf05aae76332f52a224a36a478049cfc2bf4d1bd44b7cb3be85` | 2027-01-09T20:42:24Z |

All three Actions archives were downloaded and checked against the API digests, byte sizes and ZIP CRCs. The durable release stores byte-identical copies. The Windows archive includes the reproducible S17 baseline and candidate finding.

[Durable evidence downloads](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/tag/evidence-s19-rail-977a702dea22-48641898737) · [Source diff](https://github.com/Ahmed77khaled/arena-2/compare/bee7dcf1f0b2663b16677e383ccdbc14dcb9031e...977a702dea222f2b221b103e75ff5e26de3fb15e) · [CI run](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48641898737)

The repaired candidate is ready for coordinator evidence review. Earlier slides, production main, canonical, frozen Arena, and both hosting main refs were verified at their original SHAs. The Notion development tracker was updated. Deployment, merge and S20 remain outside this task. Scientific implementation and rebuilt results remain pending.
