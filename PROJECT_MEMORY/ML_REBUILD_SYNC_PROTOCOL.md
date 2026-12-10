# D-52 — Rebuilt ML synchronization gate

**Approved by user on 2026-12-10. Mandatory handoff for every session.**

The original ML project was lost and rebuilt. The earlier pinned notebook b1f4bb0 / fd11133c is historical evidence, not current scientific proof. Presentation source remains intact. The rebuilt repository URL and new run outputs are pending. Continue design in an isolated ChatGPT draft, never show historical metrics as verified current results. Existing published S01–14 is a historical checkpoint, not final scientific acceptance. Freeze Arena and source main; no draft publication or final integration without appropriate review.

## Trigger: user sends new ML repository URL

1. Read the exact new repo/commit and saved run outputs; identify dataset fingerprint, package versions, seeds, preprocessing, feature order, split indices/counts, label mapping, model configs and model/encoder hashes. Check all model comparisons are on the same evaluation set. Do not assume a fresh retrain necessarily changes numbers. Preserve old source as historical, do not overwrite it.
2. Populate the central typed results manifest with verified values and provenance; mark missing fields null/Pending, not zero. Verify metrics and ties from raw evidence; record rounding, macro averaging, confusion-matrix orientation and class order. Do not infer model selection rationale; obtain confirmation. Validate app against the exact deployed artifact and demo file separately. No untrusted pickle execution.
3. Audit every slide, not just S15+: S01–04 scope/claims; S05–06 objectives, class labels and pipeline; S07–11 data counts, cleaning, 84 features, class distribution, split; S12–14 model configuration/roles (retain clearly illustrative examples); S15 model metrics; S16 confusion matrix and errors; S17 feature importance; S18 model/encoder; S19 API; S20 actual UI; S21 demo; S22 limitations; S23 future work; S24 conclusion. Also review speaker notes, accessible labels, captions, tests, reports, and old hardcoded numbers. No blind text substitution: revise layout if model count/schema changes.
4. Migrate data-dependent values to central source, update claim-to-source inventory, run build/static/browser checks in desktop/projector/cinematic and reduced-motion/replay. Verify no historical values are displayed as new, no missing evidence is represented as zero, and no Pending or unverified data in the final release. Preserve baseline and frozen variants. User reviews and authorizes final publication; physical rehearsal remains a separate gate.

## Design phase now

S15–24 design-first authorized, step by step. First S15 central results foundation and scorecard, 3 provisional model rows, 4 metric columns, no winners or integrated-model badge while pending. Source module may be TypeScript for type safety rather than JSON; data stays separate from layout. Extend schema as later slides require; migrate earlier hardcoded data on reconciliation, not as an uncontrolled refactor. No fake chart values in user-facing draft. No live demo before evidence. Record each step in GitHub Project Memory and Notion.

## Model shortlist research (2026-12-10)

User delegated candidate research to teammates; this is not an algorithm selection. Require same-data, same-split fair benchmarks, train-only fitted preprocessing, validation-only selection/tuning, macro F1/per-class recall/support and benign false alarm analysis, resource/latency tradeoffs. If model lineup changes, adapt central manifest's provisional 3-model IDs and S11–15 story plus S16+ claims; do not hardcode an unapproved fourth model or claim performance from external datasets. Model selection remains pending new evidence.
