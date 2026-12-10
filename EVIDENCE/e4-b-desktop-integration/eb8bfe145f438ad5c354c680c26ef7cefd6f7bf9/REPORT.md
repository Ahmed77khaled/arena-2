# X-IDS desktop integration QA

The source candidate is `eb8bfe145f438ad5c354c680c26ef7cefd6f7bf9`. It is the exact E4-B commit `d07735f7036152d0dd7c9596465f64044954e8e8` cherry-picked onto canonical `32835e658f0403e8d0324644edefae17fd802f68`. The common base is `0c5f111633475962c7cb7697ea404980357820e7`. Both pinned remote inputs matched before integration. A non-force push created the isolated source ref, and `git ls-remote` returned the exact tested SHA. [Source branch](https://github.com/Ahmed77khaled/arena-2/tree/codex/e4-b-desktop-integration) · [Candidate commit and E4-B diff](https://github.com/Ahmed77khaled/arena-2/commit/eb8bfe145f438ad5c354c680c26ef7cefd6f7bf9) · [Combined diff from common base](https://github.com/Ahmed77khaled/arena-2/compare/0c5f111633475962c7cb7697ea404980357820e7...eb8bfe145f438ad5c354c680c26ef7cefd6f7bf9)

**Desktop result.** Both environments passed all 140 numbered slide cases. Local playback passed 9 of 10 complete profiles. One reduced-motion replay exceeded the existing 35 ms portrait readiness gate by 0.1 ms. CI passed all ten profiles under the same gate. Both environments reproduced the transient blank portrait sample in reduced-motion replay.

## Pass, fail and blocked

| Check | Local Windows | GitHub Actions Ubuntu 24.04 |
| --- | ---: | ---: |
| Clean install and build | Pass | Pass |
| Required static assertions | 81 pass, 0 fail | 81 pass, 0 fail |
| Expanded static assertions, inclusive | 90 pass, 0 fail | 90 pass, 0 fail |
| Historical Puppeteer entry points | 4 blocked | 4 blocked |
| Numbered slide cases | 140 pass, 0 fail | 140 pass, 0 fail |
| Full playback profiles, includes opening replay | 9 pass, 1 fail | 10 pass, 0 fail |
| S03/S05/S06 focused copy and geometry | 30 pass, 0 fail | 30 pass, 0 fail |
| S14 phase, marker and replay | 10 pass, 0 fail | 10 pass, 0 fail |
| Paired S14 baseline geometry | 8 pass, 0 fail | 8 pass, 0 fail |
| Page, console, request or HTTP errors | 0 | 0 |

The runs used Chromium **143.0.7499.4** via isolated Playwright Core **1.57.0**. All contexts used a fine pointer and a 1× device-pixel ratio. The Windows screen sizes and Linux runner viewports were emulated. Physical laptop or projector behavior and room legibility require hardware testing. D-50 defers the inherited 844×390 coarse-pointer footer collisions. No mobile profile ran in this task.

The four blocked scripts were `qa/test04.cjs`, `qa/test05.cjs`, `qa/test06.cjs`, and `qa/test07.cjs`. Three refer to a missing historical Puppeteer path, and `test06.cjs` imports a Puppeteer package absent from the lockfile. Their assertions did not execute. The active suites and Chromium runs executed independently.

## Desktop playback and layout

| Profile | Local | CI | Actual fullscreen viewport | S14 model credit to footer |
| --- | --- | --- | --- | ---: |
| 1920×1080 Projector | Pass | Pass | 1920×1080 | 27.08 px |
| 1920×1080 Cinematic | Pass | Pass | 1920×1080 | 27.08 px |
| 1440×810 Projector | Pass | Pass | 1440×810 | 20.08 px |
| 1440×810 Cinematic | Pass | Pass | 1440×810 | 20.08 px |
| 1366×768 Projector | Pass | Pass | 1366×768 | 18.97 px |
| 1366×768 Cinematic | Pass | Pass | 1366×768 | 18.97 px |
| 1280×720 Projector | Pass | Pass | 1280×720 | 17.75 px |
| 1280×720 Cinematic | Pass | Pass | 1280×720 | 17.75 px |
| 1440×810 Projector reduced motion | Pass | Pass | 1440×810 | 20.08 px |
| 1280×720 Cinematic reduced motion | Replay gate fail | Pass | 1280×720 | 17.75 px |

In each environment the sequential runner reached all 14 slides in each context and captured their final states. F entered and exited fullscreen in all profiles. While inside fullscreen, the measured window, document and visual viewport matched the listed CSS sizes. P switched modes both ways, and navigation used the opening gate, arrows, Home and End. The persistent network, five team members and four presenters, and `14 / 24` with Next disabled were confirmed. Reduced-motion rows settled without animated mid states.

The desktop layout measurements found no text clipping, crossing of the footer, document scroll or overlapping text regions at the checked states. The smallest signed content-region-to-footer gap was **1.969 CSS px**. Local review covered sampled full-size captures and comparisons. The main sequence and focused runners retained all mid and final PNGs for independent visual inspection.

Counters were awaited at their exact expected content. S07 settled at **547,557** on Friday in all 20 local and CI profiles, with waits completing at 2,314–2,369 ms after slide entry with motion and 156–173 ms under reduced motion. S04, S08, S09, S10 and S11 also used exact count waits. The JSON records wait start and settle times per slide.

The S03 scan read “ML ANALYZES FLOW FEATURES.” S05 kept the compact centered takeaway and stated that the 27 classes include BENIGN and 26 attack-related classes. S06 kept nine stages and eight wires. “Saved Model + Encoder” fit the revised pipeline. Forward S05→S06 showed five traveling handoff dots in all eight animated profiles per environment and zero under reduced motion. Minimum local copy-to-footer clearances were 22.84 px for S03, 58.51 px for S05 and 57.17 px for S06.

## S14 phase, marker and centering

| Viewport | Baseline drawing offset | Candidate drawing offset | Rightward shift |
| --- | ---: | ---: | ---: |
| 1920×1080 | −88.70 px | −59.90 px | 28.80 px |
| 1440×810 | −66.42 px | −44.83 px | 21.59 px |
| 1366×768 | −63.08 px | −42.61 px | 20.47 px |
| 1280×720 | −59.13 px | −39.94 px | 19.19 px |

The table gives local CSS pixel offsets of the settled SVG drawing center from the slide frame midpoint. Both modes matched at a given size. The approved change moves the entire drawing, including the rail, by 1.5% of frame width. The classification remains within 0.016 px of center and the vertical clearances match the pinned canonical baseline. The second-tree contribution path passes behind “Score” in both builds. It remained readable in the reviewed mid and final captures.

Every animated profile changed the heading to PREDICTION on the same sampled frame as the existing inference cue. The three contribution paths illuminated and advanced with the marker through the fictional raw scores `−1.0 → −0.2 → +0.4 → +1.0`, ending at `DETECTED / PORTSCAN`. The disclaimer and comparison sections fit. Natural playback and re-entry were checked separately from supplemental interpolation samples. Both reduced-motion profiles restored the static prediction/classification state on entry and replay.

## Supervision entry and replay

Both built portrait hashes matched their approved WebPs. The supervision source and its test are byte-for-byte the canonical five-second versions. Portrait files and crop styles are identical to the common base. The browser runner captured release, early team portraits, five-unit handoff, decode readiness and image resource response data.

| Context | First readable after supervision mount | Readable hold | Animated release |
| --- | ---: | ---: | ---: |
| Windows, 16 normal entry/replay observations | 2,468.2–2,535.7 ms | 5,122.8–5,157.7 ms | 9,102.1–9,118.4 ms |
| CI, 16 normal entry/replay observations | 2,482.6–2,661.3 ms | 5,105.4–5,161.7 ms | 9,102.5–9,106.7 ms |
| Windows, 4 reduced entry/replay observations | 7.2–35.1 ms | 4,967.8–5,006.2 ms | Static |
| CI, 4 reduced entry/replay observations | 5.9–28.8 ms | 4,973.9–4,999.2 ms | Static |

The authored timings are 2.5 s entry, 5 s readable hold and 1.6 s handoff. Observed intervals use sampled visible thresholds and the browser frame clock. Normal observations had no blank portrait sample or early team portraits. In both environments, each reduced replay had one visible missing-image sample, and reduced entry had none. The local 1440×810 replay recovered at 24.6 ms. The local 1280×720 replay had one missing sample at 13.7 ms, both image responses by 7.2 ms, and both portraits first measured readable at 35.1 ms. Both CI reduced replays were readable at 28.8 ms. The gate allows one replay-mount sample only if the portraits are both readable within 35 ms. The original failure remains in the report.

An independent local repeat of both reduced profiles kept the original results intact. Projector replay reached readability at 35.3 ms and failed the 35 ms gate, while Cinematic replay reached readability at 31.3 ms and passed. Each again had one missing-image sample and both repeat entries had zero. The repeat captured a further 28/28 numbered slide cases and passed one of two full profiles. This timing variation reproduced the threshold miss in both local desktop reduced modes across the two runs.

The earliest diagnostic time brackets reflect screenshot acquisition. A separate visible capture waits for both image decodes and two frames, and verifies readability immediately before and after capture. A 1440×810 smoke diagnostic directly shows both image areas blank with the names and roles visible, followed by a decoded portrait pair. This is a brief painted replay gap, with no evidence of a persistent blank or broken asset.

The WebPs verified in both builds were:

- `lamiaa-menshawy.webp` (1064×1600), SHA-256 `e9319af6ae0128f6e794ad9a4aa38df0eb434f43402291952394748e0418d374`
- `aml-yasser.webp` (1194×1585), SHA-256 `a5c4eedd07d4d7d13ca131a1a96b7aa10fa4871ccd4bbd01470ae5447f33f0e3`

## Candidate file scopes

| Files | Provenance |
| --- | --- |
| `src/slides/03-introduction/IntroSlide.tsx`, `src/slides/05-objectives/ObjectivesSlide.tsx`, `src/slides/06-architecture/ArchitectureSlide.tsx` | E4-B |
| `src/slides/14-xgboost/XGBoostSlide.tsx`, `src/slides/14-xgboost/styles.css` | E4-B |
| `qa/test09.cjs`, `qa/testModelLayout.cjs` | E4-B |
| `src/slides/01-opening/supervisionTiming.ts`, `qa/test-supervision.cjs` | Canonical five-second supervision |

The branch has nine changed files against the common base, with 60 insertions and 25 deletions. Git verified that the seven E4-B paths match the original E4-B tree and both supervision paths match the canonical tree. No production or preview deployment was run. The separate evidence pre-release serves downloadable QA files.

## Reproduction and handoff

`npm ci`, `npm run build` and `node --test qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs` run the required static checks. Adding `qa/test-display-mode.cjs`, `qa/test-motion-timing.cjs`, and `qa/test-team-display.cjs` runs the inclusive expanded suite.

The QA workflow checks out the exact candidate with read-only permission. The first workflow run was cancelled after the QA probe was corrected to expect the approved 1.5%-shifted rail position. The final run uses the same app SHA and the corrected QA probe. [Reproducible workflow and runners](https://github.com/Ahmed77khaled/arena-2/tree/30d8b6009be58e776cbea9f6ebdb7a64f63e0b22) · [Completed Actions run](https://github.com/Ahmed77khaled/arena-2/actions/runs/48527332598) · [Authenticated Actions artifact](https://github.com/Ahmed77khaled/arena-2/actions/runs/48527332598/artifacts/16396477688)

See the manifest for the archive checksums and exact evidence refs. The CI archive contains 392 files, including every numbered final, mid states for S03/S05/S06/S14, full-size supervision and centering PNGs, and per-profile JSON and logs. The separate Windows archive preserves the failed reduced-motion gate and its diagnostics.

The S15–24 storyboard is a proposal tied to pinned source and saved ML outputs. No new slides, training, public deployment claims or presenter assignments were made. [Evidence manifest](manifest.json) · [Proposed S15–24 storyboard](PROPOSED-S15-S24.md)
