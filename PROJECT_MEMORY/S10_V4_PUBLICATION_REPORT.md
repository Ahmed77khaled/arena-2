# D-61 — S10 V4 test support published and verified

2026-12-11, Africa/Cairo.

D-61 is live on the [permanent presentation](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/). S10 shows the V4 held-out actual-label distribution over 419,996 test flows. Exact source `9ac5f5eddf1dad73c2492f3e1e6cd84947a0b48c`, hosting `c4f8944f0a57a2b9c065bda9725d0e5f3c7137d1`, Pages deployment 8483942715. Build, 118/118 required, 130/130 expanded and all 21 Chromium suite profiles passed. All 130 live file hashes match. The 117 files of the nine archive routes are byte-identical. The clean-stage presentation has no review overlay in normal or fullscreen mode. [Report](S10_V4_PUBLICATION_REPORT.md) · [CI](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504).

## Scope and source evidence

- Source `9ac5f5eddf1dad73c2492f3e1e6cd84947a0b48c` on `codex/s10-v4-test-support` with parent `f1990ae7d0e12f7fa405bc08b351804235122a6d`. The only application change is src/slides/10-imbalance/ImbalanceSlide.tsx. [Source diff](https://github.com/Ahmed77khaled/arena-2/compare/f1990ae7d0e12f7fa405bc08b351804235122a6d...9ac5f5eddf1dad73c2492f3e1e6cd84947a0b48c).
- Recomputed 27 actual-label row totals from the pinned SentinalAI V4 matrix. The total is 419,996 and BENIGN is 316,514 / 419,996 = 75.36119%, displayed as 75.4%. Portscan is 31,813, Infiltration - Portscan is 14,354 and DoS GoldenEye is 1,514. The other six counts, 10/27 under 20 test samples and ×10 axis steps were preserved. [Scientific audit](S10_CLASS_IMBALANCE_AUDIT.md) · [Pinned matrix](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv).
- Real Chromium detected a caption/title intersection on 844×390 in the longer caption trial. The shortened “V4 HELD-OUT · 419,996” caption cleared the title in every profile without CSS changes. Only visible chart elements are included in the clearance measurement.
- Initial regressions were 117/118 because testModelLayout.cjs asserted the former BENIGN value. Its directly affected expectation and the historical qa/test06.cjs S10 counts were updated. The new qa/s10-v4-browser.cjs checks both final and replay output, actual logarithmic bar lengths, exact counts and label clarity. The historical Puppeteer qa/test06.cjs is outside the established required and expanded suites and was not executed.

## Test and browser evidence

Windows and Ubuntu 24.04 both passed npm ci, npm run build, 118/118 required and 130/130 expanded with no failures or skips. CI ran S10 6/6, S04–06 6/6, shield S22–24/closing 6/6, and supervisor/S03 3/3. Both full-browser staged and live smoke confirmed source markers, S10 and controlled navigation, S04–06 morph, the same shield and network, 27 segments, closing and return, and absent overlay on the stage and in fullscreen. Zero page/console errors and failed requests were recorded.

| Viewport | Mode | Motion | Footer gap final / replay (CSS px) | Tightest bar-to-count gap (CSS px) |
|---|---|---|---:|---:|
| 1440×810 | projector | no-preference | 13.367 / 13.298 | 90.595 |
| 1280×720 | cinematic | no-preference | 11.673 / 11.673 | 80.531 |
| 844×390 | projector | no-preference | 1.751 / 1.750 | 4.809 |
| 844×390 | cinematic | no-preference | 1.751 / 1.751 | 4.809 |
| 1440×810 | projector | reduce | 13.562 / 13.562 | 90.595 |
| 844×390 | cinematic | reduce | 2.016 / 2.016 | 4.809 |

The smallest measured footer gap was 1.750 CSS px. Native mobile final/replay and live frames were inspected. The live S24 Projector ring was 274.891 CSS px wide and the closing shield displacement was 0.000 CSS px.

## Hosting, preservation and recovery

Hosting `c4f8944f0a57a2b9c065bda9725d0e5f3c7137d1` is a fast-forward of the verified clean-stage parent `ba1b8f8998eaa6a74a0dec37b71b58656adffafc`. The immutable prior deployment is run 48866275483 with 130-file manifest 16565890362. Prior Pages ZIP 16565930243 is 10,818,215 bytes and CRC clean, with SHA-256 `3b615bf21cc40df57f9f918cfeaca9dee98203f56bffae88707b2b4989c46d80`, expiring 2026-12-12T20:14:04Z. The new rollback artifact contains that exact ZIP. The complete new Pages ZIP and previous clean-stage ZIP are retained locally.

Both archived inventories and pre/post live HTTP match their expected hashes, including a separate Windows digest sweep and live Chromium smoke. Only stable-route HTML, the source marker and the content-hashed JS bundle changed. All CSS, portraits and nine archived routes match the previous inventory. The clean HTML loads no overlay CSS or script. The provenance JSON remains available.

| Download | Bytes | SHA-256 | Expiry (UTC) |
|---|---:|---|---|
| [s10-qa-s10 (16572606892)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572606892) | 4929219 | `37c9b2b1c87040695345889aa6dd147647a6eae3faf64371aa3e76ac3c7ed16a` | 2027-01-10T21:39:03Z |
| [s10-qa-presenter (16572372397)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572372397) | 6709276 | `b8906074866f877122dcb1adfed6968b8a750997a0e235422703bfa9fd8166d5` | 2027-01-10T21:39:55Z |
| [s10-qa-shield (16572127242)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572127242) | 18475978 | `52927853d95be48213299cdc69bc972197b1888a7e21de2b1a51509c9a5673f9` | 2027-01-10T21:40:08Z |
| [s10-qa-supervision (16572526616)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572526616) | 1576928 | `67a0182d5910051e2e894841c2a61d670a58d26ecf9ca06fca8cd0dc9cb00f86` | 2027-01-10T21:37:47Z |
| [s10-staged-verification (16572132890)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572132890) | 6037525 | `09154eda5aa31d7c195c52827809e25d772c425874c03d3d85a3d0b1c12953f0` | 2027-01-10T21:42:32Z |
| [s10-live-verification (16572458354)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572458354) | 6039082 | `8416e3e7ce729d20d7d572d974ad2b4751890fba6e296bca4e9630800474aec2` | 2027-01-10T21:45:54Z |
| [s10-site-manifest (16572767312)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572767312) | 3614 | `a5edd7e11271d5f7510031fedffa3b69fc814eb058a0f75a5da25e4706de823e` | 2027-03-11T21:36:23Z |
| [s10-clean-stage-rollback (16572596919)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16572596919) | 10821585 | `ad68975dc31d8b9983633779caebaab2b5615dcb5f33d947023344d19d063728` | 2027-03-11T21:36:23Z |
| [github-pages (16571858338)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48880893504/artifacts/16571858338) | 10818211 | `4160089976cc31df10327566555299cbb0a754ce25b48be9cfebd0f1b7f588f7` | 2026-12-12T21:42:34Z |

## Protected refs and limits

Production Main, Arena, the earlier stable source, the shield and presenter refs, the separate S11 candidate, and the legacy preview were checked. The S08 and S11 application files, datasets and model artifacts are outside the diff. Project Memory updates preserve the parallel scientific audits and the presenter prep work. Notion records the verified release.

QA used Chromium viewport emulation. Physical projector testing and user visual acceptance remain pending. There was no retraining or new scientific evaluation.
