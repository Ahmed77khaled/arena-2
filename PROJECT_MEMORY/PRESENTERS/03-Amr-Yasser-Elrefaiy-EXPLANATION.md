# عمرو الرفاعي — الشرح الشخصي | Build

**النطاق:** S14–S19. هذا ملف فهم وتدريب، لا نص للحفظ. مصدره [الشرح العلمي الكامل](../PRESENTATION_EXPLANATION.md) V3.3؛ حالة العرض الحي D83 المنشور والمتحقق منه.

**حزمة التدريب الاختيارية:** [Elrefaiy Coaching D83](ELREFAIY_COACHING_D83.md) — تدريب وفهم ومناقشة؛ لم تُقَس البروفة.

## قصتك ودورك
استلم سؤال Boosting. اشرح اختيار V4 والفرق بين الدقة الكلية وMacro F1، واعرض حدود الأخطاء ثم كيف يتحول النموذج إلى API. لا تكشف صورة الموقع أو أرقام عينة الديمو.

## تسليم القصة
سلّم للموافي سؤال كيف يستفيد المستخدم من النتيجة.

اقرأ الشرح المشترك أولًا؛ اشرح كل فقرة بأسلوبك، وراجع الاحترازات وأسئلة المناقشة. بعد الفهم استخدم [سكريبت V2](03-Amr-Yasser-Elrefaiy.md) للتدرب على الإلقاء، ثم قِس الزمن في البروفة. لا تعتبر قراءة الملف اعتمادًا للسكريبت.

## S14 — XGBoost

**مكان السلايد في القصة:** XGBoost يضيف مراحل وفق gradient/Hessian لتقليل loss مع regularization. الرسم يشرح raw scores؛ النموذج الفعلي متعدد الفئات ويستخدم 84 مدخلًا و400 boosting rounds، ولا يعيد التدريب عند التوقع.

**الربط بما بعده:** الخطوة التالية: كيف نعرف إن اختيار V4 مفيد فعلًا؟ نرجع للتقييم المحفوظ.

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

## S15 — Model Comparison

**مكان السلايد في القصة:** نتائج التقييم المحفوظة توضح قرب RF وV4 في Accuracy، لكن Macro F1 أعلى في V4: 88.69% مقابل 81.50%. نوضح اختلاف 88/84 مدخلًا وإعدادات التدريب وعدم إثبات هوية كل صف مستقلًا؛ لا ننسب الفرق للخوارزمية وحدها.

**الربط بما بعده:** الخطوة التالية: الأرقام الإجمالية لا تخبرنا أي الفئات أخطأ النموذج فيها.

### 1. ما يظهر في D81
ثلاثة نماذج وأربعة مقاييس، شارة SAVED EVALUATION، 419,996 test flows · 27 classes · DT/RF: 88 inputs · V4: 84. يظهر Macro F1 بوضوح. النتائج الحقيقية المحفوظة وليست fixtures أو إعادة تدريب جديدة.

| Model | Accuracy | Macro Precision | Macro Recall | Macro F1 |
|---|---:|---:|---:|---:|
| Decision Tree | 77.21% | 54.14% | 29.15% | 20.19% |
| Random Forest | 99.90% | 82.53% | 81.68% | 81.50% |
| XGBoost V4 | 99.91% | 90.98% | 87.68% | 88.69% |

### 2. معنى المقاييس
- Accuracy = عدد التنبؤات الصحيحة من إجمالي سجلات الاختبار. مقياس إجمالي قد يهيمن عليه أداء الفئة الأكثر شيوعًا في بيانات غير متوازنة.
- Precision لكل فئة = من السجلات التي توقعها النموذج على أنها هذه الفئة، كم سجلًا كان صحيحًا؟ Macro Precision هو المتوسط الحسابي لقيم Precision للفئات، مع وزن متساوٍ لكل فئة.
- Recall لكل فئة = من السجلات الحقيقية لهذه الفئة، كم سجلًا اكتشفه النموذج؟ Macro Recall هو المتوسط غير الموزون لقيم Recall عبر الفئات.
- F1 لكل فئة هو المتوسط التوافقي بين Precision وRecall لهذه الفئة. Macro F1 هو المتوسط الحسابي لقيم F1 للفئات؛ ليس F1 محسوبًا من Macro Precision وMacro Recall بعد المتوسط.
- Weighted average يختلف: يزن نتيجة كل فئة حسب عدد أمثلتها (support)، ولذلك قد يقترب من أداء الفئات الكبيرة. السلايد لا تعرضه حاليًا، ولا ينبغي خلطه مع Macro.

