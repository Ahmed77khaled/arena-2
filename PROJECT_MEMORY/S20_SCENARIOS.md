# S20 — Dashboard Interface: scenario discussion (not yet design-approved)

## Story boundary
S19 explains how the application receives a prediction. S20 explains where a human reads and interprets the response. S21 will demonstrate an actual analysis when evidence is supplied; do not simulate a successful real upload or conflate overview with demo.

The final planned chapter is S20 Dashboard Interface → S21 System Demonstration → S22 Limitations → S23 Future Work → S24 Conclusion. These are existing D-52 topics, not implementation approval. Review and approve each slide separately.

## Current evidence
DASHBOARD_HANDOFF.md records historical CSV upload, summary, charts and prediction records from the original application plus a proposed V2 design. The rebuilt UI/repo and verified runtime are pending. No specific screenshot can be represented as the current implemented app. Use schematic labels and blank/no-data states; avoid invented counts, confidence, severity, live alerts, history, live capture, account/database claims or IPS.

## Visual alternatives
A — Interface overview: a large dashboard-shaped schematic with an input/upload zone, summary/insights and records. Reveal the whole shell, then focus regions. Good real-world orientation and visual continuity with S19. Risk: too much detail if a miniature full dashboard is copied.

B — Guided reading: spotlight three regions in sequence (1 Input CSV, 2 Analysis overview, 3 Prediction records), with the rest subdued but visible. Clear to non-ML audience, but too many separate spotlight transitions can obscure overall context.

C — Response-to-screen: a generic API response token separates into overview and record views, then resolves into a simplified dashboard. Strong S19 continuity but repeats pipeline motion and risks looking like S21's actual demo.

Recommendation: A+B. One large simplified dashboard throughout; short sequential visual emphasis on the input area, summary, records. No numerical bars or values without evidence. Schematic / Implementation evidence pending remains visible. S20 ends with a settled view and proposed takeaway: “From predictions to understandable insights.” Hand off to S21: now see how an analysis is run, only with verified demo evidence.

## Gates
Planning only approved by user. S20 design choice, S19 coordinator evidence review and isolated live/visual acceptance remain open before S20 implementation. No source changes, deployment, Codex S20 delegation, dashboard implementation, or S21 design approval inferred.


## Revision — external dashboard clarification (supersedes CSV-focused scenarios above)

The user confirms the intended showcase is the separate dashboard a teammate is developing. The previous CSV-centered proposal was based on historical source, not the intended new presentation. Do not show CSV Upload in S20. The external dashboard's actual input mechanism and features remain unverified.

- A: use the teammate's actual interface as the focal point (prefer verified screenshot or faithful recreation of actual visible layout; no invented metrics). Strong authenticity, but dependent on UI handoff.
- B: create a second dashboard visualization from the existing design reference. Flexible and polished, but duplicates teammate work and can diverge from the real product; not recommended as final view.
- C: combine the real interface with presentation-only cinematic choreography. Carry a generic prediction/response cue from S19, reveal the actual dashboard as a large single focal point, sequentially highlight only 2–3 confirmed regions, and settle on the full view. Presentation explains rather than simulates the product. Recommended hybrid of real-dashboard reuse, guided focus and narrative handoff.

Proposed takeaway: “See the threat. Understand the traffic.” Wording and exact regions subject to actual UI evidence and user approval. S21 proposed as separate external demo, with verified recording/screenshots fallback, not an automatic live navigation or integration. No implementation or S21 decision in this turn. Preserve the original D-44 brief as historical reference, do not rewrite the teammate's contract from this clarification.


## S19 coordinator review / S20 portal proposal

