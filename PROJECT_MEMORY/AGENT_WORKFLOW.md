# Agent workflow / handoff contract

This file defines the process for all future sessions that are given the Project Memory link. It does not automatically run or override the user's instructions.

## Before doing work

- Read README, CURRENT_STATE, DECISIONS, latest SESSION_LOG, and relevant commit history. Fetch current branch refs and Actions runs; reconcile external changes before acting.
- Confirm intended scope from the user's latest instruction. If instructed "continue", resume the next already-approved step only; do not convert a proposal into approval. No final comparisons/selection or main changes.
- Inspect actual source files and variant-specific structure (ChatGPT S12 folder 12-decision-tree / S13 13-random-forest; Arena 12-dt / 13-rf). Treat recorded SHAs as historical checkpoints, not immutable live branch pointers.

## After every meaningful step, including discussions

1. Record user request, accepted design choices, rejected options/constraints, actual changes and files, and rationale. Summarize in public-safe language; do not copy unrelated private dialogue.
2. Capture real parent and new SHAs for each affected branch. Use fast-forward/expected SHA leases. Never force-push. Record deployment SHA and run link, exact test counts, failures, and any visual checks or missing checks.
3. Update CURRENT_STATE.md and state.json to match actual GitHub state; add/modify DECISIONS only when there is a new or changed decision. Append a dated entry to SESSION_LOG.md (do not overwrite earlier entries). Add new source commits to COMMIT_INDEX or regenerate from the latest refs. A planning-only session still gets a log entry if decisions change.
4. Commit the handoff updates to the separate project-memory branch (not to source branches); verify the new memory commit and read back key files. Update Notion checklist if available. If a tool fails, explicitly report what is not recorded; do not claim successful sync.
5. In final reply state status, links, blockers and next step. Never describe "build passed" as "visual QA passed". Keep visual verification and final approval separate from source implementation.

## Entry format

- Date/time (include timezone if known):
- User request / approved scope:
- Decision or design rationale:
- Implemented changes / files:
- ChatGPT commit / parent (or unchanged):
- Arena commit / parent (or unchanged):
- Preview commit and Actions run:
- Checks: build, code tests, browser/viewport, real projector:
- Known failures / assumptions:
- Notion status (if applicable):
- Remaining tasks, exact next approved step:
- Explicitly untouched:

## Recovery

If the memory branch is stale, inspect the real Git history and deployment, append a reconciliation entry, and update the state. The repository's commit history is evidence of code changes, not evidence of private conversations or approval. Never assume another chat can see this current conversation. Use the stable README URL. Do not place secrets, raw personal chat or private access links in public GitHub files.

## Selective Codex delegation (D-41)

When a task benefits materially from a local coding agent (interactive browser testing, animation debugging, multi-file engineering, regressions or profiling), identify it to the user and provide a self-contained copyable prompt. Include repository, exact base SHA/branch, scope and untouched files/branches, measured problem, required tests, deliverables and recommended model + reasoning effort based on current availability and task complexity. Prefer efficient models and Medium for routine edits, High for nontrivial debugging; reserve stronger models/Extra High for genuinely difficult tasks. Do not assume account access. Use isolated branches and avoid concurrent edits to the same files. Review exact commits and evidence before integration/deploy. ChatGPT remains coordinator, Arena independent, no automatic migration; log delegation and results in project memory and Notion. No production changes or next slide without approval.

## Mandatory documentation gate (D-42)

Mandatory documentation gate: record every substantive project decision, authorized task, agent prompt/handoff, implementation, test outcome (including failures), deployment, and pending blocker in Project Memory. Record task scope before execution and actual evidence immediately after each meaningful step, before beginning the next task or claiming completion. Verify memory commit/read-back and sync Notion. If recording fails, stop further project changes, report the blocker and reconcile the records before continuing. Do not publish private material or secrets. This applies to ChatGPT, Codex and Arena handoffs; external agents' reported work is not verified until reviewed.

## Parallel workstreams and continuation consistency

Maintain WORKSTREAMS.md as the short actionable index, reconcile README/current-state/state.json with live refs and tests, and label historical records as historical. Keep presentation and ML application separate. Track external handoffs and missing artifacts, primary-source evidence and design documentation separately. Store reusable technical briefs in the memory branch; user-facing local artifacts must have a durable retrievable reference or an explicit recovery request. Do not claim future agents have identical permissions or perfect recall; verify read/write access and current state on restart.

## Active workstream override (D-47)

D-47 — Active development focus: user raised the option of discontinuing parallel Arena work and delegated the choice of focus. Freeze Arena Refined as a reversible, non-destructive archival/reference variant; ChatGPT is the only active presentation development track. No more Arena correction prompts, code, QA or deployments unless user explicitly reopens that track. Keep its canonical, candidate, preview and evidence intact; no merge, deletion, production main change or final presentation acceptance inferred. This supersedes dual-variant execution/acceptance dependencies only for active work; S15 still needs user authorization.


## D-51 online-only agent handoff

Codex must use a unique isolated source branch per substantial task, push exact tested SHA, and maintain a separate evidence branch with small reports, reproducible runners, manifest and proposed content. Heavy evidence uses downloadable GitHub Actions artifacts with IDs, SHA256, size and expiry, plus durable sanitized evidence-only archive where permissions and workflows allow. No private material in public repo, large ZIPs in source history, force push, production merge/deploy or local-only handoffs. Agent performs uploads; user does not relay files. Coordinator independently retrieves evidence and verifies exact candidate. See CODEX_DESKTOP_INTEGRATION_ONLINE_HANDOFF.md.


## D-52 mandatory new ML repository trigger

Read [ML_REBUILD_SYNC_PROTOCOL.md](ML_REBUILD_SYNC_PROTOCOL.md) when the new ML repository is supplied. Design-first drafts authorized; final evidence and publication not authorized by this decision. Reconcile all slides and presenter notes before final release.


## D-53 mandatory per-slide design gate

Read [SCENARIO_FIRST_DESIGN_PROTOCOL.md](SCENARIO_FIRST_DESIGN_PROTOCOL.md). General approval to continue does not authorize choosing a slide concept unilaterally. Present scenarios and recommendation, discuss, get specific concept approval, then implement and test. S17 concept discussion reopened.
