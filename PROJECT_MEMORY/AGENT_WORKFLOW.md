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


## 2026-12-10 — S17 visibility evidence and S18 live QA

2026-12-10 — Codex S17 rendered visibility investigation received and independently reviewed. Source 44ee44adc49283b0a08ef391847aa2bd1d967f83 and hosting wrapper 815ddc8 unchanged; QA-only orphan tree 57bfba6096fd73ed37e7f99c899a74e52021de68 contains no src directory (compare endpoint has no common ancestor by design). CI 48605263723 all 6 jobs success. Report pinned a60c704175c9e2e00dbfae0eb7a74ecb51448ec3/EVIDENCE/s17-visibility-qa/44ee44adc49283b0a08ef391847aa2bd1d967f83/48605263723/REPORT.md. Downloaded artifact 16433413144: 35003539 bytes, SHA256 cd745dedd42aba3ca2e079f7aa88e052b79fef3cfb440d7593ac59b0a373f733, CRC clean, 114 entries, exact source marker. Inspected summary and representative before/after PNG: child stages reach opacity 1 while parent remains hidden in shortened 10ms handoff; screenshot gate accepted prematurely. Example projector S16→S17 missing content at 22.2ms, readable at 52.5ms. Reported local reduced readable 29.1–62.7ms; CI 52.5–77.4ms, sampled compositor frames not continuous latency. Normal ~3s by report's six-region pixel criterion. No persistent blank in tested cases. Decision: no app change warranted by this evidence; preserve approved design. Future QA must check active ancestor opacity/visibility, heading/stages, then actual expected rendered pixels before accepting final PNG; full pixel gate still pending integration, not claimed done. S18 draft hosting run 48602798508 all four jobs SUCCESS, build, 101/101 and 110/110, zero fail/skip, four browser profiles and live reduced projector smoke. Downloaded/verified QA artifact 16433395697 (14110901 bytes, SHA256 ae7ebefc1f99a030eb08eabd51f1c7bb8d6addd56e5e98907737dd1340dd5d3f, CRC clean, 56 entries) and live 16430718940 (2527890 bytes, SHA256 a24ee443fc240fc6ce15f031a80d9145291f78fea4c59f452d707b9001ab4240, CRC clean, 12 entries); exact source 97a88e203ad8576de77821bea73d63ea54263257 and marker lastSlide 18, historical S01–14, rebuilt results pending. Reviewed 12 S18 final/replay/fullscreen screenshots: all readable in four profiles, no obvious overlap; min footer clearance 28.53125 CSS px, normal/reduced replay opacity 0/1. S18 uses ancestor + two rAF settle checks but not full pixel-reference gate; real projector and scientific evidence remain pending. CI verified public live URL; not independently fetched by coordinator. Protected Main, Arena, canonical, old preview and S17/S18 refs unchanged. No new application or hosting edits. User S18 visual acceptance still pending; no S19 implementation/concept selection before D-53 review.


## Mandatory D-55 approval gate

2026-12-10 — D-55: User explicitly requested that the refined design philosophy apply to the ENTIRE presentation (S01–S24, opening through conclusion), and that no changes be made before consulting and obtaining their approval. This is documentation and future review guidance only, NOT authorization to redesign, edit, retime, recode, deploy, or delegate new implementation work. User confirmed that the already approved S18 clarity task was sent to Codex; do not duplicate, expand, cancel or modify that task without user direction. Existing S18 approval remains limited to its previously agreed scope; review returned work before any integration or publication. Do not begin new slide implementation or unapproved retroactive changes. Whole-deck review should identify and propose improvements for user approval, preserve good existing work, and avoid unnecessary complexity. The priority is the strongest possible academic presentation: scientifically correct, coherent across slides, accessible to mixed-expertise committee members, attractive and enjoyable, with restrained purposeful motion. Use short keywords/labels and concise takeaways, diagrams and visual examples in place of paragraphs where appropriate; preserve essential technical terms, quantitative evidence, units, qualifications and scientific caveats. Detailed explanation belongs primarily in the presenters' spoken delivery. Slides should support rather than compete with presenters, with sufficient reading/hold time, comfortable space and no decorative overload. No guaranteed grade or assumed audience comprehension. D-52 scientific evidence and D-53 explicit per-slide approval remain mandatory.

Read NARRATIVE_FIRST_PROTOCOL.md. A request to document or discuss is not implementation authorization. Existing approved tasks retain only their already agreed scope. Return proposed revisions for explicit approval before implementation.


## D-56 research-first design

2026-12-11 — D-56: user requests research-first scenario design for each slide: research the best ways to communicate its specific information BEFORE producing scenarios. Apply to remaining slides and future review of S01–24; no automatic redesign or implementation authorization. Preserve D-52/53/54/55, approved designs and S22 gate. General methodology sources reviewed: MIT EECS Communication Lab, Penn State Assertion-Evidence, Mayer multimedia learning. No S23-specific research/design yet; S22 run 48672009117 still in progress at check. No source/hosting changes.

Read [RESEARCH_FIRST_DESIGN_PROTOCOL.md](RESEARCH_FIRST_DESIGN_PROTOCOL.md).


## D-57 — Presenter AI coach workflow

User explicitly approves explanation-first personal AI coach workflow for all four presenters, starting with Abdul Rahman Nasr Aboelhamayel S01–S06. Use one reusable coach prompt, the exact assigned master explanation sections, and the single stable presentation review URL. Five stages: understanding, one-question-at-a-time knowledge checks, personalized script after understanding/approval, academic defense, full rehearsal. Egyptian Arabic with English technical terms; no invented evidence, no generic claims overriding project sources. Final timing and scripts are not predetermined. Add verified visual/animation cues to the master after all scientific sections are completed; no invented timings or visual QA. S01–06 pack is a derived snapshot of the cumulative master, not a new independent scientific authority. Later presenter ranges/packs follow confirmed allocation and completed audits; do not start S08 or draft another presenter pack in this task. Stable route still on older S04–06 copy at host 2ffd1ada / run 48848460713; Codex integration separate and pending at check. No source, research, Main, Arena or hosting edits. Approved prompt: [AI_PRESENTATION_COACH_PROMPT.md](AI_PRESENTATION_COACH_PROMPT.md). Next: extract exact S01–06 into Nasr's send-ready pack, verify and sync Notion.

