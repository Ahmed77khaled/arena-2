# X-IDS E4-B and S14 browser QA

The tested commit is `d07735f7036152d0dd7c9596465f64044954e8e8`, based on `0c5f111633475962c7cb7697ea404980357820e7`. A non-force push created `codex/e4-b-centering-qa` and an independent `git ls-remote` returned the same SHA. The post-commit build matched all 10 SHA-256 file hashes from the browser-tested build. The local checkout was clean. [Isolated branch](https://github.com/Ahmed77khaled/arena-2/tree/codex/e4-b-centering-qa) · [Scoped diff](https://github.com/Ahmed77khaled/arena-2/commit/d07735f7036152d0dd7c9596465f64044954e8e8)

## Changes

| File | Change |
| --- | --- |
| `src/slides/03-introduction/IntroSlide.tsx` | Uses “ML ANALYZES FLOW FEATURES” in the scan. |
| `src/slides/05-objectives/ObjectivesSlide.tsx` | Uses “Prepare,” identifies BENIGN and 26 attack-related classes out of 27, and describes the flow-record-to-class takeaway. |
| `src/slides/06-architecture/ArchitectureSlide.tsx` | Uses “SYSTEM PIPELINE,” CSV-based prediction, “Saved Model + Encoder,” and “MODEL INTEGRATION & PREDICTION.” The nine stages and S05/S06 handoff remain in place. |
| `src/slides/14-xgboost/XGBoostSlide.tsx` | Switches the heading at the existing inference cue and names the integrated model in visible and accessible copy. The reduced-motion heading is “PREDICTION.” |
| `src/slides/14-xgboost/styles.css` | Moves the whole drawing right by 1.5% of the slide frame and switches the title at the shared cue. |
| `qa/test09.cjs` | Updates the expected copy and adds checks for pipeline and XGBoost phase/geometry behavior. |
| `qa/testModelLayout.cjs` | Updates the expected S05 takeaway while retaining its layout check. |

Seven files changed, with 54 insertions and 19 deletions. The branch retains the six-second supervision hold from the common baseline. All supervision, portrait, scene, shared timing, dependency and slide registry files are outside this diff. The branch push was the sole remote write.

## Passed

### Build and regression

| Check | Common baseline | E4-B |
| --- | --- | --- |
| `npm ci` | Passed, 22 packages audited, 0 vulnerabilities | Same installation and lockfile |
| `npm run build` | Passed | Passed, including after commit |
| Required Node suite | 79/79 | 81/81, including after commit |
| Expanded compatible Node suite | See per-file logs | 90/90 |
| Individual `qa/test*.cjs` runs | 10 passed, 4 blocked | 10 passed, 4 blocked |
| `git diff --check` | — | Passed |

The required suite was `node --test qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs`. The expanded suite also included `qa/test-display-mode.cjs`, `qa/test-motion-timing.cjs` and `qa/test-team-display.cjs`. The archived logs contain individual counts and exit outcomes. Node was v24.18.0 and npm was 11.14.1.

### Chromium coverage

Playwright Core 1.57.0 drove installed Chromium 143.0.7499.4 in Windows. The table reports final slide captures and functional checks from the sequential touch-enabled deck run. The focused run uses fine-pointer contexts for like-for-like centering and S14 clearance evidence. Clearance is the footer top minus the bottom of the S14 model-role box, in CSS pixels.

| Profile | Final cases and functional checks | S14 fine-pointer clearance | S14 deck clearance |
| --- | ---: | ---: | ---: |
| Desktop Projector 1440×810 | 14/14 | +20.078 | +20.078 |
| Desktop Cinematic 1280×720 | 14/14 | +17.750 | +17.750 |
| Mobile Projector 844×390, touch | 14/14 | +4.172 | −12.828 |
| Mobile Cinematic 844×390, touch | 14/14 | +4.172 | −12.828 |
| Desktop Projector reduced motion 1440×810 | 14/14 | +20.078 | +20.078 |
| Mobile Cinematic reduced motion 844×390, touch | 14/14 | +4.172 | −12.828 |

- All 84 deck cases reached their required state. Forward/back, Home/End, fullscreen entry/exit, and the persistent network passed in all six contexts. The final navigation showed `14 / 24` with Next disabled. The observers recorded zero page, console, request or HTTP errors and no document scroll. The visual footer exceptions are listed below.
- The team remained five members with four presenters. Opening and re-entry showed both supervision portraits, names and roles before the team handoff. Measured readable holds across entry and replay were 6,133.0–6,149.8 ms with motion and 5,983.4–6,016.3 ms in reduced motion. The authored hold remains 6,000 ms.
- S08 cleaning totals, S09 feature groups, S11 split and model lanes, and S13 votes and scientific explanation were checked. The six S07 headline captures in the ZIP come from a follow-up that waited for the exact emitted Friday count, 547,557. The first pass captured four Friday counters before settling. The follow-up also checked S04 and S10. The original run and follow-up JSON are preserved.
- The 18 focused S03/S05/S06 cases passed. The S03 scan text played in all four animated profiles. S05 stayed centered. The S06 asset label wrapped on mobile with about 4.56 px minimum inset, and the slide retained all nine stages. Forward S05→S06 triggered the morph in the four animated profiles and used the reduced-motion state in two.
- The deck archive contains 84 final, 16 animated mid-state and 12 supervision screenshots. The two reduced-motion contexts go to final state and supply no mid-animation capture. Separate S14 evidence includes training, prediction and classification in all four animated contexts and a final frame in both reduced contexts.

### S14 synchronization and optical centering

| Viewport and mode | Visible drawing center before | Visible drawing center after | SVG translation | Final rail center offset |
| --- | ---: | ---: | ---: | ---: |
| 1440×810 Projector | −66.420 px | −44.826 px | +21.594 px | +21.594 px |
| 1280×720 Cinematic | −59.132 px | −39.945 px | +19.188 px | +19.188 px |
| 844×390 Projector | −32.045 px | −21.639 px | +10.406 px | +10.391 px |
| 844×390 Cinematic | −32.045 px | −21.639 px | +10.406 px | +10.391 px |

Offsets use the usable slide frame midpoint. Bounds were measured from visible final-state SVG primitives with half-stroke extents, excluding glow blur, ambient network and HTML comparison cards. Before and after were captured at full size. The left-side labels make the drawing left-heavy even with the original rail essentially at center. The 1.5% correction moves the whole drawing toward center and deliberately leaves some optical offset to keep the rail close to the centered result. The comparison cards, SVG size, score coordinates and vertical geometry were unaffected. The result stayed within 0.016 px of center.

- Four normal-motion runs played naturally. The heading and inference label both used 6,550 ms authored delay and became visible on the same sampled frame in each profile, 4,353.3–4,380.6 ms after the runtime animation reference. There were zero sampled conflicting frames.
- For each of the three contributions, tree illumination, path drawing and rail movement were observed together. Each leg exposed 15–20 distinct intermediate marker positions while progressing forward. Transition and final endpoints matched within 0.00013 CSS px. After natural playback and capture, a supplemental interpolation check sampled the marker between endpoints.
- S13 retained its fictional five-tree vote. S14 retained three illustrated trees that contribute to the fictional raw score `−1.0 → −0.2 → +0.4 → +1.0`. The disclaimer, `DETECTED / PORTSCAN`, Advantages and Limitations stayed visible. The saved model configuration describes 200 boosting rounds, 27 classes, `max_depth=8` and `multi:softprob`. [ML source evidence](https://github.com/Ahmed77khaled/arena-2/blob/e1f12a8e7649bd00e2f307cffd7ad871c4c8446f/PROJECT_MEMORY/ML_SOURCE_EVIDENCE.md)
- Four animated re-entries restarted and reached classification. Both reduced-motion contexts restored the static prediction/classification state on re-entry.

## Failed or blocked

**Inherited touch-footer collisions.** At 844×390 the coarse-pointer navigation controls move the footer rule from y=332.922 to y=315.922, a 17 CSS px change. The exact baseline reproduces this in the mobile reduced-motion context. In all three touch-enabled E4-B profiles the shared rule crosses the S03 “Why Automate” and S05 takeaway panel borders. Lower text or callouts on S04, S07, S08, S09, S10, S11, S12, S13 and S14 also cross or fall below the rule. S14’s readable model credit extends 12.828 px below the rule in both baseline and corrected touch captures. S01, S02 and S06 are clear of this collision. The archive includes the baseline snapshots and both sets of measurements. No shared layout fix was made because the sprint limits unrelated issues to reporting.

**Legacy Puppeteer runners.** `qa/test04.cjs`, `qa/test05.cjs`, `qa/test06.cjs` and `qa/test07.cjs` stopped at module resolution in both baseline and final. Three reference the missing historical `/tmp/pwtest/node_modules/puppeteer-core` location and one uses a missing bare Puppeteer dependency. Their exact historical assertions remain unverified. The active Playwright coverage and Node suites were executed independently.

## Not run or established

- Physical phones and projector hardware, other browser engines, and a continuous visual inspection of every animation frame were outside the run. Layout evidence is sampled Chromium geometry plus visual review of the final states.
- The exact-baseline coarse-pointer comparison ran in the reduced-motion mobile profile. The other two coarse-pointer final profiles reproduced the same footer and S14 role geometry on E4-B.
- The six-second check applies to this branch. The separate five-second supervision change was outside this run.
- The original ML project was inspected read-only. Evidence for later slides comes from saved notebook outputs and source. Public deployment, a 1,100-flow demo and the team’s model-selection rationale remain unverified. The archive includes the proposed S15–24 storyboard and its pinned citations.

## Reproduction and evidence

The ZIP contains the four runners, the original final run and counter follow-up JSON, the merged 84-case index, full-resolution PNGs, before/after geometry, baseline and final test logs, a Git-format patch, the storyboard and the verified remote ref. QA tooling was installed in an isolated directory with `npm install --ignore-scripts --no-save playwright-core@1.57.0`.

Serve the committed build locally with `npm run preview -- --host 127.0.0.1 --port 8780 --strictPort`. Set `E4B_CHROMIUM` to an installed compatible Chromium executable. Run the files from the isolated tools directory with Playwright Core available.

```text
node full-deck.mjs http://127.0.0.1:8780 deck-final
node verify-copy.mjs copy-final
node s14-temporal.mjs s14-temporal
node measure-xgb.mjs centering-after
```

Run `full-deck.mjs` with `E4B_COUNTERS_ONLY=1` for the S04/S07/S10 follow-up. To recreate the baseline evidence, build the pinned baseline and serve it on port 8780 for `measure-xgb.mjs centering-before`, or use a free port and pass that URL to `full-deck.mjs` with `E4B_PROFILE=mobile-reduced`. Logs and indexes retain their original local URLs.
