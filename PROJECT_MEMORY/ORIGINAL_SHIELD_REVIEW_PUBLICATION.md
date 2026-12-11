# Combined original shield review publication

2026-12-11 — [Original Shield interactive review](https://ahmed77khaled.github.io/arena-2-draft-preview/original-shield-review/) is live, verified in Chromium at exact source `3c9987a4e3a5c38a30dd9dfcee67e84f47ed21af` and hosting `2a0f1a52c652087d07a42bc4573b8c577591ceba`. Combined build, 117/117 required and 126/126 expanded passed. Supervisor/S03 3/3 and S24/closing 6/6 passed. The live run verified the confirmed name, approved S03 copy, S24 numbering, shared original shield and network through closing, and fullscreen. The published archive preserves all 104 previous files across eight existing previews, with 32 prior live byte hashes rechecked. [Report](ORIGINAL_SHIELD_REVIEW_PUBLICATION.md) · [Actions](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48840946584).

## Scope and protected references

- [Exact source branch](https://github.com/Ahmed77khaled/arena-2/tree/chatgpt/combined-original-shield-review) at `3c9987a4e3a5c38a30dd9dfcee67e84f47ed21af`. The source remains at the two-parent merge of `cec9c9d9340d5d5f89e46025e7e82b1d53974899` and `97707d187c2f96f278db383108eb5233e855c422`.
- [Hosting commit](https://github.com/Ahmed77khaled/arena-2-draft-preview/commit/2a0f1a52c652087d07a42bc4573b8c577591ceba) from `19b159a71338da6daa12025820f25794abe2f3a4` via non-force push. Added one route-specific workflow and two staging/verification scripts. Existing hosting workflow files, application source, slide design, animation and content were preserved.
- Protected reference readback: production Main `e3efc1913f73d83e19ec174ec329634b2df2e7b9`, Arena `11ffeb515b207154a11bbc0770ce4f26fc38e267`, canonical `f0ebfe21a8133bbd8e019dfbd13d6e081784b5c6`, legacy preview `350f174d37a19a30cbcdcfff6fece2c92a5f2545`.

## Combined build and browser QA

Windows and exact pinned Ubuntu Actions passed the build, 117/117 required and 126/126 expanded with zero failures/skips. Both original Chromium suites passed: 3/3 supervisor and S03 cases and 6/6 shield/closing cases. The Windows launcher addressed npm process startup and left both test files intact.

CI measured minimum S03 text clearance **26.861 CSS px** and minimum S24 footer clearance **18.916 CSS px**. QA covered 1440×810, 1280×720 and 844×390. S24 included normal and reduced motion, navigation, replay, display-mode checks and both pedestal states. The staged and live 1440×810 Projector smoke checked the name, S03 copy, fullscreen, conclusion and closing. The live smoke recovered the original shield at **0 CSS px** displacement with zero console, page or asset errors.

## Preservation and evidence

Pages deployment **8478909523**, verified successful at hosting SHA `2a0f1a52c652087d07a42bc4573b8c577591ceba`. The new route was vacant before publishing. The uploaded Pages archive was independently downloaded and compared against run 48832061796 artifact 16547556475. Every previous file hash matched and all 13 added files are under the new route. Live checks matched eight previous routes' 32 files and four new route files, with the exact requested source marker. Chromium screenshots show the opening, supervisor, S03, conclusion and closing.

| Archive | Actions ID | Bytes | SHA-256 | Actions expiry (UTC) |
|---|---:|---:|---|---|
| [original-shield-combined-qa](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48840946584/artifacts/16553059825) | 16553059825 | 19382786 | `ce9107a6328e5a6244c7b3aebb94cd664125fe6464fadc9094d0944fc2ba23fc` | 2027-01-10T17:55:34Z |
| [original-shield-site-manifest](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48840946584/artifacts/16552814991) | 16552814991 | 2209 | `194d16f9c8d0281c0b622613e7712561441d66f5b4c98afed4b025036f408ed8` | 2027-03-11T17:51:51Z |
| [original-shield-live-verification](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48840946584/artifacts/16554296961) | 16554296961 | 2563651 | `7c0a3df142a8c348e5e912810e1570680facadefc90f42a7796a614d3ea45d0b` | 2027-01-10T17:57:20Z |
| [github-pages](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48840946584/artifacts/16553269705) | 16553269705 | 9738538 | `cb906ea878bb38db158240597e6aa93c2062494833722513b076522f825afed2` | 2026-12-12T17:55:37Z |

Downloaded archives matched the API hashes, sizes and CRCs. For future isolated publications, use this run's Pages artifact as the preservation baseline so the new route is carried forward.

Notion tracker synced. Physical projector validation and user visual acceptance remain open.

The checked Pages ZIP is retained in the local handoff as verified-pages-48840946584.zip because the original Pages artifact has short retention.
