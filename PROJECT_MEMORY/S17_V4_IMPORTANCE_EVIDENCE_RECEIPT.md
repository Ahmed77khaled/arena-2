# S17 — Saved V4 feature-importance evidence audit
Date: 2026-12-12 (Africa/Cairo)
Status: archive integrity and output consistency PASS; historical saved-model evidence; D-52 display approval and S17 design revision approval remain pending.

## Executive result
The user supplied the existing Codex evidence archive. The ZIP passed CRC validation and all 11 checksums listed in SHA256SUMS.txt. The JSON and CSV reconcile exactly: 84 feature rows per method in JSON and 168 CSV rows, with no differences. Both importance methods validate to 84 unique, ordered, finite, nonnegative scores. The estimator's effective method is gain, and the independent booster.gain result agrees within the recorded tolerances. The pinned SentinalAI Git tree and all ten provenance blob IDs/sizes were independently checked against GitHub. This review did not rerun joblib extraction or deserialize the model; the model binary is not inside the ZIP. No retraining, presentation edit, manifest population, browser QA or deployment occurred.

## Archive integrity
- File: `s17-v4-importance-evidence.zip`
- Size: 28,505 bytes
- SHA-256: `a286ce8153da6ba56569ff88671937bf7cd91fe1a92cd718270b9c12781e88d4`
- ZIP member count: 12; `ZipFile.testzip()` returned no corrupt member.
- `SHA256SUMS.txt`: all 11 listed payload files passed SHA-256 verification. The archive itself is separately fingerprinted above.
- JSON SHA-256: `28b3bcdf171debbfbd0a81de6894356f0a57299e3fb7012d6652cca3bcc3eb11`.
- CSV SHA-256: `018870f0bdedc33a7c2231130c7aa0ad971d4bcb333a74190069d487dc78594f`.
- The included verification.log records a second extraction with byte-identical JSON and CSV. Its listed hashes match the included files; this chat did not rerun that second extraction.

Members: REPORT.md, REPRODUCE.md, extract_importance.py, requirements.lock.txt, extract.log, runtime-setup.log, verification.log, provenance.json, v4-importance.csv, v4-importance.json, live-marker-after.json, SHA256SUMS.txt.

## Pinned source provenance
GitHub independently returned commit `9d825580ac4653cfb84d9c61ed8dffd2db54b848`, tree `0b13d7acf2658cdc57b1d11a6a88de198006e8a7`. All ten provenance Git blob IDs and file sizes match that non-truncated tree:

| Path | Git blob | Bytes |
|---|---|---:|
| models/xgboost/xgboost_model_v4_group_aware.joblib | e7438f4130e2ba64a55d1011656f2feb7b265350 | 2,413,833 |
| models/xgboost/xgboost_v4_group_aware_config.json | afed2c696d083e19789a4f3d56edd56ab2f7ba04 | 29,005 |
| models/xgboost/xgboost_v4_group_aware_metadata.json | 366b39a045bd17dff362c88d7bde00219cd7264a | 3,038 |
| models/xgboost/preprocessing_pipeline_v4_group_aware.joblib | c137b2e436c95858c58033bd375ea1d86b5470cb | 17,439,915 |
| dataset/processed/feature_engineering/inference_schema.json | dd68695609c3483c8dbd4ef6a04437590f76a661 | 4,947 |
| notebooks/05_Model_Training.ipynb | c0d023c7b2958f8228d76c475549cd486ab138cd | 1,200,016 |
| backend/app/services/model_service.py | 6839670bd646dbb34acc0e4f245192996d72630e | 15,364 |
| backend/app/schemas/prediction.py | 503bb2b9b5eb2698ee27494e50e5fb0d3ffabdc2 | 858 |
| requirements.txt | 6aa39c5fb5b5ef2083e3ef0720e4db1acd617404 | 2,393 |
| backend/requirements.txt | d8a78750554d0dcfc864515409ad614806068f73 | 127 |

GitHub reports this commit as unsigned (`verified=false`, reason `unsigned`). This is a provenance caveat, not proof of tampering. The archive reports model SHA-256 `42a90ff2a9dae9896f99ca238bc944b1cfd906026e23c22aab953b7098c13a6f`; the extractor log says it computed this from the verified local model bytes. This chat independently confirmed the Git blob ID and size from GitHub, but could not independently recalculate the model-byte SHA-256 because the binary is not included in the ZIP.

## Extraction method and scope
- Runtime reported by Codex: Python 3.12.10, XGBoost 3.4.1, Windows 11; lock file also pins joblib, NumPy, SciPy, scikit-learn, threadpoolctl and cloudpickle.
- Saved estimator: XGBClassifier, gbtree, 400 boosting rounds, 27 classes, selected candidate `no_id84_sqrt8_400_d6`.
- The effective `feature_importances_` call was observed through a wrapped booster method: estimator configuration was `importance_type=None`, while the effective requested method was `gain`.
- The extractor separately called `Booster.get_score(importance_type="gain")`, filled absent feature keys with zero in verified model order, and compared normalized shares. It verified provenance hashes before loading the two joblib buffers from the trusted pinned checkout.
- It did not train, execute the full notebook, read datasets, transform data, or make predictions. Notebook 05 cell 84 (zero-based, ID `63f1839d`) still has zero saved outputs. The report is an extraction from the saved model, not a notebook output.
- The 84 ordered model inputs are unique; API schema has 88 ordered fields, with Flow ID, Src IP, Dst IP and Timestamp outside the 84 numeric model inputs.