2026-12-10 — Coordinator independently reviewed returned S19 Codex candidate 977a702dea222f2b221b103e75ff5e26de3fb15e: remote exact SHA, one-file CSS diff against bee7dcf, CI 48641898737 three jobs success, logs confirm 104/104, 113/113, 12/12 desktop Chromium profiles, before/after sampled rail overlap 100% and overflow 5→0. Durable evidence release exists with four uploaded assets; three CI archive metadata digests match Actions. Independently downloaded candidate artifact 16453273938 (26734118 bytes), SHA256 2b65bed7c00ad1db34aae5c477977d9f1097fe6f08c27a6158a6f1ec06b4f453, CRC clean, 105 entries; candidate-sha and api/summary.json verified, all four profiles overflow/errors empty, footer min 28.53125 CSS px. Reviewed contact sheet of 14 S19 request/final/replay/fullscreen screenshots; no obvious collision at contact-sheet scale. Other ZIP contents and physical hardware not independently inspected. Known S17 Windows baseline issue remains, rebuilt scientific evidence pending. Technically eligible for isolated S19 draft publication subject to explicit approval and live/user review; live remains S18. No code/deploy changes. User proposes mystery-box reveal and opening real external dashboard. Recommend distinct Cyber Portal (not repeated S18 hinged box), automatic cinematic S20 reveal of actual UI when supplied, hold at clear Launch Live Demo control, one deliberate click/keyboard activation as proposed exception to no-click presentation for external live demo, pre-open/verify dashboard and keep presentation available for return to S22 after S21 demo; no forced timed redirect, no reliance on iframe/popups, verified local recording fallback. S20–21 planning only, no implementation or approval inferred; exact dashboard URL/actual interface not supplied.


## S19 isolated preview and S20 portal approval

2026-12-10 — User explicitly approves both: publish exact S19 verified repair 977a702dea222f2b221b103e75ff5e26de3fb15e to isolated arena-2-draft-preview only, then develop S20 Cyber Portal concept with full attention, sequential gates. S19 first: preserve protected refs, pin candidate, repeat strict build/static/browser gates and verify exact live marker/rendered natural and reduced states; user visual acceptance separate. S20 approved choreography: distinct digital portal (not S18 hinged box), automatic logo/energy/frame reveal and actual dashboard enlargement, nominal 0–7s storyboard, intentional Launch Live Demo one-click/keyboard exception; no automatic external redirect, no duplicate dashboard or CSV Upload, verified fallback video proposed, return path to S22. Actual dashboard URL and interface evidence pending; final reveal asset and launch behavior cannot be verified until supplied. No fake UI/metrics or S21 implementation inferred. Do not begin S20 source changes before S19 publication verification and visual review. Production source main, frozen Arena, canonical and old preview remain untouched.


## Latest dashboard dependency

2026-12-10 — User approves completed handoff prompt for teammate's separate real dashboard, not a slide site. User supplied existing Sentinel AI localhost screenshot showing sidebar, session overview, 4 KPIs, donut and attack category bars. Screenshot is old UI/reference only; shown counts 1100/100/1000/90.9% are not verified rebuilt results. Current remote amrelref3iy/Network-Intrusion-Detection main remains b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2, whose App.jsx differs from screenshot; teammate must inspect local current workspace and preserve newer functionality. User explicitly requests existing application redesign using standalone Cinematic Academic Design System MD, no presentation website/repo access, preserve actual CSV→FastAPI→trained model→GUI, existing React/Vite/JS/Axios/Recharts/Lucide, no backend/model changes. CSV upload is part of actual dashboard but not S20 presentation story. Standalone design system produced earlier, local MD 19059 bytes SHA256 3ce11b176b5e3bbd2e62a0d1a50358d08f2b9a492be9dfd92892ac8a13f05214 and ZIP 1415040 bytes SHA256 50fb1aa1747d278253fd3faf92a808176d1c47091e410e9061292e2ad254274b, 12 files CRC clean; zip contains MD, CSS/JSON tokens, PowerPoint/frontend prompts, start guide, five local visual references and reference README. Archive stays conversation file; standalone specification stored as text in Project Memory (check Git blob against local). Durable dashboard brief below preserves prior detailed Codex prompt requirements, not verbatim transcript. User forwards prompt + MD + old screenshot; execution not confirmed, no dashboard repo edits or runtime verification by coordinator. Screenshot is not published to public project memory. New ML evidence and final dashboard URL, screenshots, actual inference demonstration still pending. S20 Cyber Portal approved; no S20 source implementation until S19 user review and actual dashboard evidence. S21–24 separate reviews.