المغزى: في Multi-class Classification مع Class Imbalance، لا تكفي Accuracy وحدها. Macro metrics تعطي كل فئة وزنًا متساويًا في المتوسط؛ لكنها لا تعني أن كل فئة لها العدد نفسه من سجلات الاختبار، ولا أنها تكشف كل تفاصيل الفئات النادرة. لهذا تأتي S16 بعدها لتعرض أين تقع الأخطاء على مستوى الفئات.

### 3. تفسير المقارنة وحدودها
V4 يحقق أعلى القيم المعروضة، وأكبر فرق مهم مع RF هنا في Macro F1 (7.19 نقطة مئوية تقريبًا)، لا accuracy فقط. DT/RF من baseline report، V4 من final comparison؛ RF يتطابق في المصدرين. أعداد ودعم الفئات الـ27 متطابقة، لكن لم نثبت هوية الصفوف استقلالًا. DT/RF استخدما 88 حقلاً وV4 84، مع اختلاف إعدادات التدريب؛ لا ننسب الفرق إلى boosting وحده. اختيار إعداد V4 من inner validation، لا نقول إننا اخترنا الإعدادات من الاختبار النهائي.
 
### 4. الدليل المعتمد
[D80 savedEvaluation.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/shared/data/savedEvaluation.ts) يقرأ نتائج منفصلة عن [projectResults.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/shared/data/projectResults.ts) الذي يبقى rebuilt pending. لا بصمات split أو run جديدة مختلقة. [D81 CI](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48986197189) وD80 QA يؤكدان الأرقام المرئية. تصميم D63 التدريجي محفوظ. التفاصيل التاريخية قبل إدخال saved results موجودة في [تقرير التنفيذ](../S15_PROGRESSIVE_IMPLEMENTATION_REPORT.md) والإصدارات السابقة للمرجع.
 
### 5. أسئلة المناقشة
- Why not accuracy alone? — A majority class can dominate accuracy while rare classes are missed.
- Is macro F1 the F1 of macro precision and recall? — No, it is the mean of per-class F1.
- Why choose V4? — It has the highest saved comparison metrics and is integrated into the tested prototype. The comparison does not isolate the effect of algorithm alone.
- Is this a new run? — No. These are approved saved results; rebuilt evidence remains pending.
- Is the split identical row-by-row? — All class supports match; individual row identity was not independently verified.

## ملخص الأرقام الثابتة في أول خمس عشرة سلايد

نتائج S15 المحفوظة المعتمدة D80 في الجدول أعلاه؛ إعادة البناء D52 لا تزال معلقة.

