# X-IDS | Project Memory — START HERE

**Latest verified checkpoint: Arena candidate 30915c5 browser 0/6, build/static 88/88; Codex E4-A 7e1f8ca exact diff verified, local QA reported only. Both canonical previews 14/24 unchanged; no S15. See latest reconciliation below.**

This is the canonical handoff for the X-IDS presentation. Read this file first in every new chat or agent session. This branch is a documentation reference, NOT a working presentation branch. Its inherited source is historical; fetch the current working branches instead. Never merge this branch into production.

## Mandatory documentation gate

Mandatory documentation gate: record every substantive project decision, authorized task, agent prompt/handoff, implementation, test outcome (including failures), deployment, and pending blocker in Project Memory. Record task scope before execution and actual evidence immediately after each meaningful step, before beginning the next task or claiming completion. Verify memory commit/read-back and sync Notion. If recording fails, stop further project changes, report the blocker and reconcile the records before continuing. Do not publish private material or secrets. This applies to ChatGPT, Codex and Arena handoffs; external agents' reported work is not verified until reviewed.

## Resume in 60 seconds

1. Read [CURRENT_STATE.md](CURRENT_STATE.md) and [DECISIONS.md](DECISIONS.md).
2. Read the latest entries in [SESSION_LOG.md](SESSION_LOG.md); use [COMMIT_INDEX.md](COMMIT_INDEX.md) for exact historical source evidence.
3. Check the real branch heads and latest preview build / browser-QA runs on GitHub. If a newer commit exists, reconcile its diff before modifying anything.
4. Report what is done, what is open, and the next approved task. Do not repeat completed work. Do not start the next unapproved task.
5. Follow [AGENT_WORKFLOW.md](AGENT_WORKFLOW.md) before and after each work session. Update the memory branch even when the session changes a decision rather than code.

## Primary scientific source

[ML_SOURCE_EVIDENCE.md](ML_SOURCE_EVIDENCE.md) — original ML repository and actual notebook with saved results, pinned and reviewed. This supersedes the earlier tentative notebook name and evidence request.

## Parallel presenter preparation (approved)

User approves provisional scientific study notes and defense questions for stable slides using [ML_SOURCE_EVIDENCE.md](ML_SOURCE_EVIDENCE.md). The actual notebook is notebooks/notebooks/01_data_preprocessing.ipynb at pinned original ML commit b1f4bb0; recovered and reviewed, no need to request it again. Final presenter assignments, scripts, animation timing and rehearsal after all 24 slides and final variant approval. Four presenters, five team members. E1 scientific comparison completed; [SCIENTIFIC_AUDIT_E1.md](SCIENTIFIC_AUDIT_E1.md) lists findings; [SCIENTIFIC_AUDIT_E2.md](SCIENTIFIC_AUDIT_E2.md) contains validated 84-feature mapping and exact correction proposals; E4-A approved and committed on isolated branch 3afc73d; independent QA 48398232613 build/70 static passed, browser 5/6 (one desktop-projector timeout); changed-slide browser QA delegated via [CODEX_E4_A_QA_PROMPT.md](CODEX_E4_A_QA_PROMPT.md), integration pending. Codex report received; exact CSS diff verified; independent exact-candidate QA and local evidence recovery pending. Arena exact candidate imported and independently failed browser QA. Presenter notes not yet drafted.

## Parallel dashboard design handoff

D-44 documentation handoff completed: XIDS_Dashboard_Reference_v2.zip. See [DASHBOARD_HANDOFF.md](DASHBOARD_HANDOFF.md) for durable scope, audit, contract, implementation brief and archive recovery; external colleague implements, no dashboard code changed. See [WORKSTREAMS.md](WORKSTREAMS.md) for live task boundaries and handoff status.

## Current checkpoint

- Two independent previews: 14/24 each. ChatGPT fb0f51b deployed successfully 48392671462, 68/68 code and 6/6 independent browser; Arena 11ffeb5 code 82/82, browser 0/6. Await independent Arena correction; user visual approval before S15.
- C12-01 through C12-04: widened/centred tree, enlarged nodes, split and lowered comparison panels, two-line Decision Nodes label, redundant definition and baseline-role copy removed; latest build 50/50 code tests each; deployment succeeded.
- Visual acceptance of C12-01 through C12-04 is still open. Do not mark them approved until checked.
- **C12-05** complete: 8/8 browser cases passed, 51/51 code tests each, mobile overlap resolved in tested viewports. **C13-01** forest enlargement implemented in both source branches; deployed successfully (52/52 code tests each), browser QA 8/8 after scale correction. C13-02 text reduction deployed after restoring concise role; 53/53 code tests each, browser QA 8/8. C13-03 layout changes and Arena rail correction deployed; 54/54 code tests each, browser QA 8/8. C13-04 vote/result timing correction deployed; 55/55 code tests each, temporal browser QA 8/8. C13-05 sequential-learning handoff deployed; 56/56 code tests each, browser QA 8/8 after decorative-shine measurement correction. Phase D1 captured 78/78 screenshots; contact-sheet review and targeted full-size inspection identified S11 mobile footer/route issues and readability/content follow-ups. D1-F01 S11 mobile correction deployed; 57/57 code tests each, browser regression 6/6. User-requested S13 static copy removal and D1-F02 S10 mobile typography deployed successfully (58/58 each); browser QA 8/8. New global wordmark removal and S13 layout committed; initial build blocked by old brand expectation, test updated, retry deployed successfully (59/59 each); browser QA 8/8. D2 documentation-based content corrections committed; initial build blocked by historical name expectation, retry deployed successfully (60/60 each); browser QA 6/6, 78 captures. Latest user refinements deployed after correcting historical timing assertion; 61/61 each, handoff measured 976/990ms; one Arena mobile S05 footer issue corrected and deployed (61/61 ChatGPT, 62/62 Arena), browser retry passed 6/6, 78 screenshots, measured handoff 988/991ms. D3 corrected retry passed 6/6 cases, 78/78 slide states and all 72 in-slide checks. D4 passed 6/6 cases, 744/744 assertions and 178 transitions. D5 Projector baseline passed 6/6, 78 samples. [Cinematic extension](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48305577975) completed with desktop warnings. Vector retry failed at missing Pillow; saved metrics and pixel comparison recovered locally, neither candidate improved entry cadence. No source changes. D6 backup refs verified and independent deployed ZIP restores passed 9/9 files each; [source archive restore CI](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48309565698) passed both jobs (61/61, 62/62; rebuilt files byte-identical). [ChatGPT archive](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48309565698/artifacts/16288226452) and [Arena archive](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48309565698/artifacts/16287792175) downloaded and checksums independently verified. Notebook-dependent findings remain unverified. Personal visual/projector acceptance remains open.
- Two earlier browser QA failures diagnosed from logs: mobile S09 policy clearance and Arena S11 data node/footer clearance; related current regression checks passed, exact legacy assertions not rerun.
- No changes to main, no final comparison or selection by the assistant.

