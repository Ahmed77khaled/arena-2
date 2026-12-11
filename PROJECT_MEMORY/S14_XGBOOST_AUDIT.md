# S14 scientific audit — 2026-12-11

## 2026-12-11 — S14 XGBoost audit completed; master v1.0
Read actual XGBoostSlide.tsx and boostDemo.ts (SVG inline; speculative Viz/demo filenames 404 resolved by actual import). Verified teaching arithmetic −1.0→−0.2→+0.4→+1.0 and toy Portscan selection over BENIGN −1.0, not probability or real inference. Training/prediction distinction and disclaimer present. Notebook 05 cells 65/75/77/79/82, pinned V4 config/metadata/reports and README confirm selected 84 numeric inputs, 400 boosting rounds, depth 6, eta .05, sqrt_cap8, 500k refit, 419996 test, macro F1 .88690466, two supported zero-recall labels, integrated V4 per README. Do not equate n_estimators to actual multiclass tree count, toy score to confidence or inner group validation to outer test independence. Recommend retain S14, no source changes. Master v1.0 covers S01–14; previous sections preserved. No binary inspection, retraining, build, browser, integration or publish. S10 Codex preflight remains separate; S11 QA outstanding. [S14 audit](S14_XGBOOST_AUDIT.md). Next S15 after direction. Notion sync follows.

## S14 — XGBoost

### 1. ما يظهر في السلايد
Learning from Errors: ثمانية رموز تمثل أخطاء وصوابًا تعليميًا في البداية، ثم ثلاث أشجار متتابعة وروابط Gradient، وبعدها تتحول المرحلة بوضوح من TRAINING إلى PREDICTION. New Flow يتلقى مساهمات الأشجار المتدربة ويظهر raw score لفئة Portscan. المزايا: Learns complex patterns؛ القيود: Harder to interpret؛ الخاتمة X-IDS Integrated Model. لا تمثل الرموز صفوفًا حقيقية أو عدد أخطاء التدريب. الرسم موجود داخل XGBoostSlide.tsx، والقيم ثابتة في boostDemo.ts، وليس استدعاء للنموذج.

### 2. الفرق بين Bagging وBoosting
في RF تتدرب الأشجار على عينات bootstrap وميزات عشوائية، ثم يدمج النموذج احتمالاتها. في Gradient Boosting تُضاف مراحل متتابعة لتحسين ensemble السابق عبر تقليل loss. لا يعني ذلك أن كل شجرة تتدرب فقط على العينات المصنفة خطأ أو أن السابقة تُمحى. كل مرحلة تستخدم مشتقات دالة الخسارة بالنسبة إلى scores الحالية؛ XGBoost يستفيد من gradient وHessian (المشتقة الأولى والثانية) مع regularization لتحديد splits وقيم الأوراق. يوازن بين تحسين loss وتعقيد الشجرة. Learning rate يصغر مساهمة المرحلة. objective في V4 هو multi:softprob مع mlogloss للتقييم؛ الهدف multiclass probabilistic classification. ليس binary error correction ولا تصويت أغلبية.

يمكن تصور score للفئة k كالآتي: F_k(x) = base_k + sum(eta × tree_contribution_{m,k}(x)). هذا شرح مفاهيمي؛ القيم الفعلية قد تخزن shrinkage بالفعل داخل الأوراق فلا نضربها مرتين. نستخدم 27 score ثم softmax: p_k=exp(F_k)/sum_j exp(F_j)، وتُختار أكبر قيمة. Gradient للـmulticlass log loss بالنسبة إلى score الفئة k هو p_k-y_k في الصيغة التعليمية غير المرجحة، حيث y_k=1 للفئة الصحيحة و0 لغيرها؛ sample weights تغير مساهمة السجلات. لا نساوي raw score بالاحتمال.

### 3. تحقق حسابي من المثال المتحرك
boostDemo.ts يخزن BASE=-10 وCORRECTIONS=[8,6,6] بوحدة أعشار؛ تظهر −1.0 ثم −1.0+0.8=−0.2 ثم −0.2+0.6=+0.4 ثم +0.4+0.6=+1.0. FINAL_SCORES = BENIGN −1.0 وPORTSCAN +1.0؛ الفئة الأعلى PORTSCAN. لو طبقنا softmax على هذين الرقمين فقط ينتج exp(1)/(exp(1)+exp(-1))≈0.8808، لكن هذا احتمال المثال الرياضي الثنائي فقط، ليس ثقة X-IDS ولا نتيجة تظهر في السلايد. عبور الصفر ليس معيار هجوم في النظام الحقيقي؛ يُقارن الـ27 score. مساهمات الأشجار قد تكون موجبة أو سالبة ولا يجب أن تتحسن درجة فئة محددة في كل خطوة. المثال نفسه يصنع score BENIGN متناظرًا بالبرمجة؛ لا يفرض XGBoost متعدد الفئات هذا التناظر. DETECTED في المشهد يعني label متوقعة في المثال فقط؛ لا يثبت وقوع incident. الـdisclaimer المرئي وaccessible description يوضحان الحدود. لا يحصل fit جديد عند ظهور New Flow؛ الأشجار ثابتة ويعاد استخدامها، وإضاءة التتابع تمثل جمع مساهماتها لا إعادة تدريبها.