| الرقم | التفسير الصحيح |
|---|---|
| 27 | عدد الـlabels الكلي |
| 26 | labels مرتبطة بالهجمات، منها محاولات |
| 84 | عدد المدخلات الرقمية المرتبة لـXGBoost V4 |
| 9 | مجموعات توضيحية للـ84 feature، ليست أهمية الميزات |
| 6 | الحقول المستبعدة من المدخلات المباشرة لـV4، بجانب Label |
| 88 | حقول upload/API schema، تشمل 4 context fields |
| 2,099,976 | إجمالي التدفقات في ملفات المصدر الخمسة |
| 91 | عدد أعمدة المصدر |
| 15,253 | التكرارات المحذوفة في الجدول المختار المعروض في S08 (الدليل الأصلي) |
| 1 | السجل المتعارض المحذوف في نفس المسار |
| 2,084,722 | الصفوف النهائية في مسار S08 المعتمد؛ لا تخلطها مع تقسيم V4 المحفوظ |
| 85 | 84 feature + Label في مسار S08 |
| 0 | التكرارات المحذوفة لكل ملف في فحص SentinalAI ذي 91 عمودًا |
| 10 | الخلايا الناقصة بعد هذا الفحص وقبل إعداد الميزات |
| 5 | عدد ملفات الأيام |
| 1,679,980 | حجم قسم التدريب، لا عدد صفوف fit النهائي |
| 500,000 | عدد صفوف V4 refit وفق الإعداد المحفوظ |
| 419,996 | سجلات الاختبار |
| 316,514 | actual BENIGN في مصفوفة V4 المحفوظة |
| 75.4% | نسبة BENIGN من اختبار V4 الحالي، لا accuracy |
| 75.3% | نسبة BENIGN في اختبار النسخة الأصلية (314,095 / 416,945) |
| 10/27 | عدد الفئات ذات support أقل من 20 في كلا الاختبارين |

## S16 — Confusion Matrix

**مكان السلايد في القصة:** مصفوفة 27×27 تُقرأ Actual على الصف وPredicted على العمود. 419,629 صحيحًا و367 خطأ من 419,996. الأخطاء بين فئتي Portscan وInfiltration - Portscan، وحالات recall صفر للفئات النادرة، تشرح محدودية Accuracy.

**الربط بما بعده:** الخطوة التالية: بعد معرفة أداء النموذج، نرى أي الخصائص ارتبطت بتحسن أكبر في دالة الخسارة عند الانقسامات وفق Gain (لا تكرار الاستخدام).

### 1. الهدف وما يظهر في السلايد
بعد مقارنة النماذج في S15، نسأل: النموذج بيغلط في أنهي فئات؟ يسار السلايد المصفوفة، ويمينها Correct vs. incorrect، Largest confusions، Low recall & class support. الخلاصة: Look beyond overall accuracy. Check which classes are missed. النسخة D81 تعرض المصفوفة المحفوظة الحقيقية لـV4 بشارة SAVED V4 · 419,996 FLOWS. D52 rebuilt منفصل ومعلق.

### 2. قراءة المصفوفة
Actual Class هي الفئة الحقيقية (الصف)، Predicted Class توقع النموذج (العمود). 27 فئة تعني 27×27 = 729 خانة. كل خانة عدد flows من فئة الصف صنّفها النموذج كفئة العمود. القطر الرئيسي توقع صحيح، وخارجه خطأ في تحديد الفئة. مجموع الصف هو support الحقيقي، ومجموع العمود عدد توقعات الفئة. Accuracy = مجموع القطر ÷ إجمالي الخانات. لكل فئة Recall = TP/(TP+FN) = القطر ÷ مجموع الصف؛ Precision = TP/(TP+FP) = القطر ÷ مجموع العمود. F1 = 2PR/(P+R) إذا كان المقام موجبًا، وMacro F1 متوسط F1 للفئات بالتساوي. لو support صفر، recall غير معرّف، وليس دليل فشل. عند حساب المتوسط نوضح سياسة zero_division.

### 3. نتائج V4 المحفوظة المعروضة
أعدنا حساب المصفوفة: 419,996 flow منها 419,629 صحيحة و367 خطأ؛ Accuracy 99.9126% وMacro F1 88.6905%. كل المقاييس لكل الفئات الـ27 طابقت التقرير المحفوظ. BENIGN: 316,501 صحيحة من 316,514. Portscan: 142 صُنفت Infiltration - Portscan، و100 في الاتجاه العكسي؛ و36 من Web Attack - XSS - Attempted إلى Web Attack - Brute Force - Attempted. الخطأ في نوع الهجوم لا يعني بالضرورة أن الهجوم صُنف benign. لكن جميع حالات Infiltration السبع صُنفت BENIGN، فـRecall = 0/7. وWeb Attack - SQL Injection - Attempted لها حالة واحدة لم تُصنّف صحيحًا (0/1). لذلك نحتاج support إلى جانب recall، وحالة واحدة تؤثر كثيرًا على النسبة في الفئة النادرة. لا نعمم أداء الاختبار على شبكة حقيقية.

