# S17 — D-65 saved V4 candidate verification

Date: 2026-12-12 (Africa/Cairo). Scope: read-only QA verification; no publication.

## 2026-12-12 — D-65 S17 historical V4 candidate QA verified; no deployment

User approved continuing the S17 verification and documentation. GitHub source branch remains 721ae93f8cdcbaf46286d652e6eb51ac910f4285 (parent 219b70aaa22f16ce25bce58aac49e6a3c95d8dd5). Exact [CI 48934598477](https://github.com/Ahmed77khaled/arena-2/actions/runs/48934598477), job 150504754852, completed success. Decoded logs independently confirm production build, 124/124 required and 136/136 expanded tests, 0 failures; eight Chromium profiles pass with zero console/page errors, 8/8 navigation replays, 4/4 normal-motion fullscreen cases; reduced-motion fullscreen not exercised. Historical populated and ephemeral disabled fallback each tested at desktop 1440x810 normal, desktop 1280x720 reduced, mobile 844x390 normal/reduced. Desktop footer clearance 32.21875 / 28.53125 CSS px; minimum mobile clearance 5.328125 CSS px. The final restored historical build passed. No new model execution or extraction.

Downloaded [artifact 16599323320](https://github.com/Ahmed77khaled/arena-2/actions/runs/48934598477/artifacts/16599323320), 1,964,973 bytes, SHA256 47c0e46af65002befb806c7ac595f9ef54d61825a2d32d138c97c636b5c45f4a matches GitHub digest; ZIP CRC clean, 21 entries (12 PNG, 8 profile JSON, summary JSON). Checked all eight JSON profiles and all 12 final/fullscreen screenshots using contact sheets. Historical labels and values 18.32%, 8.70%, 8.33%, 7.99% visible with HISTORICAL V4 badge and 84-input average split gain denominator; bars have proportional widths and labels are contained. Pending shows four empty ranking slots, no fabricated bars or values. No visible overlap/clipping in reviewed stills. Method caption, status badge, diagram labels and caveat are small on mobile; physical projector and mobile portrait remain untested. Screenshot review is final-state evidence, not frame-by-frame animation evaluation; navigation replay and fullscreen were tested programmatically. Node 20 Actions and Node runtime deprecation warnings were nonfatal. Artifact expires 2026-12-26 per API; report preserves checksums/measurements.

Main e3efc191, Arena 11ffeb515, S16 219b70aa, S11 c1f6a1e9, legacy host 350f174d, draft host c4f8944f rechecked unchanged. No source edit, manifest change, deployment, final visual acceptance or S18 implementation in this verification step. D-65 historical S17 exception only; D-52 rebuilt manifest remains pending. Candidate QA passed; recommend review of rendered S17, then separately authorized preview publication or S18 read-only audit. [Detailed report](S17_SAVED_V4_VERIFICATION_REPORT.md). Master explanation v1.8.

## Per-profile measurements

| Profile | Historical | Pending | Footer clearance (CSS px) | Replay (each) | Fullscreen (each) |
|---|---|---|---:|---|---|
| 1440×810 normal | pass | pass | 32.21875 | pass | pass |
| 1280×720 reduced | pass | pass | 28.53125 | pass | not exercised |
| 844×390 normal | pass | pass | 5.328125 | pass | pass |
| 844×390 reduced | pass | pass | 5.328125 | pass | not exercised |

Historical bar-to-track measured ratios by desktop 1440: 0.1827176, 0.0867626, 0.0831013, 0.0796541; mobile: 0.1822032, 0.0865233, 0.0828526, 0.0794240. Minor difference from expected due to track borders/pixel layout; all within browser assertion tolerance 0.006. Minimum historical and pending row height: 71.9375 px desktop 1440, 63.90625 desktop 1280, 32.5625 mobile. No errors. The temporary disabled state was restored to approved historical source and rebuilt successfully. Pending screenshots show no filled bars. Historical data is not rebuilt performance evidence; do not interpret gain share as accuracy or causal contribution. Actual projector, mobile portrait and user final visual review remain open.
