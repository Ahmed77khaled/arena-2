# X-IDS | Active workstreams — 2026-12-09

| Workstream | Verified state | Next allowed task | Gate |
|---|---|---|---|
| Presentation ChatGPT — active | 14/24; working ref integrated 7e1f8ca; live fb0f51b pending publication; E4-A local 24/24 reviewed and independent 70/70 + S14 6/6 | Scoped preview publication review and verification, then visual review | No S15 before user approval; no main changes |
| Arena Refined — frozen D-47 | Canonical 11ffeb5, exact candidate 30915c5 independent 0/6 browser, 88/88 static; retained unchanged | None until explicitly reopened | No Arena prompts, edits, QA, merge, deletion or deployment |
| Scientific presenter prep | E1/E2 complete; E4-A evidence reviewed, exact candidate QA passed | E4-A preview publication review, then B review and notes/Q&A | Final scripts/assignments after final presentation approval |
| Dashboard design | D-44 v2 handoff complete | User sends ZIP to colleague; review later if requested | Original ML and presentation source unchanged by dashboard handoff |

E4-A evidence recovered and reviewed: uploaded E4-A-browser-evidence.zip, 14,555,178 bytes, SHA256 0ec66a260d55a8ddccae89d43861028dad18d801b3eae8dedff0903d1089e7d6; ZIP CRC clean. Read report, raw JSON, runner, logs and CSS diff; inspected contact sheets of all 54 captures (24 mid, 24 final, six S14 final). JSON pins exact 7e1f8ca3f379e6b4cb2f356dff7b7e4dab496ed1; 24/24 local changed-slide cases, six local S14 final states, 70/70 requested and 82/82 expanded static, no browser errors. All measured collision/scroll lists empty; minimum changed-slide footer gap 2.551px S13 mobile projector, S14 4.171875px mobile. Independent exact-commit CI 48406202908 SUCCESS: checkout pinned SHA, build, 70/70 static, 6/6 S14 full browser checks including temporal sync/replay/reduced motion, zero browser errors; artifact 16336367778 (metadata verified, not downloaded this session). Earlier timeout historical; local 24-case run not independently rerun. Physical handset/projector and legacy Puppeteer cases remain unverified. Archive recovery: user-supplied ZIP filename/hash, not uploaded to public repo. E4-A eligible for scoped integration review into ChatGPT working branch; no integration or deployment executed in this discussion. No S15/main changes.

Latest: preview publication preflight passed; exact previous Pages archive verified. Next build ChatGPT only and preserve 21 inactive files byte-for-byte; no publication yet.

Scoped workflow committed to preview main; publication verification pending. No inactive rebuild.

Latest deployment: CI SUCCESS 48413757594, exact 7e1f8ca, 70/70 tests, frozen 21/21. Direct live verification pending.

D48: candidate committed, independent changed-slide QA launched; no integration pending result.

D48 exact candidate QA passed, 18 screenshots reviewed; integration and publication still pending.

D48 integrated into canonical ChatGPT at ee323e1. Preview remains 7e1f8ca. Next scoped publication, preserve frozen bytes. No Arena/Main changes.

D48 CI deployed exact ee323e1, 71/71 static and 21/21 frozen files intact. Direct live verification and user visual review pending.

D49 CI deployed exact ac9f2ac, 72/72 static and 21/21 frozen files intact. Direct live verification and user visual review pending.