### 4. التصميم والحدود
التركوازي للقطر والبرتقالي للأخطاء، ودليل قراءة تدريجي مع معرّفات للفئات. اللون يساعد على قراءة النمط وليس عددًا مطلقًا، والأعداد في بطاقات الخطأ والـtooltip. D64 يحافظ على التخطيط؛ D80 أدخل المصفوفة المحفوظة 27×27 بعد إعادة جمع 729 خانة ومطابقة المقاييس وتقارير الفئات. الاختبارات واللقطات النهائية اجتازت QA؛ نصوص الهاتف الثانوية صغيرة والبروجكتور الحقيقي لم يختبر. لا ندّعي أن المقاييس من إعادة بناء جديدة أو شبكة مستقلة.

### 5. أسئلة المناقشة
- لماذا accuracy العالية لا تكفي؟ لأن الفئات الكبيرة قد تخفي ضعف الفئات النادرة.
- لماذا القطر صحيح؟ لأن actual = predicted.
- الفرق بين recall وprecision؟ الأول يعتمد على الصف الحقيقي والثاني على العمود المتوقع.
- هل كل خطأ بين نوعين من الهجوم يعني فشل اكتشاف الهجوم؟ لا، قد يكون اكتُشف كهجوم مع خطأ في النوع.
- هل الأرقام المذكورة معتمدة للعرض؟ نعم، كدليل محفوظ معتمد D80؛ ليست نتائج rebuilt جديدة.

[تقرير التدقيق ومصادر المصفوفة](../S16_CONFUSION_MATRIX_AUDIT.md).


## S17 — Feature Importance

**مكان السلايد في القصة:** أعلى الميزات حسب normalized Gain تبدأ بـRST Flag Count (18.32%). أعلى أربع تمثل 43.33% من مجموع Gain قبل تقريب النسب. لا يعني ذلك أن الميزة تفسر كل توقع أو أن لها سببًا مباشرًا للهجوم.

**الربط بما بعده:** الخطوة التالية: كيف ننقل النموذج المتدرب من ملف بحث إلى نظام قابل للاستخدام؟

### 1. الهدف وما يظهر
بعد S16 الذي يوضح أين يخطئ النموذج، يسأل S17: ما المدخلات التي يستخدمها XGBoost بقوة أكبر على مستوى النموذج كله؟ التصميم المعتمد بصريًا هو B+C: حركة توضيحية → تحليل الموديل → أربع خانات ترتيب. الأنيميشن تخطيطي وليس inference لتدفق واحد.

### 2. المعنى العلمي
Feature Importance ليست Feature Selection. في S09 جهزنا الـ84 مدخلًا قبل التدريب؛ هنا نقيس الأهمية داخل الأشجار بعد التدريب. Gain هو متوسط التحسن في دالة الهدف للانقسامات التي استخدمت الميزة. Split count هو عدد مرات استخدامها، وTotal gain هو مجموع التحسن؛ ليست مقاييس متبادلة. يجب تسمية الطريقة والمقام بوضوح.

### 3. دليل V4 المحفوظ الذي تم التحقق من ملفاته
الـZIP المستلم يحتوي JSON وCSV وreport وscript وlogs وprovenance. تم فحص CRC وجميع 11 checksum، ومطابقة 168 صف CSV مع JSON دون اختلاف. كل طريقة تحتوي 84 ميزة مرتبة وفريدة، و88 حقلًا في API schema، أربعة منها سياقية لا تدخل ضمن الـ84: Flow ID وSrc IP وDst IP وTimestamp. ملف V4 المحفوظ هو XGBClassifier/gbtree، 400 boosting rounds و27 classes. Notebook 05 cell 84 (zero-based) ما زالت غير منفذة ولا تملك output؛ الأرقام أدناه استخرجها Codex من الموديل المحفوظ مباشرة دون تدريب أو تشغيل الـnotebook أو قراءة dataset.