### 4. النموذج الحقيقي V4
ملف config وNotebook 05 cells 65،75،77،79 تثبت اختيار no_id84_sqrt8_400_d6. n_estimators=400 (boosting rounds، لا ندعي أن ملف multiclass يحتوي 400 شجرة فردية بالضبط؛ لا نستخرج عدد الأشجار من artifact)، max_depth=6، learning_rate=0.05، min_child_weight=3، subsample=0.85، colsample_bytree=0.85، gamma=0.05، reg_alpha=0.05 (L1)، reg_lambda=2 (L2)، objective=multi:softprob، tree_method=hist، random_state=42، n_jobs=6. min_child_weight هو حد مجموع Hessian في child وليس بالضرورة ثلاثة سجلات؛ gamma حد تحسن loss المطلوب للـsplit. subsample وcolsample_bytree ينظمان عينات الصفوف والأعمدة خلال boosting، لا يغيران 84 input schema النهائي. لا نخلط ذلك مع bootstrap 80% الخاص بـRF.

88 prepared inputs في baseline/API؛ 84 numeric model inputs في V4 بعد استبعاد Flow ID, Src IP, Dst IP, Timestamp (مخاطر shortcuts لا دليل أنها تشفر label مباشرة). Label هدف لا feature. sample weighting sqrt_cap8: احسب balanced weights من fit labels فقط، خذ الجذر، اقسم على المتوسط ثم cap عند 8، دون إعادة normalization بعد cap. ليست SMOTE ولا إعادة توزيع عدد الصفوف. تدريب validation داخلي fold 3، 400,000 fit و100,000 validation، مجموعات directional 5-tuple، 27 فئة في fit و24 supported في validation. أربعة candidates رتبت حسب macro F1 ثم recall؛ الاختيار V4 validation Macro F1≈87.8807% وMacro Recall≈87.2139%. best_iteration=399 (zero-based)، وصل سقف 400 ولم يختصره early stopping 30؛ refit كامل 500,000 سجل بـ400 rounds وفق config. اختبار نهائي 419,996 منفصل في workflow؛ لا نثبت outer split group-disjoint، audit cell 84 بلا نتائج محفوظة. هذه هي أدلة محفوظة لا إعادة تنفيذ.

### 5. لماذا V4 هو المتكامل
README الحالي يحدد XGBoost V4 Group-Aware كافتراضي للـAPI والدashboard يرسل xgboost. Notebook 05 cell 82 كان يوصي بالاحتفاظ بمرشح منفصل وقت التجربة؛ README الحالي يوثق التكامل اللاحق، فلا نخلط لحظتي التاريخ. API يطلب 88 حقلًا ثم يستخدم V4 المدخلات الرقمية 84، ويعرض confidence كأعلى احتمال فئة، لا شدة الهجوم أو احتمالًا معايرًا لحادث حقيقي. لا ندعي تشغيل التطبيق أو فحص binary في هذا التدقيق.

| النموذج في الاختبار المحفوظ | Accuracy | Macro F1 |
|---|---:|---:|
| Original XGBoost | 87.3037% | 63.6890% |
| XGBoost V2 | 78.2907% | 43.2409% |
| XGBoost V3 | 94.2876% | 73.6051% |
| Random Forest | 99.8993% | 81.4960% |
| XGBoost V4 | 99.9126% | 88.6905% |

V4 Macro Precision 90.9816%، Macro Recall 87.6766%، Weighted F1 99.9113%. الفرق مع RF في Macro F1 +7.1944 نقطة، Macro Recall +5.9964 نقطة. 367 خطأ من 419,996 وفق accuracy المحفوظة، لا صفر أخطاء. Infiltration (7) وWeb Attack - SQL Injection - Attempted (1) recall صفر؛ XSS Attempted recall≈70.23% على 131 سجلًا مقابل RF صفر. train 497.039s وprediction 7.8457s مقابل RF 42.927s و2.4406s في نفس final comparison؛ لا نخلط أزمنة قياسات أخرى ولا نعدها latency لكل API request. تحسين macro metrics يبرر الاختيار في benchmark الحالي، لكن RF أسرع في هذا القياس، والفرق لا يثبت السببية أو ضمان الأداء الخارجي. لا نقول V4 أفضل في كل فئة.

### 6. أسئلة المناقشة
- How is boosting different from random forest? — Boosting adds stages sequentially to reduce loss; random forest combines diverse trees trained using bagging.
- Do new trees train when a CSV is uploaded? — No; prediction reuses the trained model.
- Is +1.0 the confidence? — No; it is an illustrative raw score, not a probability.
- Why do we use 400 rounds and 84 features? — The saved training-only group-validation experiment selected that configuration by macro F1.
- Does XGBoost V4 detect every attack? — No; two supported classes had zero recall on the saved test set.
- Is it the fastest model? — Not in the saved comparison; the stronger macro metrics motivated the integrated model.

**المراجع:** [Slide](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/14-xgboost/XGBoostSlide.tsx)، [demo](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/14-xgboost/boostDemo.ts)، [Notebook 05](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/05_Model_Training.ipynb)، [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)، [metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_metadata.json)، [comparison](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_final_comparison.csv)، [reports](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_classification_reports.json)، [README/API](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md).

---

