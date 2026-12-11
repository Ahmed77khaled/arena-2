# S13 scientific audit — 2026-12-11

## 2026-12-11 — S13 scientific audit completed; master v0.9
User says continue/document; retain S13 as scientifically sound. Exact S13 source and saved Notebook 05 cell 27 verified previously: 100 trees, depth cap 24, Gini, bootstrap 0.8, sqrt features, balanced_subsample; five fixed demo votes 3/5 BENIGN explicitly distinguished from actual averaging class probabilities. RF saved accuracy 99.8993%, macro F1 81.4960%, macro recall 81.6802%, four supported labels zero recall; V4 macro F1 88.6905%, gain 7.1944 pp. Historical RF 99.65% separate. No slide source changes needed. [S13 audit](S13_RANDOM_FOREST_AUDIT.md), master v0.9. Rechecked live source/host/Main/scientific refs unchanged; concurrent Codex S10 preflight log preserved. No retraining, build, browser or publish. S11 candidate QA still pending. Next S14 read-only on current continuation; Notion sync before audit.

## S13 — Random Forest

### 1. ما يظهر ولماذا
Many Trees. One Decision. السلايد تنقلنا من شجرة واحدة في S12 إلى Ensemble من أشجار متعددة. خمسة أشجار مرسومة تتلقى نفس Network Flow عند التنبؤ، ثم تظهر خمس نتائج تعليمية: BENIGN, ATTACK, BENIGN, ATTACK, BENIGN؛ النتيجة 3/5 BENIGN. هذا مثال برمجي ثابت في randomForestDemo.ts، وليس تشغيل النموذج الحقيقي أو عدد أشجاره أو درجات ثقته. ATTACK اختصار تعليمي لا يمثل label واحدة ضمن الـ27. الشريحة تنبه صراحة: Toy votes; actual RF averages class probabilities. السؤال الأخير يمهد للـBoosting في S14.

### 2. آلية التعلم
Random Forest أسلوب Bagging: تدريب عدد من أشجار القرار على عينات bootstrap مسحوبة مع الإرجاع من بيانات التدريب؛ لهذا قد يتكرر سجل داخل عينة وتغيب سجلات أخرى. عند كل split يُنظر إلى مجموعة عشوائية من الميزات بدلا من كل الميزات (مع تفاصيل البحث الداخلي للمكتبة). يقلل ذلك ترابط أخطاء الأشجار. دمج أشجار مختلفة قد يقلل variance وعدم الاستقرار مقارنة بشجرة واحدة، لكنه لا يضمن عدم overfitting أو النجاح خارج التوزيع. عند inference يأخذ كل شجر نفس سجل الميزات؛ لا نسحب bootstrap جديدًا عند التنبؤ. استقلال تدريب الأشجار نسبي، إذ تعتمد على نفس مصدر التدريب؛ ليس استقلالًا إحصائيًا مطلقًا.

### 3. التصويت التوضيحي مقابل التنفيذ
في RandomForestClassifier من scikit-learn، احتمالات الفئات لكل شجرة مشتقة من توزيع الفئات (المرجح عند استخدام الأوزان) في leaf الذي وصل إليه السجل. يُحسب متوسط متجه الاحتمالات على الأشجار ثم تختار الفئة الأعلى. مثال تعليمي ثنائي: ثلاث أشجار تعطي BENIGN احتمال 0.51 وشجرتان تعطيانه 0.05؛ أغلبية labels ثلاثة من خمسة BENIGN، لكن متوسط احتمال BENIGN = (3×0.51+2×0.05)/5 = 0.326؛ النموذج المبني على المتوسط يختار ATTACK في هذا المثال. لذلك 3/5 في الرسم لا تعني ثقة 60% ولا ناتجًا حقيقيًا. النموذج الحقيقي multi-class: 27 احتمالًا، لا فئتان فقط.

