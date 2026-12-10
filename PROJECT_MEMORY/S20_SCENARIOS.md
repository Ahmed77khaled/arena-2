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
