# E1 — Scientific content comparison (D-45)
Date 2026-12-09. Read-only source audit of visible claims in main slide components S01–14 in both variants, selected helper/demo files, and direct reread of relevant notebook cells and backend. Not a new training run, browser visual review or exhaustive verification of every SVG/CSS label. No slide edits.

## Pinned evidence
- ChatGPT [fb0f51b](https://github.com/Ahmed77khaled/arena-2/tree/fb0f51bcc912f77a03a976edcae85ec4720312e9); Arena [11ffeb5](https://github.com/Ahmed77khaled/arena-2/tree/11ffeb515b207154a11bbc0770ce4f26fc38e267).
- ML [notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb), 1-based cell positions. See ML_SOURCE_EVIDENCE.md for backend links.
- External algorithm reference: scikit-learn RandomForestClassifier predict documentation https://scikit-learn.org/1.5/modules/generated/sklearn.ensemble.RandomForestClassifier.html (probability averaging; actual installed version not pinned in project). Distinguish library behavior from observed project code.

## Slide inventory
Status: G supported/retain; Y clarify; R correction recommended; B evidence gap. Status is primary action for this pass, not final approval.

| Slide | Status | Evidence and finding |
|---|---|---|
| 01 Opening | G | Project title matches ML classifier; no performance claim. Supervisor/institute/year are team-provided metadata, not notebook-verifiable. |
| 02 Our Team | G | Five members/four presenters from project decisions, not ML evidence. Provisional topic labels not final assignments. |
| 03 Introduction | Y | Conceptual traffic model, not live capture. Arena wording about intrusion hiding inside normal flows is imprecise; explain intrusion as unauthorized/malicious activity and flow classifier as statistics-based. Backend CSV only. |
| 04 Problem Statement | G | 314095/416945=75.3% rounded; 26 non-BENIGN labels including attempted variants, cell 35/51. False alarm reduction is aim, not guarantee. |
| 05 Objectives | Y | 84 measurements and 3 models, 27 classes supported. Actual inputs pre-extracted from dataset, not a raw packet extraction implementation. ChatGPT 'From raw network data' and 'Extract' and Arena 'Extract' warrant clarification. |
| 06 Architecture | Y | Notebook and backend stages match high-level training-to-inference map; model plus encoder saved. Actual app consumes feature CSV, not live packets. 'DEPLOYED SYSTEM MAP' means integrated local application, not verified public hosting. Runtime direction is CSV -> React -> FastAPI -> model -> React results; training/deployment map is not a runtime request sequence. |
| 07 Dataset | G | Five daily counts 371624/322078/496641/362076/547557, sum 2099976; 91 columns per daily file, cells 2,4,13,23. Dataset variant reported by repo, raw dataset absent. |
| 08 Preprocessing | R | Counts and equation exact, cells 25–33. Order shown combines before infinity/fill; actual notebook cleans per daily CSV first, excludes metadata/selects features, then combines 85-column records, removes duplicates/conflict. 91-col combined hub is conceptual arithmetic, not actual final_df shape. Correct order or explicitly label conceptual summary. Manual conflict retained Portscan; no proof of ground truth. |
| 09 Features | B | 84 numeric X + 6 excluded metadata + 1 Label = 91 correct, cell 21/23/68. '91 columns after cleaning' should mean daily cleaned files before feature preparation, not final 85-column table. Nine groups counts (3+14+14+6+4+8+8+16+11=84) are slide-created taxonomy; no explicit mapping in notebook. Need map each feature once and confirm labels/counts before endorsing grouping. Exclusions reduce leakage risk, not guarantee; ports remain. |
| 10 Imbalance | G | All ten displayed counts and 10/27 with <20 test samples match cell 35. Log axis and subset explicit. Macro metrics equally weight classes, cell 56. |
| 11 ML Approach | R | Exact split/seed/stratification counts, cell 34. DT uses train-fitted StandardScaler (36,39–40); RF/XGB unscaled (46–47,53–54). Encoded labels 0–26 only XGB path (51), DT/RF trained on string labels. Shared held-out rows are true, but 'Fair Model Comparison' overstates equivalence: different weights/preparation and per-file imputation before split; random same-dataset split not external validation. Proposed 'Same Stratified Split. Shared Test Set.' and clarify preprocessing per model. |
| 12 Decision Tree | G | General root/branch/leaf and overfit explanation; example explicitly illustrative, thresholds not actual learned rules. DT class_weight balanced, not resampling. No need redesign. |
| 13 Random Forest | R | 5 fictional hard votes (3 BENIGN,2 ATTACK) labelled illustrative. Project RF actually 100 trees, depth20, min leaf2, balanced_subsample (45–47). sklearn predict averages class probabilities, not necessarily hard majority vote; retain toy graphic with explicit distinction or change caption. Arena 'independent opinions' is not strict statistical independence; 'diverse errors cancel out' not guaranteed. Proposed note: 'Toy hard vote; actual RF averages class probabilities.' |
| 14 XGBoost | Y | Both toy additive scores -1,-.2,+.4,+1 and Portscan labelled illustrative; correct separation of training loss-gradient learning vs fixed-model inference required. Actual XGB 27 classes, n_estimators=200 (boosting rounds), max_depth8, objective multi:softprob (51–54). Contributions need not be positive; no real predictions/probabilities from toy scores. ChatGPT TRAINING header persists into prediction, verify if confusing in E2; Arena correction pending. Integrated model not evidence of public hosting. |

## E2/E3/E4 queue (proposals, not authorized edits)
1. S08 reconcile per-file clean -> select X+Label -> combine -> deduplicate/conflict. Preserve verified numbers and visual design.
2. S11 show label encoding only for XGB; DT scaling and different weight settings in notes or compact copy; soften fairness claim.
3. S13 label hard vote as teaching analogy and explain sklearn probability aggregation, avoid claiming strict independence/guaranteed error cancellation.
4. S09 map 84 features into explicitly defined groups with exact one-to-one count; clarify 91->85 scope. If mapping cannot be justified, use qualitative groups without unsupported counts.
5. S03/05/06/14 wording clarity on pre-extracted CSVs, local inference, toy model and training/prediction labels. S01/02/04/07/10/12 retain subject to normal visual review.
6. For future evaluation slides: RF highest macro F1/recall, DT highest accuracy, XGB highest macro precision; confidence not accuracy. Do not claim XGB best at all metrics or that only XGB gives probabilities. No S15 implementation.

E1 status: completed first-pass source comparison, 14 slides in each variant main content, primary classifications G=6, Y=4, R=3, B=1. Scientific correction proposals require user review and approval. No additional user file needed now; raw data, exact model environment, fresh experiments, live deployment and physical tests remain unverified. E2 will validate group mapping and refine exact copy before requesting changes. No Arena intervention or source edits.
