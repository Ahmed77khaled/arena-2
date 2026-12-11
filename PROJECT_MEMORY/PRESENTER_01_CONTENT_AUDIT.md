# Presenter 01 — S01–S06 content audit and source reconciliation
Date: 2026-12-11. This is a source/content audit, not a script or a production release.

## Authoritative references
- Slide-content QA candidate: `chatgpt/presenter01-s04-s05` at `20200818fbdfd6bfa37799f91c8ade1a61644bb2`. This is the latest reviewed S01–S06 candidate. Its CI run 48848001770 passed the build, 129/129 regression tests, and six Chromium profiles for S04–S06. It includes the corrected slide wording described below. It is an isolated candidate, not merged into Main or published by the Final Shield deployment.
- Published Final Shield review: `chatgpt/final-shield-continuity` at `d0afa2810445f45cc42fe69fa5fb633cdfe89e33`; hosting commit `2ffd1ada2829ee7c8fa9903229c0fab48fb93603`, Pages deployment 8479918211, run 48848460713. This publication passed its own shield/supervision checks, but it does NOT include the later S04–S06 copy corrections from the presenter candidate.
- Scientific/application source: `amrelref3iy/SentinalAI` main at `9d825580ac4653cfb84d9c61ed8dffd2db54b848`. Rechecked the README, feature metadata, V4 confusion matrix, model service, frontend App and prediction route.
- Main remains `e3efc1913f73d83e19ec174ec329634b2df2e7b9`; it is not the source of the S01–S06 reviewed candidate.

## Important source discrepancy — do not hide
The source blobs for S01, S02 and S03 are byte-identical between the published Final Shield source and the presenter QA candidate. S04, S05 and S06 are NOT identical:
- Published Final Shield source still displays 75.3%, “attack classes”, “Avoid false alarms”, and “Identify the attack type”; its S05 still says “Study real-world traffic records” and does not specify 84 numeric inputs; its S06 still says “Enhanced CIC-IDS2017”, “Saved Model + Encoder” and “SYSTEM PIPELINE”.
- The later presenter QA candidate corrects S04 to 75.4% of the test set, “attack-related labels”, “Minimize false alarms”, and “Predict the traffic class”; S05 to labeled CIC-IDS2017 network-flow records and 84 numeric inputs for XGBoost V4; S06 to “CIC-IDS2017 Flow Dataset”, “Saved Inference Artifacts”, “03 · APPLICATION / INFERENCE” and “SYSTEM LIFECYCLE”.
- The candidate's QA pass does not mean these corrections are already in the published Final Shield preview or Main. Keep the two refs separate. The explanations in the speaker file use the later QA-passed candidate as the S01–S06 content baseline. A later integration/publication needs its own explicit approval and QA.

## Slide-by-slide content verdict

### S01 — Opening & Academic Supervision — VERIFIED WITH TERMINOLOGY NOTE
Visible content: X-IDS; Network Intrusion Detection System Using Machine Learning; Intelligent Network Traffic Classification and Cyber Attack Detection; supervisor, institute and academic year; a supervision bridge naming the supervisor and teaching assistant.
Meaning: the project is an academic machine-learning prototype for classifying network-flow records. Flow-level features include duration, packet counts/lengths and rates. The classifier predicts a traffic label; it does not prove an incident, capture live packets, or block traffic.
Credits: Dr. Lamiaa Elmenshawy, Higher Institute for Engineering and Technology at Manzala, Academic Year 2025–2026, Eng. Aml Yasser — Teaching Assistant. Administrative details are confirmed by the user, not independently certified by the ML repository.
Terminology note: “IDS” stands for “Intrusion Detection System”. The repository does not define what the leading “X” expands to. Therefore describe X-IDS as the project name; do not invent an expansion for X. The already user-approved S01 script contains an imprecise “X-IDS is an abbreviation” line; retain that historical approval but flag it for correction if a future segment-specific script is ever requested.
The opening network/shield animation is conceptual, not a live system-health or packet-capture demonstration.

