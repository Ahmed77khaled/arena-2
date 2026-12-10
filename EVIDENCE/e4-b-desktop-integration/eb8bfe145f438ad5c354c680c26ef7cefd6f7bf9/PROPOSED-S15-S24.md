# X-IDS slides 15–24 — proposed storyboard

The presentation reserves 24 positions, and the pinned deck defines slides 1–14. Project Memory records S15–24 as pending content and design approval. The team topic notes identify evaluation, comparison, model integration, the dashboard, the demo, future IPS, and the conclusion as provisional topics. The order below is proposed for review. [Deck registry](https://github.com/Ahmed77khaled/arena-2/blob/0c5f111633475962c7cb7697ea404980357820e7/src/deck.ts) · [Provisional topics](https://github.com/Ahmed77khaled/arena-2/blob/0c5f111633475962c7cb7697ea404980357820e7/src/slides/02-team/presentation-topics.md) · [Project Memory](https://github.com/Ahmed77khaled/arena-2/blob/e1f12a8e7649bd00e2f307cffd7ad871c4c8446f/PROJECT_MEMORY/CURRENT_STATE.md)

Scientific and application claims are tied to `amrelref3iy/Network-Intrusion-Detection` commit `b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2`. Cell numbers are one-based positions in `notebooks/notebooks/01_data_preprocessing.ipynb` (73 cells, blob `fd11133c2307938a38cbd1209679b2d778e50fa8`). This was a read-only review of source and saved outputs. [Pinned notebook][notebook] · [Primary evidence notes](https://github.com/Ahmed77khaled/arena-2/blob/e1f12a8e7649bd00e2f307cffd7ad871c4c8446f/PROJECT_MEMORY/ML_SOURCE_EVIDENCE.md)

## S15 — Model comparison

Show a compact scorecard for the three models on the same 416,945-flow test split. The table gives the exact six-decimal display saved by the notebook. Macro precision, recall, and F1 give each class equal weight. Decision Tree leads in accuracy, Random Forest in macro recall and macro F1, and XGBoost in macro precision. [Notebook cells 34–35 and 56–57][notebook]

| Model | Accuracy | Macro precision | Macro recall | Macro F1 |
| --- | ---: | ---: | ---: | ---: |
| Decision Tree | **0.999403** | 0.906771 | 0.882689 | 0.890771 |
| Random Forest | 0.996474 | 0.946814 | **0.904889** | **0.921142** |
| XGBoost | 0.999072 | **0.948091** | 0.898769 | 0.916843 |

The notebook records training times of 165.59 s for Decision Tree, 215.74 s for Random Forest, and 760.44 s for XGBoost in that run. [Notebook cells 39, 46 and 53][notebook]

## S16 — Where XGBoost makes mistakes

Pair the saved confusion matrix with a few rows from the class report. XGBoost’s saved test accuracy is **99.91%** at two decimals. BENIGN accounts for **314,095 of 416,945** test rows (**75.33%**), and 10 of the 27 classes have fewer than 20 test rows. Heartbleed has recall **0.50** on **2** rows, Web Attack - SQL Injection - Attempted has F1 **0.00** on **1** row, and Web Attack - XSS - Attempted has F1 **0.74** on **131** rows. Show support alongside the rounded metrics so the audience can see how little evidence some classes have. [Notebook cells 35, 55 and 58][notebook]

## S17 — Highest-ranked XGBoost features

Use four horizontal bars from the saved XGBoost feature-importance output. **RST Flag Count 0.210881**, **Bwd Packet Length Max 0.066224**, **Bwd RST Flags 0.054063**, and **PSH Flag Count 0.046625**. These are global model importance values. Causal interpretation and the reason for an individual flow’s prediction remain unestablished. [Notebook cells 59–60][notebook]

## S18 — Saved model and encoder

Show how the application pairs `models/xgboost_model.pkl` with `models/label_encoder.pkl`. The same held-out set gave **99.90718200242237%** after model reload and **99.9072%** through the prediction service called directly from the notebook. These checks used `X_test` and `y_test` again. The inspected record identifies XGBoost as the integrated model and leaves the team’s selection rationale undocumented. [Notebook cells 61–71][notebook] · [Model artifact paths][models] · [Prediction service][service]

## S19 — FastAPI prediction

Use a short sequence from CSV upload to class summary. `POST /api/predict` checks for a nonempty CSV with all **84** required feature columns, puts them in training order, coerces values to numeric, and rejects missing, invalid, or infinite values. The service decodes model predictions to class labels and reports each flow’s highest model probability times 100, rounded to two decimals, as confidence. The route also returns total, benign, and attack-related counts and a class breakdown. Calibration was unverified in the reviewed material. [Route][route] · [Feature order][features] · [Prediction service][service]

## S20 — React dashboard

Walk through file selection, the benign and attack-related totals, the class breakdown, and the searchable flow table with labels and confidence. The source also supports CSV export of the filtered rows. It posts the file to a local FastAPI endpoint. The ML application README describes public hosting as planned, and an end-to-end run and public availability remain unverified. [Local endpoint][dashboard-endpoint] · [Dashboard request and data handling][dashboard] · [Dashboard result rendering][dashboard-results] · [README deployment section][deployment]

## S21 — Demo walkthrough

Use the checked-in `reports/results/api_test_sample.csv` for a proposed local demonstration. Upload the **100-flow, 84-feature** file, open the predicted class breakdown, and inspect a record. The notebook exported the first 100 rows of its existing `X_test`, with labels omitted. The demo shows how the application presents predictions. The experimental scores come from comparing predictions against labels on the full held-out split. The **1,100-flow** figure referenced in the earlier PPTX remains unverified, and the README’s sample response gives illustrative counts. [Notebook cells 72–73][notebook] · [Sample CSV][sample] · [README example response][example] · [Project Memory evidence](https://github.com/Ahmed77khaled/arena-2/blob/e1f12a8e7649bd00e2f307cffd7ad871c4c8446f/PROJECT_MEMORY/ML_SOURCE_EVIDENCE.md)

## S22 — What the evaluation supports

Show the split scope in one diagram. The experiment uses a single stratified random **80/20** split with seed **42**, **1,667,777** training flows, and **416,945** test flows from the same dataset. Daily median and mode imputation occurs before splitting, so those imputation statistics can incorporate test rows. Deduplication also precedes the split. The `StandardScaler` for Decision Tree was fit on training rows, and Random Forest and XGBoost use unscaled features. Rare test classes limit precision of estimates, and performance on new time periods or independent networks remains unverified. [Notebook cells 9–17, 25–39, 45–48 and 51–56][notebook]

## S23 — Future work and IPS

Show a proposed sequence from independent validation to analyst-reviewed alerts and then a possible intrusion prevention system (IPS). Lead with evaluation on other time periods and networks, plus more examples of rare classes. Label any automated prevention as future work. The application reviewed here currently classifies uploaded CSV flow records. [Application scope and routes][readme] · [Provisional topics](https://github.com/Ahmed77khaled/arena-2/blob/0c5f111633475962c7cb7697ea404980357820e7/src/slides/02-team/presentation-topics.md)

## S24 — Conclusion and Q&A

Close with one pipeline, from **84 numeric features per uploaded flow** through the **integrated XGBoost model** to predicted classes for review. Keep the main result tied to its evidence with **99.91% accuracy and 0.916843 macro F1 on the saved test split**. [Notebook cells 21, 55–56 and 67–73][notebook] · [Prediction route][route] · [Dashboard][dashboard-results]

[notebook]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb
[models]: https://github.com/amrelref3iy/Network-Intrusion-Detection/tree/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/models
[route]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/backend/app/routes/prediction.py#L11-L116
[features]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/backend/app/services/features.py
[service]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/backend/app/services/prediction_service.py#L7-L71
[dashboard-endpoint]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/frontend/src/App.jsx#L31
[dashboard]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/frontend/src/App.jsx#L322-L489
[dashboard-results]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/frontend/src/App.jsx#L603-L848
[sample]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/reports/results/api_test_sample.csv
[example]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/README.md#L189-L209
[deployment]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/README.md#L211-L229
[readme]: https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/README.md#L7-L23
