# X-IDS | Project Memory — START HERE

**Latest verified checkpoint: 2026-12-09: ChatGPT exact fb0f51bcc912f77a03a976edcae85ec4720312e9, independent 68/68 code and 6/6 browser (mobile footer +4.171875px), preview f348e76f4cc2cbd2989d75ea2767a7e56bb6bb4a deployment 48392671462 SUCCESS, 68/68 ChatGPT and 82/82 Arena, artifact 16328368424. Arena exact 11ffeb515b207154a11bbc0770ce4f26fc38e267 remains 0/6 browser; independent redesign handoff pending. Production main e3efc1913f73d83e19ec174ec329634b2df2e7b9 unchanged. Both 14/24; no S15. Original ML notebook reviewed; dashboard design ZIP received.**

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

User approves provisional scientific study notes and defense questions for stable slides using [ML_SOURCE_EVIDENCE.md](ML_SOURCE_EVIDENCE.md). The actual notebook is notebooks/notebooks/01_data_preprocessing.ipynb at pinned original ML commit b1f4bb0; recovered and reviewed, no need to request it again. Final presenter assignments, scripts, animation timing and rehearsal after all 24 slides and final variant approval. Four presenters, five team members. E1 scientific comparison completed; [SCIENTIFIC_AUDIT_E1.md](SCIENTIFIC_AUDIT_E1.md) lists findings; [SCIENTIFIC_AUDIT_E2.md](SCIENTIFIC_AUDIT_E2.md) contains validated 84-feature mapping and exact correction proposals; E4-A approved and committed on isolated branch 3afc73d; independent QA 48398232613 build/70 static passed, browser 5/6 (one desktop-projector timeout); changed-slide browser QA delegated via [CODEX_E4_A_QA_PROMPT.md](CODEX_E4_A_QA_PROMPT.md), integration pending. Codex prompt sent; Arena reports 30915c5 but actual artifacts not yet received. Presenter notes not yet drafted.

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

**Latest Arena candidate checkpoint:** Original 30915c5 imported exactly on isolated candidate branch; independent QA run 48401736584 in progress, no canonical/deployment changes.