## Output consistency checks performed in this review
- JSON contains 84 feature rows for each of two methods; CSV contains 168 rows, interleaved in model order. Every CSV value matched its corresponding JSON row (168/168; zero differences).
- Both methods have 84 unique feature names in model order, indices 0–83, finite nonnegative raw scores, normalized shares recomputed correctly, descending order, correct competition ranks and correct top-four/top-twenty slices.
- Each normalized vector sums to 1.0. Both methods have four zero scores and one exact tied-score group: the four zero rows share rank 81.
- Booster gain returns 80 named keys; the four omitted keys were filled with zero: Bwd URG Flags, CWR Flag Count, ECE Flag Count, Subflow Bwd Packets.
- Estimator raw sum: 0.999999947132892. Booster raw mean-gain sum: 33424.59202128649.
- Maximum delta between normalized estimator and normalized booster shares: 4.8608548575e-09. Maximum delta comparing estimator property values directly to normalized booster shares: 1.4544807442e-08. `allclose=True` at rtol=1e-6, atol=1e-9. Top-20 order agrees.

## Verified ranked results — normalized booster gain share
The denominator is the sum of gain scores over all 84 model inputs, including the four zero-score inputs. It is not model accuracy, attack probability, causal contribution, or an explanation of one individual prediction.

| Rank | Feature | Raw mean gain | Share of all 84 |
|---:|---|---:|---:|
| 1 | RST Flag Count | 6122.562500000 | 18.3175% |
| 2 | Packet Length Variance | 2907.647949219 | 8.6991% |
| 3 | Bwd Packet Length Max | 2784.637207031 | 8.3311% |
| 4 | Packet Length Min | 2669.324218750 | 7.9861% |
| 5 | Packet Length Std | 2022.894409180 | 6.0521% |
| 6 | Bwd PSH Flags | 1240.060302734 | 3.7100% |
| 7 | Bwd Bulk Rate Avg | 979.242370605 | 2.9297% |
| 8 | Bwd IAT Std | 936.387939453 | 2.8015% |
| 9 | Fwd PSH Flags | 905.792419434 | 2.7100% |
| 10 | SYN Flag Count | 803.015258789 | 2.4025% |
| 11 | Total Length of Fwd Packet | 789.462585449 | 2.3619% |
| 12 | Flow IAT Mean | 722.427429199 | 2.1614% |
| 13 | Flow IAT Max | 661.344116211 | 1.9786% |
| 14 | Fwd Packets/s | 642.531127930 | 1.9223% |
| 15 | PSH Flag Count | 634.971801758 | 1.8997% |
| 16 | Fwd Seg Size Min | 600.379272461 | 1.7962% |
| 17 | Total Fwd Packet | 585.916015625 | 1.7529% |
| 18 | Flow Duration | 569.139892578 | 1.7028% |
| 19 | Total Length of Bwd Packet | 555.217529297 | 1.6611% |
| 20 | Packet Length Max | 397.287170410 | 1.1886% |

The exact top-four booster-share sum is 43.3338778399%, which rounds to 43.3339% (43.33% to two decimal places). Summing the four individually rounded four-decimal display values gives 43.3338%; that 0.0001-point difference is only rounding order, not a mismatch. The top twenty sum to 82.3652282684% (82.3652%).

Four zero-score inputs: Bwd URG Flags, CWR Flag Count, ECE Flag Count and Subflow Bwd Packets. A zero built-in gain score means the saved booster has no gain recorded for that feature; it does not prove that deleting the feature is harmless.

## Evidence limitations and release gates
1. The extraction report records a model SHA-256 and its script verifies it against bytes loaded from a trusted checkout. The ZIP itself does not include model bytes; this review did not deserialize the model or independently recompute that model-byte SHA-256.
2. The GitHub source commit is unsigned. The pinned commit/tree and all ten blob IDs/sizes were independently confirmed.
3. The report says the live marker was checked before and after, but the archive includes only `live-marker-after.json`; the before/after comparison is not independently demonstrated by this ZIP. The included marker is `final-shield-visual-review`, source SHA `9ac5f5eddf1dad73c2492f3e1e6cd84947a0b48c`, and says rebuilt results remain pending.
4. No new S17 browser QA, populated slide render, mobile/projector review or deployment was performed. The existing CI record contains five S17 static tests within the broader successful 122/122 and 134/134 suites; its browser scope was S16, not S17.
5. The four percentages are global descriptive importance shares for this saved historical model. They do not show causal influence, accuracy contribution, feature necessity, or a particular flow's prediction.

## Project disposition
- Evidence archive and internal output consistency: PASS.
- S17 B+C visual concept: previously approved and retained.
- A-style clarification of the method/denominator: recommended, not yet approved by the user.
- D-52 authorization to populate/display historical values: still pending.
- S17 slide source, manifest, Main, Arena and hosting: unchanged; no publication.
- Codex extraction task: complete; no further Codex tokens needed for extraction.
- Next: obtain explicit user approval before inserting these historical values or changing the S17 presentation; then run isolated populated-state S17 QA. S18 read-only review follows S17 disposition.
