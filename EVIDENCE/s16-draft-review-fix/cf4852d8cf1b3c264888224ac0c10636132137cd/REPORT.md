# S16 isolated draft review

**Live draft** [X-IDS interactive review](https://ahmed77khaled.github.io/arena-2-draft-preview/)

The exact tested source is `cf4852d8cf1b3c264888224ac0c10636132137cd`, based directly on `79a44c275a7ecbfa279d779f4d852df0198a28b9`. The non-force source push and remote readback matched. Only `src/slides/16-confusion-matrix/styles.css` changed. [Source branch](https://github.com/Ahmed77khaled/arena-2/tree/codex/s16-draft-review-fix) · [Scoped source diff](https://github.com/Ahmed77khaled/arena-2/commit/cf4852d8cf1b3c264888224ac0c10636132137cd)

## Diagnosis and correction

The shared opening caption rule targets every `aside` and applies absolute positioning, a left offset and centered flex alignment. In S16 this takes the analysis out of the grid and overlaps the matrix. Chromium reproduced the overlap and a negative legend-to-footer gap in all four pinned baseline profiles. S16 now keeps the aside in normal grid flow, stretches the cards within their column and reserves a separate footer margin. Both layout changes are local to S16. The pending matrix placeholder stays square.

| Local Chromium profile | Baseline legend clearance | Fixed legend clearance | Fixed gap between columns | Result |
| --- | ---: | ---: | ---: | --- |
| 1440×810 Projector, normal | −0.188 px | 32.219 px | 40.313 px | Pass |
| 1280×720 Cinematic, normal | −0.266 px | 28.531 px | 35.828 px | Pass |
| 1440×810 Projector, reduced | −0.187 px | 32.058 px | 40.111 px | Pass |
| 1280×720 Cinematic, reduced | −0.264 px | 28.389 px | 35.649 px | Pass |

The matrix retained actual and predicted axis labels. The four analysis boxes stayed separate and inside the right column. Their closest footer clearance was 71.14 CSS px. The runner found no document scroll, clipping of the measured elements, page errors, error-level console messages or failed HTTP requests. Normal replay reset the last card to opacity 0 and revealed it again. Reduced motion restored opacity 1 immediately. Opening, team handoff, persistent network, S15/S16 navigation, P mode switching and F fullscreen passed. S15 matched the pinned baseline in all recorded geometry and data fields. Earlier source files and the registry were byte-identical through the reviewed diff.

## Local, CI and live verification

- Local Windows Chromium 143.0.7499.4 passed all four focused profiles. The baseline failed the enhanced geometry probes in all four. The build, 92 required static tests and 101 inclusive expanded tests passed.
- GitHub Actions on Ubuntu 24.04 built the exact pinned candidate at the dedicated Pages base path, passed the same 92/101 static suites and all four Chromium profiles, deployed only the dedicated draft, and passed the public-site Chromium smoke. Run 48591844000 passed all four jobs. [CI run](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48591844000)
- A separate Windows check loaded the public index and source marker, received HTTP 200 for the JavaScript and CSS, and completed the 1440×810 reduced-motion Chromium flow through 16/24 with zero errors. The notice was visible at opening and in fullscreen. [Live source marker](https://ahmed77khaled.github.io/arena-2-draft-preview/draft-source.json)
- Readback confirmed the production Main, canonical ChatGPT, frozen Arena, pinned S16 draft and the existing preview repository Main still match their recorded refs. Hosting configuration lives in the new repository at `81afc4c8d76e9b00855206f5e8ed0b93f0ec5256`. [Hosting workflow and runner](https://github.com/Ahmed77khaled/arena-2-draft-preview/tree/81afc4c8d76e9b00855206f5e8ed0b93f0ec5256)

## D-52 and limitations

The hosted banner identifies S01–S14 figures as historical. The draft banner is injected during the dedicated hosting build and remains visible in fullscreen. S15 retains 12 Pending comparison cells with no leaders, and S16 shows no class counts or predictions. Rebuilt results, model selection and the verified-data rendering cases remain pending. The review covered the four specified desktop profiles and a public desktop smoke. Physical projector and mobile hardware were outside the run. The deck stops at 16/24.

## Evidence

The downloadable archives contain the four-profile browser results, measured baseline, static logs, final/reveal/replay screenshots, S15 checks and the live verification. GitHub Actions copies have 30-day retention. The evidence-only prerelease retains byte-identical archive copies. [Evidence release](https://github.com/Ahmed77khaled/arena-2-draft-preview/releases/tag/evidence-s16-cf4852d8cf1b-48591844000-1) · [Four-profile Actions archive](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48591844000/artifacts/16425449908) · [Live Actions archive](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48591844000/artifacts/16426314064) · [Manifest](manifest.json)
