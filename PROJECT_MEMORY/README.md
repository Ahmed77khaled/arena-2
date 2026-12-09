# X-IDS | Project Memory — START HERE

**Latest verified checkpoint: 2026-12-09 — Phase C / C12-04.**

This is the canonical handoff for the X-IDS presentation. Read this file first in every new chat or agent session. This branch is a documentation reference, NOT a working presentation branch. Its inherited source is historical; fetch the current working branches instead. Never merge this branch into production.

## Resume in 60 seconds

1. Read [CURRENT_STATE.md](CURRENT_STATE.md) and [DECISIONS.md](DECISIONS.md).
2. Read the latest entries in [SESSION_LOG.md](SESSION_LOG.md); use [COMMIT_INDEX.md](COMMIT_INDEX.md) for exact historical source evidence.
3. Check the real branch heads and latest preview build / browser-QA runs on GitHub. If a newer commit exists, reconcile its diff before modifying anything.
4. Report what is done, what is open, and the next approved task. Do not repeat completed work. Do not start the next unapproved task.
5. Follow [AGENT_WORKFLOW.md](AGENT_WORKFLOW.md) before and after each work session. Update the memory branch even when the session changes a decision rather than code.

## Current checkpoint

- Two independent previews, 13 implemented slides out of 24 planned.
- C12-01 through C12-04: widened/centred tree, enlarged nodes, split and lowered comparison panels, two-line Decision Nodes label, redundant definition and baseline-role copy removed; latest build 50/50 code tests each; deployment succeeded.
- Visual acceptance of C12-01 through C12-04 is still open. Do not mark them approved until checked.
- **C12-05** browser QA: 6/8 unique cases passed after successful Arena motion retry. All desktop cases passed; two mobile overlaps remain. Mobile clearance correction authorized and committed in both source branches; deployed successfully (51/51 code tests each); browser regression pending; visual acceptance remains pending. Do not start S13 polish or S14 without approval.
- Two earlier browser QA runs failed; deployment success does not resolve them.
- No changes to main, no final comparison or selection by the assistant.

## Working references

| Purpose | Branch / source | Live |
|---|---|---|
| ChatGPT | [chatgpt/phase-08-decision-tree-polish](https://github.com/Ahmed77khaled/arena-2/tree/chatgpt/phase-08-decision-tree-polish) | [Preview](https://ahmed77khaled.github.io/arena-2-preview/) |
| Arena Refined | [arena/readability-review](https://github.com/Ahmed77khaled/arena-2/tree/arena/readability-review) | [Preview](https://ahmed77khaled.github.io/arena-2-preview/arena-refined/) |
| Production (do not modify without approval) | [main](https://github.com/Ahmed77khaled/arena-2/tree/main) | [Production](https://ahmed77khaled.github.io/arena-2/) |
| Preview pipeline | [arena-2-preview](https://github.com/Ahmed77khaled/arena-2-preview) | [Actions](https://github.com/Ahmed77khaled/arena-2-preview/actions) |

## Copy into a new chat

> افتح https://github.com/Ahmed77khaled/arena-2/blob/project-memory/PROJECT_MEMORY/README.md واقرأ CURRENT_STATE وDECISIONS وآخر SESSION_LOG. قارن الحالة بآخر الكوميتات والـCI، وفهم القرارات والمهام المعلقة، وكمل من آخر نقطة معتمدة فقط. بعد كل خطوة حدّث Project Memory على GitHub، ولا تعدّل Main ولا تختار بين النسختين.

## Scope and privacy

This is a public repository. Log technical changes, approved design decisions, task state, checks, and evidence; do not publish raw private chat transcripts, private workspace links, credentials, contact details, or additional personal data. Git preserves code history automatically. Discussion/decision capture requires a deliberate write at each session; other chats do not automatically write to this branch. The initial historical reconstruction is based on reachable commits and supplied project context, not an exhaustive transcript of every past conversation.
