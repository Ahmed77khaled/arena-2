# E2 — Verified scientific corrections proposal (D-45)
2026-12-09. Scope read-only; no implementation. Both slide variants remain pinned at ChatGPT fb0f51bcc912f77a03a976edcae85ec4720312e9 and Arena 11ffeb515b207154a11bbc0770ce4f26fc38e267. Original ML b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2. Evidence reread: notebook cells 13,21,23,28,30,34,36,39,45–46,51–53,56 and backend feature schema. Previous E1 slide extracts support exact old wording. No retraining, visual QA or source edits. This file contains proposed copy; user approval required before implementation.

## E2-01 — S09 evidence gap resolved
84 backend feature names exactly match notebook cell 21 saved feature list in order. Constructed an explicit editorial taxonomy that matches the existing nine group counts. Programmatically checked 84 assignments, 84 unique, zero duplicates, zero missing, counts 3+14+14+6+4+8+8+16+11=84. This mapping is a valid presentation grouping, not a claim that the notebook defined nine groups. Keep current donut proportions and nine counts.

### Ports & protocol (3)
- Src Port
- Dst Port
- Protocol

### IAT (14)
- Flow IAT Mean
- Flow IAT Std
- Flow IAT Max
- Flow IAT Min
- Fwd IAT Total
- Fwd IAT Mean
- Fwd IAT Std
- Fwd IAT Max
- Fwd IAT Min
- Bwd IAT Total
- Bwd IAT Mean
- Bwd IAT Std
- Bwd IAT Max
- Bwd IAT Min

### TCP flags (14)
- Fwd PSH Flags
- Bwd PSH Flags
- Fwd URG Flags
- Bwd URG Flags
- Fwd RST Flags
- Bwd RST Flags
- FIN Flag Count
- SYN Flag Count
- RST Flag Count
- PSH Flag Count
- ACK Flag Count
- URG Flag Count
- CWR Flag Count
- ECE Flag Count

### Bulk (6)
- Fwd Bytes/Bulk Avg
- Fwd Packet/Bulk Avg
- Fwd Bulk Rate Avg
- Bwd Bytes/Bulk Avg
- Bwd Packet/Bulk Avg
- Bwd Bulk Rate Avg

### Rates /s (4)
- Flow Bytes/s
- Flow Packets/s
- Fwd Packets/s
- Bwd Packets/s

### Active/idle (8)
- Active Mean
- Active Std
- Active Max
- Active Min
- Idle Mean
- Idle Std
- Idle Max
- Idle Min

### Volume (8)
- Total Fwd Packet
- Total Bwd packets
- Total Length of Fwd Packet
- Total Length of Bwd Packet
- Subflow Fwd Packets
- Subflow Fwd Bytes
- Subflow Bwd Packets
- Subflow Bwd Bytes

### Packet length (16)
- Fwd Packet Length Max
- Fwd Packet Length Min
- Fwd Packet Length Mean
- Fwd Packet Length Std
- Bwd Packet Length Max
- Bwd Packet Length Min
- Bwd Packet Length Mean
- Bwd Packet Length Std
- Packet Length Min
- Packet Length Max
- Packet Length Mean
- Packet Length Std
- Packet Length Variance
- Average Packet Size
- Fwd Segment Size Avg
- Bwd Segment Size Avg

### Other (11)
- Flow Duration
- Fwd Header Length
- Bwd Header Length
- Down/Up Ratio
- FWD Init Win Bytes
- Bwd Init Win Bytes
- Fwd Act Data Pkts
- Fwd Seg Size Min
- ICMP Code
- ICMP Type
- Total TCP Flow Time

S09 copy: change “91 COLUMNS AFTER CLEANING” to “91 SOURCE COLUMNS” (or “91 COLUMNS PER CLEANED CSV” if space permits). Keep 84 + 6 + 1, and policy sentence “84 numeric inputs; no model-based feature selection. Exclusions help reduce leakage risk.” Add only a short “Grouped for explanation” note if needed. The merged prepared dataset has 85 columns; the final dataset also has 85. Feature names and counts are supported; grouping is editorial.

## E2-02 — S08 required order correction
Current both: combined hub “2,099,976 ROWS · 91 COLUMNS” -> COMBINE -> FIX INFINITY -> FILL GAPS -> REMOVE COPIES -> FIX CONFLICT -> CLEANED DATA.
Actual: cell 13 cleans each daily CSV (strip columns, infinity to NaN, drop all-null columns/missing labels, fill numeric median/categorical mode); cells 21,23 select 84 X + Label and combine 2,099,976 × 85; cells 28,30 remove 15,253 exact duplicates and one conflicting record. Keep six stages and existing timing/layout concept, replace initial hub label “COMBINED DATASET” with “SOURCE DATA TOTAL”, subline “2,099,976 ROWS · 91 SOURCE COLUMNS” (total across the five source files, not an actual merged 91-column frame). Proposed six cards:
01 FIX INFINITY | ∞ → NaN
02 FILL GAPS | median · mode
03 SELECT & MERGE | 5 CSV · 85 columns
04 REMOVE COPIES | −15,253 rows
05 FIX CONFLICT | −1 record
06 CLEANED DATA | 2,084,722 rows
Optional small “Clean each file first” above first two stages or in oral notes; explain other cleaning steps orally. Keep row-count equation. Dedup occurs after selection, not on all raw fields. Conflict resolution retained Portscan, not proven ground truth. Implementation must update stage reveal labels and tests without moving deletion timing unless necessary.