| Rank | Feature | Normalized booster gain share |
|---:|---|---:|
| 1 | RST Flag Count | 18.3175% |
| 2 | Packet Length Variance | 8.6991% |
| 3 | Bwd Packet Length Max | 8.3311% |
| 4 | Packet Length Min | 7.9861% |

أعلى أربع ميزات تمثل معًا **43.3339%** من مجموع درجات الـGain للـ84 مدخلًا، وأعلى 20 تمثل **82.3652%**. المقام يشمل كل الـ84، وليس أعلى أربع فقط. مجموع النسب الدقيقة قبل التقريب 43.3338778399%. قد يظهر مجموع القيم المطبوعة لأربع منازل 43.3338% بسبب تقريب كل صف منفردًا؛ المجموع المحسوب قبل التقريب يساوي 43.3339%.

الـestimator كان مضبوطًا على `importance_type=None`، لكن التتبع الفعلي لخاصية `feature_importances_` أثبت أنها طلبت `gain`. تمت مقارنة ذلك مستقلًا مع `Booster.get_score(importance_type="gain")`: أكبر فرق بين المتجهين بعد التطبيع 4.8609e-09، والفرق عند مقارنة قيمة estimator مباشرة بحصة booster 1.4545e-08؛ المقارنة اجتازت allclose. الطريقتان أعطتا نفس ترتيب أعلى 20.

أربع ميزات حصلت على Gain يساوي صفرًا: Bwd URG Flags وCWR Flag Count وECE Flag Count وSubflow Bwd Packets. الـbooster أعاد 80 اسمًا فقط، وتم إكمال الأربعة غير الموجودين بصفر في ترتيب المدخلات الموثق. الصفر لا يثبت أن حذف الميزة آمن أو بلا تأثير.

### 4. حدود التفسير والتوثيق
هذه أهمية عالمية وصفية للموديل التاريخي المحفوظ، وليست نسبة من Accuracy أو احتمالية هجوم أو مساهمة سببية، ولا تفسر قرارًا منفردًا. الميزات المترابطة قد تتشارك الأهمية. GitHub أكد commit وtree المثبتين وكل عشرة Git blob IDs وأحجامها؛ الـcommit غير موقّع. الـZIP لا يحتوي بايتات الموديل نفسه، لذلك تمت مراجعة سجل الاستخراج والكود وملفات النتائج ومطابقتها، لكن لم يُعاد تحميل الموديل أو إعادة حساب SHA-256 الخاص ببايتاته في هذه المراجعة. كما يحتوي الأرشيف على live-marker-after فقط، لا before marker؛ لذلك لا يثبت الأرشيف وحده المقارنة قبل/بعد. [تقرير التدقيق الكامل وSHA256](../S17_V4_IMPORTANCE_EVIDENCE_RECEIPT.md).

### 5. حالة العرض
تم اعتماد D-65: الحفاظ على B+C مع توضيح طريقة Gain وعرض نتائج V4 التاريخية في S17 فقط. المرشح المعزول يقرأ درجات الـ84 من ملف منفصل عن rebuilt manifest (الذي يظل Pending). يعرض XGBoost V4 · saved model مع شارة HISTORICAL V4، وAverage split gain · share across all 84 inputs، وأعلى أربع نسب 18.32% و8.70% و8.33% و7.99%. لا تعتبر هذه المقاييس نتائج إعادة تدريب أو اعتمادًا لباقي السلايدات. تم تعديل مصدر S17 فقط وإضافة اختبارات؛ CI 48934598477 اكتمل بنجاح: البناء، 124/124 اختبارًا أساسيًا، 136/136 موسعًا، 8/8 حالات Chromium، بدون أخطاء متصفح. تمت مراجعة 12 لقطة نهائية وملء الشاشة؛ الأسماء والنسب ظاهرة دون تداخل، مع ملاحظة صغر بعض النصوص على الهاتف. أقل مسافة قبل التذييل 5.328125 CSS px. لم يتم اختبار بروجكتور فعلي أو وضع الهاتف الرأسي. نُشرت نسخة S17 المعزولة 3b8ee9e على الرابط الثابت وتحققنا من 130 ملفًا و4/4 حالات Chromium حيّة، دون نشر تغييرات S15/S16. [تقرير التحقق](../S17_SAVED_V4_VERIFICATION_REPORT.md).

