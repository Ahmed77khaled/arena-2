# Stable presentation — integration and verified publication

2026-12-11, Africa/Cairo.

[Permanent interactive presentation](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/) serves the verified S04–S06 and Final Shield combination at source `f1990ae7d0e12f7fa405bc08b351804235122a6d` and hosting `15b907677223103eb70212c17c9902e13beef4ca`. Pages deployment 8481538655 and post-deploy smoke passed. Build, 118/118 required and 130/130 expanded regressions passed, as did six S04–06, six shield and three supervision/S03 Chromium profiles. All 117 files in the nine archived previews still match the prior deployed archive and public HTTP. [Report](STABLE_PRESENTATION_REPORT.md) · [Hosting CI](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943).

## Integration

- Isolated source `codex/stable-presentation-integration` at `f1990ae7d0e12f7fa405bc08b351804235122a6d`, exact parent `d0afa2810445f45cc42fe69fa5fb633cdfe89e33`. The only app diff is the three approved component versions from `20200818fbdfd6bfa37799f91c8ade1a61644bb2`. [Source commit](https://github.com/Ahmed77khaled/arena-2/commit/f1990ae7d0e12f7fa405bc08b351804235122a6d).
- S04 ProblemSlide.tsx blob `c9fe6b56ffe811a6afa8d7cb301b977b3ab07181` renders 75.4% held-out BENIGN share, 26 attack-related labels, and the accepted false-alarm and class-prediction wording.
- S05 ObjectivesSlide.tsx blob `bb098548dabd337bab2100b9cb37082fbf11314b` specifies labeled CIC-IDS2017 network-flow records and 84 numeric inputs for XGBoost V4.
- S06 ArchitectureSlide.tsx blob `d2f95ce9a3e67f1520879f100b4abaefc88d0312` renders the system lifecycle, Saved Inference Artifacts and APPLICATION / INFERENCE. The nine-node graph and S05→S06 morph are preserved.
- QA adds the three presenter scientific assertions and extends the existing presenter runner with range geometry, exact rendered copy, slide numbering and morph replay. test09 expectations track the approved S06 terminology. The original shield and supervision browser runners are used unchanged.
- Hosting `15b907677223103eb70212c17c9902e13beef4ca`, parent `2ffd1ada2829ee7c8fa9903229c0fab48fb93603`, adds an isolated workflow and inventory, protected-ref and smoke checks. Only /final-shield-review/ was replaced. [Hosting commit](https://github.com/Ahmed77khaled/arena-2-draft-preview/commit/15b907677223103eb70212c17c9902e13beef4ca).

## Tests and visual evidence

Both Windows preflight and Ubuntu 24.04 Actions ran npm ci, npm run build, the 16-suite required regression and the 20-suite expanded union of the two source suites. Both counted 118 required and 130 expanded passes, zero failures or skips. The Linux workflow contains the exact commands. Legacy qa/test04.cjs through qa/test07.cjs are historical Puppeteer runners outside the two approved source suites. Their dependencies, selectors and old copy were left in place.

| S04–S06 Chromium viewport | Motion | S04 footer gap | S05 footer gap | S06 footer gap |
|---|---|---:|---:|---:|
| 1440×810 | no-preference | 40.77 px | 66.34 px | 64.62 px |
| 1440×810 | reduce | 40.77 px | 66.34 px | 64.62 px |
| 1280×720 | no-preference | 36.12 px | 58.67 px | 57.36 px |
| 1280×720 | reduce | 36.12 px | 58.67 px | 57.36 px |
| 844×390 | no-preference | 3.89 px | 9.06 px | 20.95 px |
| 844×390 | reduce | 3.89 px | 9.06 px | 20.95 px |

Staged and live Chromium used the real route base. Live Chromium 143.0.7499.4 verified the exact HTML and JSON source markers, supervision spelling, S03 copy, all three corrected slides and footer numbers, S05→S06 morph, reverse navigation, fullscreen, the same S22–24 shield and network, and closing and reverse return. No console errors, page errors or failed requests were recorded. Full-size mobile screenshots show readable intentional wrapping.

The live 1440×810 Projector ring measured 274.891 CSS px. Across 27 segments the length spread was 0.00326 SVG units. The closing pedestal was restored and opening-to-closing shield displacement was 0.000 CSS px. Minimum S24 footer gap across the six shield profiles was 18.92 CSS px.

## Archive preservation and recovery

The previous complete Pages ZIP was 10,819,481 bytes and CRC clean. Its SHA-256 is `b8394398001c433bc55a575190f0e939f4ebf2b0509b30e0d86e8c5ed79fed97`. The inner tar SHA-256 is `c08e7a20466e56b2f873c1811a36293e1534c9c43e719f9a50ca50054c9a333f`. The retained ZIP includes the previous 13-file stable route. Original artifact 16555969569 expires 2026-12-12T18:38:52Z. The rollback artifact below carries the exact same ZIP independently of the active route.

The first independent HTTP sweep encountered local fetch errors. A retry matched all 130 prior live files, and the GitHub runner repeated the check. The archive verifier compared exact regular file inventories and all SHA-256 digests. The nine archived routes kept all 117 files byte-for-byte. The updated stable route contains 13 files. Post-deployment HTTP responses matched all 130 expected digests in GitHub Actions and in a separate Windows pass. A separate Windows Chromium live smoke also passed, and the live S04, S06 and S24 frames were inspected at native resolution.

| Download | Bytes | SHA-256 | Expiry (UTC) |
|---|---:|---|---|
| [stable-presentation-combined-qa (16563198503)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943/artifacts/16563198503) | 31495908 | `cf8ff1684317025bf65b4bf0b5140591f281dfcd51a0fec4fbc48daf34cd17ca` | 2027-01-10T19:51:04Z |
| [stable-presentation-site-manifest (16563098467)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943/artifacts/16563098467) | 3543 | `d2df3366d7c42cb7a0a137ddc9209bdedf47e0b9466c17f339f4e8bff6be32c1` | 2027-03-11T19:41:51Z |
| [stable-presentation-rollback (16564006585)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943/artifacts/16564006585) | 10822856 | `aeabb8a2655dde7338be5b2f5fe4c823c26aff5fc35b1d78db1482e4df974594` | 2027-03-11T19:41:51Z |
| [stable-presentation-live-verification (16564257259)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943/artifacts/16564257259) | 4712947 | `a90ebcecfe3b514fe12658523050f9471b13a8a665925b0cc45781015eb799f5` | 2027-01-10T19:53:39Z |
| [github-pages (16563321688)](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943/artifacts/16563321688) | 10826073 | `a8a2a189f08db8595bb8d1c108d60a0a472b99d9b539ca8af122fe97df97e5d7` | 2026-12-12T19:51:07Z |

## Protected refs and open checks

Source Main `e3efc1913f73d83e19ec174ec329634b2df2e7b9`, Arena `11ffeb515b207154a11bbc0770ce4f26fc38e267`, approved shield `d0afa2810445f45cc42fe69fa5fb633cdfe89e33`, approved presenter `20200818fbdfd6bfa37799f91c8ade1a61644bb2`, and legacy preview `350f174d37a19a30cbcdcfff6fece2c92a5f2545` were verified before and after the integration. The latest parallel Project Memory material, including the D-58 presenter handoff and S08 documentation, was retained. The publication updates the draft review URL.

The Notion Presentation Development Tracker records the preflight, QA and publication. Physical projector testing and user visual acceptance remain pending. Browser QA used desktop and landscape-mobile emulation. The separate S07 audit and rebuilt scientific results retain their existing status.