## Working references

| Purpose | Branch / source | Live |
|---|---|---|
| ChatGPT | [chatgpt/phase-08-decision-tree-polish](https://github.com/Ahmed77khaled/arena-2/tree/chatgpt/phase-08-decision-tree-polish) | [Preview](https://ahmed77khaled.github.io/arena-2-preview/) |
| Arena Refined | [arena/readability-review](https://github.com/Ahmed77khaled/arena-2/tree/arena/readability-review) | [Preview](https://ahmed77khaled.github.io/arena-2-preview/arena-refined/) |
| Production (do not modify without approval) | [main](https://github.com/Ahmed77khaled/arena-2/tree/main) | [Production](https://ahmed77khaled.github.io/arena-2/) |
| Preview pipeline | [arena-2-preview](https://github.com/Ahmed77khaled/arena-2-preview) | [Actions](https://github.com/Ahmed77khaled/arena-2-preview/actions) |

## Copy into a new chat

Use the stable [CONTINUE_PROMPT.md](CONTINUE_PROMPT.md) for any new chat or agent session. It points to this live memory rather than a fixed phase or commit.

> افتح https://github.com/Ahmed77khaled/arena-2/blob/project-memory/PROJECT_MEMORY/README.md واقرأ CURRENT_STATE وDECISIONS وآخر SESSION_LOG. قارن الحالة بآخر الكوميتات والـCI، وفهم القرارات والمهام المعلقة، وكمل من آخر نقطة معتمدة فقط. بعد كل خطوة حدّث Project Memory على GitHub، ولا تعدّل Main ولا تختار بين النسختين.

## Scope and privacy

This is a public repository. Log technical changes, approved design decisions, task state, checks, and evidence; do not publish raw private chat transcripts, private workspace links, credentials, contact details, or additional personal data. Git preserves code history automatically. Discussion/decision capture requires a deliberate write at each session; other chats do not automatically write to this branch. The initial historical reconstruction is based on reachable commits and supplied project context, not an exhaustive transcript of every past conversation.

**Latest reconciliation:** 2026-12-09 continuation reconciliation: canonical source and preview refs unchanged (ChatGPT fb0f51b, Arena 11ffeb5, preview f348e76, production e3efc19). Exact Arena candidate 30915c5 independent run 48401736584 completed FAILURE: build and 88/88 static pass, browser 0/6. All four normal profiles fail inference synchronization and result-after-marker; support result appears 549–583ms before final marker, SVG classification earlier still; later two score segments barely/no travel while paths illuminate. Result center error 8.95–14.98px, rail centered. Mobile footer gap -12.4375px all three mobile profiles; reduced-motion title opacity 0 both profiles. All cases final marker aligned, replay, disclaimer, no browser errors; no actual title paint collision detected. Artifact 16334221727 downloaded, SHA256 10f70f20f0736a5a72905a0d8d81278bea2c04752ea6e56746288ef43899bf28 matched, CRC clean, six screenshots visually reviewed as contact sheet (missing reduced title and mobile footer collision apparent). Role text absent, review scope. Candidate rejected for integration; Arena-only correction brief below. Codex E4-A branch 7e1f8ca3f379e6b4cb2f356dff7b7e4dab496ed1 verified one commit ahead of 3afc73d, +11/-0 in S08/S13 CSS only; user-supplied Codex report claims local 24/24 changed-slide browser, 6/6 S14, 70/70 requested and 82/82 expanded static, build pass, 54 captures; local ZIP/report not available from Windows path, not independently reviewed. Prior independent E4-A run 48398232613 remains 5/6 browser due desktop timeout. Next: independently test exact 7e1f8ca candidate, recover evidence, no integration until gate cleared; Arena separately correct exact 30915c5. Notion tracker updated and read-back verified. No S15, main, canonical branches, deployment or scientific Batch B changes.

[Arena correction brief](ARENA_S14_SYNC_RETRY_PROMPT.md).

**Latest independent E4-A retry:** E4-A exact Codex candidate independent retry: QA-only preview branch qa/e4-a-regression advanced to d63c860a29a445594af9eced48387ac05d85a07f; workflow pins 7e1f8ca3f379e6b4cb2f356dff7b7e4dab496ed1 instead of 3afc73d and preserves existing assertions, build and requested regression suite. Run 48406202908 in_progress at check; no result claimed. This covers S14 regression, not independent 24 changed-slide cases. Notion updated; recover Codex ZIP/report before full acceptance. No source or deployment changes.