### S02 — Our Team — VERIFIED WITH CONTRIBUTION BOUNDARY
The deck lists five members: Abdul Rahman Nasr Aboelhamayel, Ahmed Khaled Elfalah, Amr Yasser Elrefaiy, Amr Hossam Elmowafy, and Aya Ahmed Mosleh. Four are marked presenters; Aya is a full member but not marked as a presenter. Displayed short names and topics match the roster. The role/topic labels describe the presentation roadmap; they do not independently prove implementation ownership or contributions. Keep the explanation independent of the current presenter allocation so the speaking split can change later.

### S03 — Introduction — VERIFIED AS CONCEPTUAL EXPLANATION
The slide introduces three ideas: network flows summarize traffic using duration, rate and packet size; some traffic is normal while other traffic may attempt disruption or unauthorized access; ML can help identify suspicious patterns when manual inspection does not scale. The feature metadata supports examples such as Flow Duration, Flow Bytes/s, Flow Packets/s and packet-length measures. The animated hosts, links and packets are illustrative choreography, not captured live network traffic. A suspicious/model-predicted class is not proof of an actual incident.

### S04 — Problem Statement — VERIFIED ON QA CANDIDATE; PUBLISHED PREVIEW STALE
The corrected candidate says 75.4% of the held-out test set is BENIGN and identifies 26 attack-related labels. The saved V4 confusion matrix contains 419,996 test rows; the actual BENIGN row sums to 316,514, so 316,514 / 419,996 = 75.3612%, displayed as 75.4%. The diagonal 316,501 is correctly predicted BENIGN, not the actual BENIGN total. 27 total labels = BENIGN + 26 other labels. 75.4% is test-set composition, NOT accuracy and NOT a claim about real-world traffic prevalence. The six displayed categories are examples, not the complete set of 26 labels. The challenge is to identify attack-related traffic while minimizing false alarms.

### S05 — Project Objectives — VERIFIED ON QA CANDIDATE; PUBLISHED PREVIEW STALE
The five stages are Analyze, Prepare, Train, Detect and Deliver. Analyze refers to labeled CIC-IDS2017 network-flow records, not live field monitoring. Prepare specifies 84 numeric inputs for XGBoost V4. The upload/API schema contains 88 fields: 84 numeric model inputs plus four context/categorical fields (Flow ID, Src IP, Dst IP, Timestamp); those four are not V4 model inputs. Train compares Decision Tree, Random Forest and XGBoost V4. Detect means classify among 27 labels (BENIGN + 26 attack-related labels), not verify incidents. Deliver describes showing CSV predictions in a dashboard; it is a project objective/capability, not a measured usability study.

### S06 — System Architecture — VERIFIED ON QA CANDIDATE; PUBLISHED PREVIEW STALE
The corrected diagram is a nine-node development-to-application lifecycle: CIC-IDS2017 Flow Dataset → Data Preprocessing → Feature Preparation → Model Training → Model Evaluation → Saved Inference Artifacts → FastAPI Backend → React Frontend → Prediction Results. The diagram is explicitly labeled SYSTEM LIFECYCLE and separates model-development from application/inference lanes. Do not misread the arrows as the live request direction. Actual inference begins when the user uploads a CSV in React; the frontend sends each flow to FastAPI /predict, the backend validates and preprocesses the 88-field record, uses the ordered 84 numeric features with XGBoost V4, decodes the predicted class/confidence, and returns results for the React dashboard. Uploading does not retrain the model. No live packet capture, real-time monitoring, or IPS blocking is implemented. “Enhanced CIC-IDS2017” was removed because the exact enhanced derivative provenance is not established by the available source.

## Evidence limitations
- This audit reads committed source, saved metadata/evaluation artifacts and application code. It does not rerun model training, independently reconstruct the raw dataset, or claim a live API/runtime test.
- Reported metrics describe the saved held-out CIC-IDS2017 benchmark only; they are not external-network guarantees.
- The S04–S06 corrections are present on the presenter QA candidate but still require integration into the published review if the team wants one combined live review.
