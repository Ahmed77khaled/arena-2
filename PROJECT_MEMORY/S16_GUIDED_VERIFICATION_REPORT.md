# D-64 — S16 guided Confusion Matrix QA

## 2026-12-12 — D-64 S16 candidate QA verified; no deployment

User requested continuation and documentation after Codex's S10 report (already reconciled in D-61). Rechecked source 219b70aaa22f16ce25bce58aac49e6a3c95d8dd5, memory af3572a0, Main e3efc191, Arena 11ffeb515, host c4f8944f. Exact [CI 48904980733](https://github.com/Ahmed77khaled/arena-2/actions/runs/48904980733) job 150405437437 completed success; decoded logs verify build, 122/122 required and 134/134 expanded, zero failures, 8/8 S16 Chromium profiles (4 pending, 4 synthetic 27-class QA only), zero page/console errors, navigation replay 8/8, fullscreen toggles 4/4 normal-motion cases (not tested in reduced cases). Minimum visible element-to-footer gap 32.21875 px at 1440×810 normal, 28.53125 at 1280×720 reduced, 5.328125 at 844×390 normal/reduced, both data states. Independently downloaded [artifact 16585733435](https://github.com/Ahmed77khaled/arena-2/actions/runs/48904980733/artifacts/16585733435), 2147260 bytes, SHA256 a05699b26739db0ef159bc0507d46ec02291741147a6f8eff33594ae6414d259 matches API digest, CRC clean, 21 entries. Inspected all 12 final/fullscreen screenshots in contact sheets: both columns and footer separate; synthetic class tick text and detailed rows are small (especially adjacent focused ticks on mobile), and a small cyan line appears left of scale caption; actual projector legibility, real-label populated QA and final user visual acceptance remain open. No physical projector/mobile portrait test; no real new ML evidence. Browser test uses synthetic manifest in ephemeral build and restores pending build, not deployed. No source modifications in this verification step. S10/S15/S11 unchanged, permanent link still S10 publication. Candidate is QA-passed, isolated, not final acceptance or publication. Next read-only S17 scientific review; no S17 design/source change or deployment inferred. [Detailed S16 report](S16_GUIDED_VERIFICATION_REPORT.md).


| Profile | Pending | Synthetic QA only | Footer clearance CSS px (both) | Replay | Fullscreen |
|---|---|---|---:|---|---|
| 1440×810 normal | pass | pass | 32.21875 | pass | pass |
| 1280×720 reduced | pass | pass | 28.53125 | pass | not tested |
| 844×390 normal | pass | pass | 5.328125 | pass | pass |
| 844×390 reduced | pass | pass | 5.328125 | pass | not tested |

Synthetic fixture is not project performance and must never populate the presentation or be presented as results. D-52 still applies. Geometry assertions cover selected visible elements and column/card separation; they are not a physical legibility certification. The populated visual still needs verification with independently reconciled class order, model/run/artifact, prediction-derived counts and all metrics. No deployment authorized.