### 6. أسئلة للفهم
- هل 43.33% تعني أن أعلى أربع ميزات تفسر 43.33% من دقة الموديل؟ لا؛ هي حصة من مجموع درجات Gain.
- هل Gain يشرح لماذا صنّف النموذج تدفقًا بعينه؟ لا؛ هذا ترتيب عالمي.
- هل الصفر يعني حذف الميزة دون تأثير؟ لا؛ يحتاج تجربة حذف/إعادة تقييم مستقلة.
- هل أُعيد تدريب الموديل؟ لا؛ القراءة من V4 المحفوظ فقط.



## S18 — Model Integration

**مكان السلايد في القصة:** نحفظ نموذج V4 وأدوات المعالجة وLabel Encoder والإعدادات. وقت التوقع ينتقي adapter الـ84 مدخلًا من 88 حقلًا ويعيد اسم الفئة من 27. Train once تعني إعادة الاستخدام لا استحالة إعادة التدريب مستقبلًا.

**الربط بما بعده:** الخطوة التالية: كيف تتواصل الواجهة مع هذا المحرك دون أن تعرف تفاصيل التدريب؟

### 1. الفكرة
التدريب Offline، وبعده النظام بيحفظ الموديل والأدوات المطلوبة لإعادة استخدامه. في التطبيق، الـbackend يحمل الملفات عند Startup؛ كل طلب توقع لا يعيد التدريب.

### 2. ماذا يحفظ المشروع؟
XGBoost V4 Group-Aware (ملف joblib للموديل)، preprocessing adapter (joblib يحتوي قواعد معالجة محفوظة)، label encoder (joblib يحول رقم الفئة إلى اسمها)، وملفا JSON للـconfig والـmetadata. الصندوق في السلايد رمز تعليمي وليس ملفًا فعليًا واحدًا.

### 3. كيف تتم عملية التوقع؟
الـAPI يقبل 88 حقلًا بأسمائها الدقيقة؛ الـV4 adapter يعالج القيم بنفس الأدوات المحفوظة ويختار 84 مدخلًا رقميًا مرتبة، مستبعدًا Flow ID وSrc IP وDst IP وTimestamp من مدخلات V4. الموديل يحدد رقم الفئة، والـlabel encoder يرجع اسمها من 27 فئة. Confidence هو أكبر احتمال فئة من predict_proba، وليس شدة الهجوم أو ضمان حدوثه. Random Forest وDecision Tree محفوظان كخيارات API أخرى، لكن xgboost الافتراضي يشير لـV4.

### 4. معنى السلايد
Train once. Reuse for new predictions. المقصود عدم إعادة التدريب مع كل طلب، وليس منع إعادة تدريب الموديل مستقبلًا. السلايد تمهد لـS19 (كيف يخدم التطبيق التوقعات).

### 5. الدليل وحدوده
النسخة المنشورة D81 تحافظ على الصندوق والـhinge وتوضح الأدوار الثلاثة ومسار 88→84→decoded label (27 فئة)، وشارة Saved V4 · Local runtime tested. الكود المثبت SentinalAI 9d825580؛ تم تشغيل اختبارات API الثمانية بنجاح، وتشغيل عينة normal 100 وعينة مختلطة 50 محليًا في CI (48947143263/48947823767). لا إعادة تدريب أو ضمان خدمة عامة. [التدقيق](../S18_MODEL_INTEGRATION_AUDIT.md).


## S19 — API Integration