### 4. إعدادات المشروع الموثقة
SentinalAI Notebook 05 cell index 27 يعرض جدول معاملات Random Forest المحفوظ: n_estimators=100، max_depth=24، min_samples_leaf=2، min_samples_split=2، criterion=gini، bootstrap=True، max_samples=0.8، max_features=sqrt، class_weight=balanced_subsample، random_state=42، n_jobs=-1، oob_score=False. وفق metadata مسار baseline يستعمل 500,000 سجل تدريب و88 prepared inputs و419,996 اختبارًا. تعني max_samples=0.8 نحو 400,000 سحب مع الإرجاع لكل شجرة من الـ500k، وليس 400k سجلات فريدة ولا تقسيم V4 الداخلي 400k/100k. sqrt(88)≈9.38، عادة 9 ميزات مرشحة في split؛ ليس اختيارًا ثابتًا لتسع ميزات للنموذج كله. balanced_subsample يعيد حساب أوزان الفئات حسب bootstrap لكل شجرة؛ ليس oversampling متوازنًا ولا ضمانًا لرصد كل هجوم نادر. max_depth حد أقصى وليس عمق كل شجرة فعليًا. لا ندعي استخراج معاملات من binary أو إعادة التدريب. التجربة الأصلية المختلفة في Notebook 01 cells 44 و47: 100 شجرة وmax_depth=20 وmin_samples_leaf=2 وbalanced_subsample، accuracy محفوظة 99.65%، وليست نتيجة SentinalAI الحالية.

### 5. النتائج ولماذا لا تكفي accuracy
من ملفات baseline المحفوظة، لا من الرسم: Accuracy 99.8992847551%، Macro Precision 82.5308%، Macro Recall 81.6802%، Macro F1 81.4960%، Weighted F1 99.8853%، training time 42.9272s؛ prediction time 2.9223s في model_comparison.csv، و2.4406s في final_comparison (قياسان منفصلان لا نخلطهما ولا نعدهما زمن سجل واحد أو SLA). مقارنة DT الحالي: Macro F1 20.1878%؛ تحسن RF نحو 61.31 نقطة مئوية. مقارنة V4: accuracy 99.9126% مقابل 99.8993% (فرق 0.01333 نقطة)، Macro F1 88.6905% مقابل 81.4960% (فرق 7.1944 نقطة)، Macro Recall 87.6766% مقابل 81.6802%. كلاهما على 419,996 سجلًا وفق الملفات؛ من accuracy نعيد حساب 423 خطأ RF و367 خطأ V4، وليس إثباتًا لفرق ذي دلالة إحصائية. لا ننسب الفرق إلى الخوارزمية وحدها لاختلاف الإعدادات والمدخلات.

أربع labels ذات support>0 وrecall=0 في RF: Infiltration (7)، Web Attack - SQL Injection (3)، Web Attack - SQL Injection - Attempted (1)، Web Attack - XSS - Attempted (131). Heartbleed: recall=0.5 على سجلين. BENIGN: support=316,514، recall≈99.9972%. لا نساوي accuracy العالية باكتشاف كل الأنواع؛ فئة XSS Attempted ليست من الفئات العشر ذات أقل من 20 سجلًا. لا تثبت النتائج تعميمًا خارجيًا ولا استقلال المجموعات في outer test.

### 6. المزايا والقيود
More stable; less overfitting, typically: تجميع الأشجار يقلل variance غالبًا. Less interpretable; more computation: تتبع سبب التنبؤ عبر 100 شجرة أصعب من واحدة، وتزداد الكلفة عادة؛ القياسات الفعلية لـDT/RF تؤيد زيادة زمن التدريب والتنبؤ في هذه التجربة فقط. لا نعد RF دائمًا أبطأ من كل خوارزمية. لا تعني feature importance علاقة سببية. سؤال النهاية يمهد لتعلم الأشجار بالتتابع في Boosting بدل تجميع أشجار bagging.

### 7. أسئلة فهم
- Why use random forests? — To combine diverse trees and typically reduce variance.
- Are the five trees our actual forest? — No. Our saved configuration has 100 trees; the five votes are illustrative.
- How does the classifier predict? — It averages class probabilities across trees and selects the highest.
- Does 99.90% accuracy mean all attacks are detected? — No. Four supported classes have zero recall in the saved RF report.
- Why balanced_subsample? — It adjusts class weights within each bootstrap sample; it does not guarantee equal recall.
- Why compare with V4? — V4 has higher macro F1 on the saved test results, although the accuracy difference is small.

**المراجع:** [Slide](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/13-random-forest/RandomForestSlide.tsx)، [SVG](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/13-random-forest/RandomForestViz.tsx)، [demo](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/13-random-forest/randomForestDemo.ts)، [Notebook 05](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/05_Model_Training.ipynb)، [metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)، [baseline results](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/model_comparison.csv)، [training](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_results.csv)، [classification reports](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/classification_reports.json)، [V4 comparison](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_final_comparison.csv)، [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)، [scikit-learn classifier reference](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html).

---

Scope: source read-only; saved notebook outputs and CSV/JSON only. No artifact deserialization, new training, build, browser or deployment. User continuation interpreted as retaining existing S13. Previous S01–S12 sections preserved.
