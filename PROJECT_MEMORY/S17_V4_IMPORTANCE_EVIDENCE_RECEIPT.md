# S17 — Saved V4 feature importance: Codex report receipt
Date: 2026-12-12, Africa/Cairo. Historical study evidence, not release authorization.

## Scope and provenance
- Scientific ref: [SentinalAI 9d825580](https://github.com/amrelref3iy/SentinalAI/tree/9d825580ac4653cfb84d9c61ed8dffd2db54b848). Independently checked the non-truncated recursive Git tree: models/xgboost/xgboost_model_v4_group_aware.joblib, 2,413,833 bytes, Git blob e7438f4130e2ba64a55d1011656f2feb7b265350 (not SHA256).
- User supplied Codex extraction summary, not the actual archive. Codex reports Python 3.12.10, XGBoost 3.4.1; exact order of 84 model inputs agrees across config, metadata, adapter, estimator and booster; API has 88 fields. Saved estimator importance_type=None, effective method gain. Normalized booster gain agrees with estimator feature_importances_ within 1.46e-8 (reported, not independently rerun). Top-20 order and four zero scores agree, and repeat extraction produced byte-identical JSON and CSV (reported).
- Earlier supplied structural summary reports 10,800 trees (400 rounds x 27 classes), 59,276 split nodes, 80 of 84 features used. The 400 x 27 arithmetic and 84 minus 4 = 80 are consistent; actual counts not re-extracted here.

## Reported ranked results
| Rank | Feature | Normalized average gain (%) |
|---|---|---:|
| 1 | RST Flag Count | 18.3175 |
| 2 | Packet Length Variance | 8.6991 |
| 3 | Bwd Packet Length Max | 8.3311 |
| 4 | Packet Length Min | 7.9861 |

Arithmetic check on reported values: 43.3338%, or 43.33%. The separately rounded two-decimal numbers sum to 43.34%; calculate totals before rounding. Denominator is the sum of average split-gain scores for all 84 ordered inputs, including four zeros; not total_gain, accuracy, attack probability, causal contribution or a local prediction explanation. The top four account for about 43.33% of normalized importance scores, not model correctness. Feature counts alone do not establish that removing features is safe.

## Recovery and independent review checklist
- Obtain existing s17-v4-importance-evidence.zip (Codex output, supplied local link not accessible to this chat). No new extraction required unless the file is inconsistent or incomplete. No public/private filesystem paths or private links stored in this public log.
- Inspect archive CRC, SHA256, member names, JSON/CSV/report/commands/logs. Check 84 unique feature names and exact ordered mapping against pinned config/metadata/adapter; check reported model SHA256 against trusted pinned bytes and Git blob, method and raw-score denominator, all finite nonnegative scores, sum and normalization, zeros, stable tie policy, top 20 and top four, estimator-vs-booster tolerance and repeated-output hashes. Distinguish verification of records from independently re-running a trusted estimator in a controlled environment. No deserialization of untrusted archives.
- If complete, record durable public-safe evidence and update scientific master and Notion. D-52 remains pending unless user explicitly authorizes historical results for display or supplies accepted rebuilt evidence. D-53 requires explicit revision A approval before changes. Existing B+C design remains intact. For later scoped candidate, test pending and verified fixtures, long feature names, Windows ranking rows, reduced motion, normal replay/fullscreen, mobile landscape, desktop/projector legibility and regression; physical projector separate. No build, new browser tests, source changes, model execution or publication done in this receipt step.

## Next action
User can attach existing ZIP directly here. No need to spend more Codex tokens for extraction. Keep final-shield-review unchanged. S18 scientific review follows S17 disposition. No new decision or approval inferred.