**مكان السلايد في القصة:** React يقرأ CSV ويرسل JSON لكل flow إلى POST /predict في FastAPI. الـbackend يتحقق ويجهز المدخلات ويعيد label وconfidence. الثقة أكبر احتمال فئة وليست دقة عامة أو severity، والاختبارات محلية.

**الربط بما بعده:** جسر الفصل الثالث إلى الرابع: أصبح لدينا محرك وخدمة توقع، فكيف يرى المستخدم أثرهما؟

### 1. الفكرة
S18 شرح إزاي بنحفظ الموديل ونستخدمه من غير تدريب مع كل طلب. S19 يشرح التواصل بين واجهة React والـFastAPI backend وخدمة التوقع.

### 2. مسار التطبيق الحقيقي
المستخدم يختار CSV لتدفقات الشبكة. React يقرأ الملف محليًا، يراجع أسماء الأعمدة المطلوبة (88) ويرفض المكرر والناقص والزائد، ويستبعد Label لو موجود؛ كل صف يتحول إلى JSON داخل features ويُرسل مستقلًا باستخدام POST /predict مع model: xgboost. ممكن لحد أربعة workers يرسلوا الطلبات بالتوازي، والنتائج محفوظة بترتيب الصفوف. الملف نفسه لا يُرسل كملف كامل، لكن بيانات الصفوف تُرسل للـbackend؛ فلا نقول إن البيانات لا تغادر المتصفح.

FastAPI يتحقق من شكل الطلب ويفوض ModelService للتحقق من أسماء الحقول وأنواعها وتجهيز 84 feature رقمية مرتبة باستخدام الـadapter المحفوظ. XGBoost V4 يعمل inference، والـLabel Encoder يحول رقم الفئة إلى الاسم. الاستجابة الناجحة لموديل واحد تحتوي model, prediction, confidence, confidence_percent, comparisons (null). الواجهة تعرض اسم الفئة والثقة وتجمع النتائج في dashboard. الـAPI يدعم RF وDT وall، لكن مسار واجهة التطبيق الحالي يرسل xgboost صراحة.

### 3. Health والأخطاء
GET /health يفحص readiness وتستعلم الواجهة كل 15 ثانية. الكود يرجع 200 لو ready و503 لو غير جاهز؛ أخطاء شكل الطلب أو ValueError ترجع 422، وArtifactError يرجع 503. ده وصف الكود، مش إثبات كل حالات الفشل. الطلب الواحد الناجح يرجع توقع واحد في مسار V4، لكن اختيار all يرجع comparisons، والطلب الخاطئ قد لا يرجع توقعًا. Confidence أكبر احتمال فئة من predict_proba؛ مش Accuracy أو Severity أو ضمان وقوع هجوم. التحليل للـCSV، لا live packet capture أو منع تلقائي للهجمات.

### 4. السلايد والتصميم
D81 يعرض React Frontend → POST /predict → 84 ordered features → XGBoost V4 → JSON response → label + confidence، وشارة Saved V4 · Local API tested. التوقيت البصري توضيحي وليس latency. التكامل مع S18 واضح: ملفات محفوظة أولًا ثم عقد التواصل.

### 5. أسئلة للفهم
- هل بنرفع ملف CSV كامل في طلب واحد؟ لا، كل flow يُرسل كـJSON مستقل.
- لماذا 88 وليس 84 عند الـAPI؟ 88 حقل مطلوب في عقد الإدخال، و84 فقط تدخل V4 بعد التجهيز.
- هل الـAPI يشغل XGBoost فقط؟ يدعم خيارات أخرى، لكن الواجهة الحالية تختار V4.
- هل 95% confidence تعني 95% accuracy؟ لا، المثال افتراضي والثقة تخص التوقع، ليست مقياس تقييم عام أو شدة.
- هل تم تشغيل الـAPI والتحقق من الرد؟ نعم في CI المحلي: 8/8 اختبارات و100/100 + 50/50 HTTP 200؛ لم نثبت production readiness أو زمنًا مضمونًا. [التدقيق](../S19_API_INTEGRATION_AUDIT.md).
