# S15 — Model Comparison (proposed for approval)

Status: D-52 design-first draft approved. Numerical table below is HISTORICAL ONLY, not current results. Use explicit Pending values; integrated model tag and winner highlights only after new evidence. See ML_REBUILD_SYNC_PROTOCOL.md.

Source: original ML notebook commit b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2, blob fd11133c2307938a38cbd1209679b2d778e50fa8; cells 34, 35, 39, 46, 53, 56, 57 directly verified. Same stratified held-out set: 416,945 flows, 27 classes.

| Model | Accuracy | Macro precision | Macro recall | Macro F1 |
|---|---:|---:|---:|---:|
| Decision Tree | **99.94%** | 90.68% | 88.27% | 89.08% |
| Random Forest | 99.65% | 94.68% | **90.49%** | **92.11%** |
| XGBoost | 99.91% | **94.81%** | 89.88% | 91.68% |

Visual: 3 rows, 4 columns, per-column best marked clearly (not color alone). One caption: “Same held-out test set · 416,945 flows · 27 classes”. XGBoost gets a separate “Integrated model” tag, not a winner claim. Bottom takeaway “High accuracy alone can hide rare-class errors.” Macro metrics give each class equal weight. No misleading truncated axes. Keep training times (165.59s, 215.74s, 760.44s respectively, recorded run) in speaker notes, not additional visible content. No unsupported reason for choosing XGBoost; ask team before asserting it. Show scores sequentially after entry, no extra user click, preserve navigation and P/F modes; reduced motion final static. Use current navy/cyan academic language and modest accent per model. Test desktop/projector/cinematic, readability, reduced motion and replay. No S16+ code until separately authorized.

Proposed next slides remain as Codex storyboard: S16 rare-class errors, S17 feature importance, S18 saved model + encoder, S19 API prediction, S20 dashboard, S21 demo, S22 limitations, S23 future IPS, S24 conclusion and Q&A.