## E2-03 — S11 required modeling correction
Current both: “84 numeric inputs / labels 0–26” before split, model cards DT “class_weight = 'balanced'”, RF “Ensemble of trees”, XGB “Boosted sequence”, and “Same Data Split. Fair Model Comparison.”
Proposed:
- Dataset: “84 numeric inputs” + “27 classes” (integer encoding only XGB).
- DT subline: “Scaled inputs · balanced weights” (actual parameter class_weight=balanced).
- RF subline: “Unscaled · balanced subsamples” (class_weight=balanced_subsample, 100 trees).
- XGB subline: “Unscaled · encoded labels” (LabelEncoder 0–26, no explicit class weighting/resampling in notebook).
- Summary: “Same Stratified Split. Shared Test Set.”
Keep exact 80/20, counts, random_state=42, stratify=y, shared test rows and three models. Notes: StandardScaler fit on training, applied to train/test only DT; RF/XGB unscaled prepared numerical features; DT/RF string labels. The same split enables comparison of these fitted configurations but doesn't prove equally tuned models or independent generalization. Per-file median/mode before split is a leakage risk; no temporal/external test. Scaling is not generally necessary for trees; do not claim it is required.

## E2-04 — S13 required algorithm clarification
Current hard-vote illustration five trees, 3 BENIGN / 2 ATTACK; valid fictional teaching analogy, preserve visual. Actual notebook cell 45 configured RandomForestClassifier n_estimators=100, max_depth=20, min_samples_leaf=2, class_weight=balanced_subsample. scikit-learn predicts class with greatest mean of per-tree class probabilities, not necessarily majority of hard class labels. Verified against official https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html; project dependency version not pinned.
Proposed visible label “ILLUSTRATIVE VOTE” (ChatGPT current MAJORITY VOTE), note “Toy votes; actual RF averages class probabilities.” Keep explicit toy/fictional distinction, no confidence calculated from 3/5. Arena stage 03 “Each tree evaluates the same flow and produces its own prediction.” Stage 04 “Toy majority vote illustrates combining trees. In our model, class probabilities are averaged.” Avoid strict statistical independence, guaranteed cancellation, and imply training precedes inference (one tree is not literally grown into a trained forest at prediction time). Bootstrap resampling is with replacement; random feature subsets at splits; not a new feature-selection pipeline. Actual RF 100 trees, example five only. Existing Arena independent work must be received and reconciled before sending any new prompt.

## E2-05 — Small clarity corrections (no design overhaul)
| Slide | Current | Proposed |
|---|---|---|
| 03 Arena | Most flows are normal; an intrusion hides an attack inside them. | Some flows reflect malicious or unauthorized activity. |
| 03 ChatGPT | AI ANALYZES TRAFFIC | ML ANALYZES FLOW FEATURES (optional if fits); presenter explains CSV records, not packet capture. |
| 05 both | Extract | Prepare (84 pre-extracted numeric flow features; no raw packet feature extraction in app). |
| 05 ChatGPT | From raw network data to a clear security decision. | From network flow records to a predicted class. |
| 05 both | 26 attack types/classes | 26 attack-related classes (includes attempted labels); retain 27 total. |
| 06 both | DEPLOYED SYSTEM MAP | SYSTEM PIPELINE; existing nine-stage development/integration map is retained. |
| 06 both | How the system works, from collecting data to detecting cyber attacks. | From dataset preparation to CSV-based prediction. |
| 06 both | Saved Model (.pkl) | Saved Model + Encoder (optional if fits). |
| 06 both | Deployment & Prediction | Model Integration & Prediction (not evidence of public hosting). |
| 14 ChatGPT | TRAINING heading persists into inference | Switch heading TRAINING → PREDICTION in sync with existing phase transition; don't change timing/score/composition except for this text state. Reduced motion displays final prediction heading. |
| 14 both | X-IDS Deployed Model | X-IDS Integrated Model (optional consistent wording if public deployment remains unverified). |

S14 examples remain explicitly fictional. Actual configured n_estimators=200 means boosting rounds, not total number of individual multiclass trees (official https://xgboost.readthedocs.io/en/stable/python/python_api.html). 27 output classes, max_depth=8, multi:softprob. Negative contributions possible. Keep final score as illustration, no probability or actual performance claim. No S14 edit while Arena handoff pending; phase heading can be integrated only after user approval.

## E2-06 — Preserve and prepare later content
S01,02,04,07,10,12 remain as E1 retain. Scientific note set should distinguish saved experimental metrics vs runtime demo. RF best macro F1 and recall, DT best accuracy, XGB best macro precision and is integrated model. No unsupported claim about reason for XGB choice, superiority across all metrics, live detection, guaranteed safety or probability calibration. Exact rationale for final model selection may need confirmation from ML team, if not documented. No need for new files now.

## Proposed execution sequence (awaiting explicit user approval)
A: S08, S09, S11, S13 scientific essentials; B: S03, S05, S06, S14 concise clarity refinements. ChatGPT own branch only, isolated scoped changes; Arena independent prompt after receipt of existing revision, no direct Arena modifications. Prefer Codex for multi-file animation-sensitive code/regression work if useful, High effort and suitable available coding model; give task-specific prompt only after approval. Preserve design, exact counts and existing timing; verify no overflow, desktop/mobile and reduced motion, previous QA plus focused content assertions. Do not start S15. E2 read-only validation and E3 proposal ready, actual corrections E4 not approved/implemented. Presenter final script still deferred.
