# أحمد خالد الفلاح — الشرح الشخصي | Learn

**النطاق:** S07–S13. هذا ملف فهم وتدريب، لا نص للحفظ. مصدره [الشرح العلمي الكامل](../PRESENTATION_EXPLANATION.md) V3.3؛ حالة العرض الحي D83 المنشور والمتحقق منه.

## قصتك ودورك
استلم سؤال أمثلة التعلم من عبد الرحمن. وضّح ليه كل خطوة في البيانات لازمة، وافصل مسار التنظيف الأصلي عن تدريب V4 المحفوظ. اشرح Decision Tree ثم RF كتمهيد.

**تدريب عملي اختياري:** [Presenter Coaching — S07–13](AHMED_COACHING_D83.md)، بعد فهم الشرح المشترك.

## تسليم القصة
سلّم للرفاعي الفرق بين تجميع الأشجار وبنائها بالتتابع.

اقرأ الشرح المشترك أولًا؛ اشرح كل فقرة بأسلوبك، وراجع الاحترازات وأسئلة المناقشة. بعد الفهم استخدم [سكريبت V2](02-Ahmed-Khaled-Elfalah.md) للتدرب على الإلقاء، ثم قِس الزمن في البروفة. لا تعتبر قراءة الملف اعتمادًا للسكريبت.

## S07 — Dataset Overview

**مكان السلايد في القصة:** بيانات CIC-IDS2017 هي نقطة البداية: خمسة ملفات، 2,099,976 سجل flow، و91 عمود في المصدر. نعرف شكل الصف والـLabel قبل ما نناقش تنظيفه.

**الربط بما بعده:** الخطوة التالية: البيانات الموجودة ليست بالضرورة بيانات جاهزة للـfit.

### 1. الهدف وما يظهر في السلايد
ينقلنا السلايد من System Architecture إلى الأساس الذي بُني عليه التعلم: **DATA FOUNDATION / Dataset Overview**. تظهر ثلاث بطاقات: TOTAL NETWORK FLOWS — **2,099,976**؛ TOTAL COLUMNS — **91**؛ DATASET FILES — **5**. ويعرض الرسم عدد التدفقات من Monday إلى Friday مع عد تصاعدي. كل الأرقام متطابقة مع المخرجات المحفوظة. النص المنشور هو “Traffic records from the CIC-IDS2017 flow dataset”؛ لا ندّعي نسخة Enhanced بعينها.

### 2. ما هي Dataset ولماذا نحتاجها؟
هي مجموعة أمثلة منظمة يستطيع نموذج Supervised Learning التعلم منها. كل صف عندنا يمثل **Network Flow Record**: ملخص قياسات تدفق شبكي، وليس packet واحدة أو جهازًا واحدًا أو هجومًا مؤكدًا. يمثل التدفق حركة اتصال بين طرفين، وتصفه معلومات مثل البروتوكول والـports، المدة، عدد الحزم في الاتجاهين وأحجامها والفترات الزمنية بينها. هذه القياسات توفر للنموذج مؤشرات عن نمط السلوك، أما Label فهو الفئة المسجلة التي يحاول النموذج تعلم توقعها. 2.1 مليون تدفق لا تعني 2.1 مليون هجوم.

CIC-IDS2017 مجموعة بيانات مرجعية لدراسة أنظمة كشف التسلل. المستودع يوثق خمسة ملفات CSV في مجلد CIC-IDS2017. لا ندعي أننا جمعنا الحركة بأنفسنا، أو أنها تسجيل حديث لشبكة إنتاج، أو أن جميع نسخ CIC-IDS2017 لها هذه الأعداد بالضرورة.

### 3. التحقق من الرسم والأعداد
من المخرجات المحفوظة لـNotebook 02_Data_Cleaning (خلية الفهرس 10 للتنفيذ و12 للملخص، بدءًا من صفر):

| اليوم | عدد التدفقات | النسبة من الإجمالي (محسوبة) |
|---|---:|---:|
| Monday | 371,624 | 17.70% |
| Tuesday | 322,078 | 15.34% |
| Wednesday | 496,641 | 23.65% |
| Thursday | 362,076 | 17.24% |
| Friday | 547,557 | 26.07% |
| **Total** | **2,099,976** | **100%** |

جمع الأعداد يعطي 2,099,976 بالضبط. الجمعة أكبر ملف والثلاثاء أصغر ملف. النسب تعبر عن حجم السجلات لكل يوم، لا نسبة الهجمات. ارتفاع الأعمدة في الكود يتناسب مع عدد السجلات نسبةً لأكبر ملف (547,557). العد التصاعدي مجرد أسلوب عرض للأرقام المحفوظة وليس جمعًا حيًا لحركة الشبكة. الحجم الكبير لا يثبت وحده جودة النموذج أو تمثيل كل الأنماط.

### 4. الفرق بين 91 و88 و84
Notebook 02 يؤكد وجود 91 عمودًا في كل ملف قبل وبعد التنظيف المسجل. فحص الأنواع في عينة Notebook 03 يظهر 86 عمودًا رقميًا و5 غير رقمية، ولكن ليست كلها features للنموذج.

| العدد | المعنى |
|---|---|
| 91 | إجمالي أعمدة المصدر بما فيها القياسات والمعرّفات والـLabel وبيانات سياقية ومتعلقة بالتصنيف |
| 88 | حقول الإدخال المحفوظة في schema بعد فصل Label واستبعاد id وAttempted Category (اسم المصدر Attempted Cat) |
| 84 | المدخلات الرقمية المرتبة التي يستخدمها XGBoost V4 |
| 4 | Flow ID، Src IP، Dst IP، Timestamp: حقول سياقية في الـAPI وليست مدخلات V4 |
| 27 | عدد فئات Label، منها BENIGN و26 label مرتبطة بالهجمات والمحاولات |

91 − 3 = 88؛ 88 − 4 = 84. إزالة المعرّفات والمعلومات المرتبطة بالتصنيف تساعد على تقليل خطر تسرب المعلومات، ولا تثبت القضاء على جميع أشكال leakage.

### 5. مثال تعليمي
تخيل صفًا فيه Protocol وFlow Duration وTotal Fwd Packet وTotal Bwd packets وFlow Bytes/s بالإضافة إلى Label. قد يحتوي مثال افتراضي على 30 حزمة في الاتجاه الأمامي و10 في العكسي ومدة ثانية واحدة. النموذج يتعلم العلاقة بين أنماط القياسات والفئات من أمثلة كثيرة، وليس من قاعدة أن كثرة الحزم وحدها تعني هجومًا. المثال ليس سجلًا حقيقيًا أو نتيجة تجربة. أثناء الاستخدام الفعلي لا نطلب Label لأننا نريد توقعه.

### 6. العلاقة بالتدريب والتقييم
Notebook 03 يحصي 1,582,566 BENIGN من إجمالي 2,099,976 (75.361147%) والباقي 517,410 ضمن 26 label مرتبطة بالهجمات. أصغر فئة في المخرجات فيها 5 سجلات فقط؛ وهذا يمهد لمشكلة Class Imbalance. نسبة S04 تخص مجموعة الاختبار تحديدًا (316,514 / 419,996)، وليست نفس المقام.

Notebook 04 وfeature_metadata.json يوثقان stratified split بنسبة اختبار 20%: 1,679,980 سجلًا في قسم التدريب و419,996 في الاختبار. **قسم التدريب ليس عدد الصفوف التي دخلت fit النهائي بالضرورة.** training_metadata.json يسجل actual_training_rows = 500,000، وV4 config يسجل refit_training_rows = 500,000 وvalidation_fit_rows = 400,000 وvalidation_rows = 100,000. لذلك نقول إن قسم التدريب يحتوي نحو 1.68 مليون سجل، بينما إعادة تدريب V4 النهائية وفق الإعداد المحفوظ استخدمت 500 ألف صف، ولا نقول إنه تدرب على كامل البيانات.

### 7. حدود التحقق
تمت مطابقة جميع الأعداد المعروضة مع مخرجات notebooks والـmetadata وإعادة جمع الأعداد وحساب النسب. ملفات CSV الأصلية الكبيرة ليست موجودة في شجرة Git المقروءة؛ لم نعد تشغيل notebooks أو نعد حساب الصفوف من الملفات الخام أو ندرّب النموذج. لا اختبار جديد للتطبيق أو ادعاء أداء على شبكة حقيقية. لا حاجة لتغيير الأرقام؛ التسمية العامة المعتمدة مطبقة منذ D78 ومحفوظة في D81.

### 8. أسئلة الفهم
- **What is the dataset size?** — 2,099,976 flow records across five CSV files.
- **Are these individual packets or attacks?** — No; they are summarized flow records, including benign and attack-related labels.
- **Which day has the most records?** — Friday, 547,557. That does not establish which day has most attacks.
- **Why 91 columns but 84 model inputs?** — Raw columns include target and metadata; V4 uses 84 numeric inputs and the API schema contains 88 fields.
- **Did you train on 2.1 million rows?** — No. That is the dataset total. The train partition has 1,679,980 rows; the saved V4 refit configuration reports 500,000 rows.
- **Does a large dataset guarantee detection quality?** — No; class imbalance, leakage risk and differences in unseen traffic matter.
- **What comes next?** — Data preprocessing, to prepare records for feature preparation and model evaluation.

**المراجع:** [DatasetSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/d0afa2810445f45cc42fe69fa5fb633cdfe89e33/src/slides/07-dataset/DatasetSlide.tsx)؛ [Notebook 01](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/01_Data_Inspection.ipynb)؛ [Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb)؛ [Notebook 03](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/03_EDA.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [feature metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [training metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S07 audit](../S07_DATASET_AUDIT.md).

---

## S08 — Data Preprocessing

**مكان السلايد في القصة:** في مسار التنظيف الأصلي D59 عالجنا القيم غير الصالحة والتكرار والتعارض؛ الناتج الموثق 2,084,722 صفًا و85 عمودًا بعد إزالة 15,253 مكررًا وسجل متعارض. هذا مسار أصلي منفصل عن تقسيم V4 المحفوظ.

**الربط بما بعده:** الخطوة التالية: بعد فهم التنظيف، أي حقول تدخل النموذج وأي حقول تبقى سياقًا أو هدفًا؟

**الحالة: D59 يحفظ الأرقام الأصلية؛ D78/D81 يوضحان أنها ORIGINAL CLEANED DATASET.** في 11 ديسمبر 2026 أكد المستخدم بعد الرجوع لزميله المسؤول عن البيانات أن حذف التكرارات والسجل المتعارض تم بالفعل، واعتمد عرض مجموعة البيانات بعد إسقاط المعرّفات وتنظيفها: 2,084,722 سجلًا و85 عمودًا (84 feature + Label). هذه الأرقام لها دليل مباشر في Notebook النسخة الأصلية، لكن لا توجد حتى الآن مخرجات جديدة في SentinalAI تثبت إعادة تنفيذ الخطوة أو استخدام نفس الصفوف في V4. يجب إبقاء الفرق واضحًا، وعدم خلط مقامات التقييم.

### 1. هدف السلايد
بعد التعرف على حجم المصدر في S07، نوضح كيف نحول البيانات الخام إلى جدول منظم للتحليل والتعلم. توحيد أسماء الأعمدة، معالجة القيم غير الصالحة والناقصة، استبعاد المعرّفات غير المناسبة، إزالة التكرارات، ومعالجة تعارض التصنيف تساعد على تحسين جودة المدخلات وتقليل بعض مخاطر التسرب والتعلم من أمثلة متكررة. لا يعني التنظيف أن النموذج أصبح مثاليًا.

### 2. المراحل الظاهرة في السلايد
| Step | المعنى العلمي |
|---|---|
| 01 — Fix Infinity | استبدال ±∞ بقيمة NaN، وليس صفرًا، حتى يمكن التعامل مع القيم غير الصالحة |
| 02 — Fill Gaps | Median للأعمدة الرقمية، وMode للأعمدة الفئوية في الـnotebook الأصلي؛ طريقة SentinalAI اللاحقة مختلفة كما هو موضح أدناه |
| 03 — Select & Merge | دمج الملفات الخمسة بعد اختيار 84 ميزة رقمية وإبقاء Label، أي 85 عمودًا |
| 04 — Remove Copies | حذف 15,253 صفًا متطابقًا في جدول 85 عمودًا وفق مخرجات النسخة الأصلية |
| 05 — Fix Conflict | معالجة مجموعة لها قيم الميزات نفسها وتصنيفان مختلفان بحذف سجل واحد |
| 06 — Cleaned Data | 2,084,722 سجلًا في الجدول المنظف المعروض |

### 3. ما معنى Infinity وNaN وImputation؟
قد تنتج قيمة غير منتهية في حساب معدل عندما تكون مدة التدفق صفرًا (مثال تعليمي). NaN تعني أن القيمة ناقصة أو غير صالحة، بينما الصفر قيمة رقمية فعلية. تحويل infinity إلى NaN لا يحذف الصف بذاته.

**Median** هو الوسيط؛ في المثال [2, 4, 100] الوسيط 4. **Mode** هو القيمة الأكثر تكرارًا؛ مثل [TCP, TCP, UDP] يكون TCP هو المنوال. **Constant imputation** تعوض القيم الناقصة برمز ثابت مثل __MISSING__ بدل اختيار أكثر قيمة شيوعًا.

الـnotebook الأصلي (الخليتان 9 و12 بالترقيم من صفر) ينفذ median وmode لكل ملف، ويدل على صحة النص الظاهر في السلايد في سياق هذا المسار. SentinalAI Notebook 04 cell 16 ينفذ median رقميًا بعد التقسيم، ويتعامل مع البيانات الفئوية بواسطة constant __MISSING__ وOrdinalEncoder (unknown=-1). المستخدم لم يؤكد أي استراتيجية فئوية في التشغيل الإضافي الذي أشار إليه؛ فلا ننسب mode أو constant إلى تشغيل جديد غير موثق.

### 4. الفرق بين 91 و85 و88 و84
91 هو عدد أعمدة المصدر. في مسار التنظيف الأصلي يتم استبعاد id وFlow ID وSrc IP وDst IP وTimestamp وAttempted Category من الجدول المختار، مع الاحتفاظ بـLabel؛ الناتج 85 عمودًا = 84 مدخلًا رقميًا + Label. بعد فصل الهدف، X له 84 عمودًا وy هو Label.

في SentinalAI، الـschema يحتفظ بـ88 حقل إدخال (84 رقمية + 4 سياقية)، مع أن V4 يستخدم الـ84 الرقمية فقط. لا نقول إن 85 هو عدد الميزات، ولا إن 85 و88 وصف لنفس الجدول. إزالة المعرّفات تساعد على الحد من التسرب، ولا تثبت القضاء عليه تمامًا.

### 5. Duplicate rows وConflicting labels
الـduplicate التام يعني أن كل قيم الأعمدة المختارة، بما فيها Label، متطابقة. وقد يكون صفان مختلفين في Flow ID أو Timestamp في الجدول الخام ثم يصبحان متطابقين بعد إسقاط تلك الحقول. لذلك فحص كل CSV بــ91 عمودًا لا يعادل فحص الجدول المدمج ذي 85 عمودًا.

في الـnotebook الأصلي cells 22,24,26–32، يظهر الجدول المدمج 2,099,976 ×85، ثم 15,253 duplicate row محذوفًا، ويتبقى 2,084,723. وُجدت مجموعة واحدة فيها نفس قيم 84 feature لكن Label مختلف: Infiltration - Portscan وPortscan. حُذف سجل Infiltration - Portscan وأُبقي Portscan. هذا اختيار معالجة يدوي موثق، وليس دليلًا مستقلًا على أن Label المتبقي هو الحقيقة. الناتج النهائي:

**2,099,976 − 15,253 − 1 = 2,084,722 records.**

المخرجات الأصلية تؤكد 85 عمودًا و27 فئة وصفر missing/duplicate في هذا الجدول. عداد السلايد يوضح هذه العملية، وليس تشغيلًا حيًا على البيانات.

### 6. العلاقة بالنسخة الحالية والتقييم
المستخدم أكد حصول الحذف بعد الرجوع لعضو الفريق، ولذلك أبقينا S08 كما هو. لكن ملفات SentinalAI المثبتة عند 9d825580 تعرض في Notebook 02 خمسة ملفات بعد التنظيف الأولي، بإجمالي 2,099,976 ×91، وصفر تكرارات تامة محذوفة لكل ملف و10 خلايا ناقصة. Notebook 04 يعرض الدمج بنفس العدد، ثم 88 مدخلًا و1,679,980 صف تدريب و419,996 صف اختبار، وصفر NaN/inf بعد التحويل. أما التقسيم المحفوظ للجدول الأصلي ذي 2,084,722 صفًا فهو 1,667,777 / 416,945.

إذن قد تكون مرحلة الإسقاط وإزالة التكرار الإضافية مختلفة عن التنظيف الأولي، لكن **ربط الجدول ذي 2,084,722 صفًا فعليًا بتدريب وتقييم V4 يحتاج Notebook أو log محدثًا**. لا نجمع عدد صفوف التنظيف الأصلي مع تقسيم SentinalAI على أنهما ناتجان متتاليان في تشغيل واحد. أرقام V4 المحفوظة تظل على test 419,996 وrefit 500,000؛ لا نعيد حسابها بالتخمين.

في التطبيق، backend يطبق التحويلات المحفوظة وترتيب الميزات قبل inference، وليس إعادة تدريب عند كل upload. تدريب التحويلات على train فقط يقلل تسرب معلومات test، ولا يعني أن جميع أشكال التسرب أزيلت. الـnotebook الأصلي يعوض القيم لكل ملف قبل split؛ لا ننسب train-only imputation لذلك المسار.

### 7. أسئلة المناقشة
- **Why did the data shrink?** — In the documented 85-column cleaning run, 15,253 exact duplicates and one conflicting record were removed.
- **Why 85 columns?** — 84 numeric features plus one target Label, not 85 model inputs.
- **How many rows were left?** — 2,084,722 in the cleaning run shown on S08.
- **What is a conflicting label?** — Identical feature values assigned to different target labels.
- **Median vs Mode?** — Median is the middle numerical value; mode is the most frequent value. The original notebook uses both.
- **Is the categorical strategy the same in SentinalAI?** — The committed later notebook uses a constant marker; the strategy in any additional team-reported run is not yet documented.
- **Did V4 use exactly 2,084,722 rows for its train/test split?** — The available V4 evidence reports a different split total. We should not claim that until the training lineage is confirmed.

### 8. حدود التحقق
تم اعتماد السلايد من المستخدم وفق إفادة زميل الفريق، وراجعنا الدليل المباشر للنسخة الأصلية. لا يوجد في المواد الجديدة المقروءة تشغيل مستقل يثبت أن الجدول المنظف نفسه هو أساس V4؛ ولا توجد إعادة عد من CSV أو إعادة تدريب في هذه المهمة. اقتراح تغيير الأعداد السابق مرفوض؛ وسم المسار الأصلي منشور دون تغيير الأعداد أو الأنيميشن. يرجع لأي أرقام لاحقة إلى مصدرها المحدد.

**المراجع:** [S08 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/08-preprocessing/PreprocessingSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [SentinalAI Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [S08 audit](../S08_PREPROCESSING_AUDIT.md).

---

## S09 — Feature Engineering: Features (X) and Target (y)

**مكان السلايد في القصة:** نفصل X عن y: 84 feature رقمية لـV4، وLabel هدف. من أصل 91 عمودًا هناك ستة لا تدخل مباشرةً لـV4، منها أربعة سياقية موجودة في عقد الـAPI ذي 88 حقلًا. تجنب بعض shortcuts ليس إثباتًا لغياب التسرب.

**الربط بما بعده:** الخطوة التالية: حتى مع مدخلات سليمة، هل الأمثلة كافية لكل فئة؟

**الحالة:** تدقيق المحتوى مكتمل؛ السلايد الحالي صحيح في الأعداد والتقسيم، ولا يحتاج تعديل تصميم أو كود. تم التحقق من أسماء الـ84 feature وترتيبها في أحدث ملفات المشروع، وليس مجرد جمع الأعداد.

### 1. الهدف
بعد تنظيف البيانات في S08، نحدد ما الذي يدخل للنموذج وما الذي يتعلم توقعه. الـFeature Engineering مصطلح واسع يشمل اختيار/إعداد/تحويل المدخلات. في هذا المشروع القياسات موجودة بالفعل في ملفات network-flow CSV؛ لا ندعي أن التطبيق يستخرجها من packets حية. السلايد يعرض Feature Space وليس Feature Importance.

### 2. ماذا تعني الأعداد على الشاشة؟
| العدد | التفسير |
|---:|---|
| 91 | أعمدة المصدر، قبل استبعاد الحقول أو فصل الهدف |
| 84 | القياسات الرقمية التي تدخل XGBoost V4 |
| 6 | أعمدة غير مستخدمة كمدخلات مباشرة في V4 |
| 1 | Label، الهدف y |
| 85 | جدول 84 feature + Label في مسار S08 الأصلي المعتمد |
| 88 | 84 رقمية + 4 سياقية في schema الاستقبال الأحدث، ليست كلها مدخلات V4 |

المعادلة 91 = 84 + 6 + 1 صحيحة للمدخلات الرقمية النهائية. Notebook 04 يستبعد id وAttempted Category ويفصل Label، ويحتفظ مؤقتًا بالأربعة السياقية ضمن 88 حقلًا. V4 config وmetadata يثبتان أن feature_order هو نفس قائمة 84 numeric_features بالترتيب. لا نقول إن النسخة الحديثة حذفت الستة من كل ملف خام أو من واجهة API.

### 3. X وy
X مصفوفة المدخلات: كل row يمثل flow، وكل column يمثل قياسًا مثل Flow Duration أو عدد الحزم. y متجه التصنيفات الحقيقية أثناء التدريب مثل BENIGN وPortscan. نريد أن يتعلم النموذج العلاقة X → y؛ أثناء التنبؤ نعطي X فقط، ونتلقى predicted label. مثال تعليمي: لو سجل فيه Protocol=6 وDst Port=443 ومدة وعدد حزم معلوم، لا يكفي رقم المنفذ وحده للحكم على الهجوم. هذه أمثلة وليست سجلات مأخوذة من تجربة المشروع. Label ليس feature؛ إدخاله يكشف الإجابة للنموذج.

### 4. الأعمدة المستبعدة الستة
- id: معرّف السجل، لا يصف سلوك التدفق في ذاته.
- Flow ID: معرّف تدفق، قد يحمل ارتباطات بهوية أو جلسة بعينها.
- Src IP وDst IP: عنوانا المصدر والوجهة، قد يسمحان للنموذج بحفظ شبكات أو أجهزة بعينها بدل تعميم السلوك.
- Timestamp: وقت التدفق، قد يرتبط بجدول التجارب والأيام.
- Attempted Category: بيانات مرتبطة بالتصنيف قد تسبب تسربًا للهدف، وليست مدخلًا رقميًا ضمن V4.

الـ4 السياقية (Flow ID, Src IP, Dst IP, Timestamp) محفوظة في API schema ويمكن أن تستخدم في أغراض السياق؛ V4 config يوثق استخدام Src IP/Dst IP مع المنافذ والبروتوكول في grouping للـvalidation. لا تدخل هذه الأربعة مباشرةً إلى classifier V4. هذا يقلل بعض مخاطر leakage، لكنه ليس إثباتًا لإزالة التسرب بالكامل.

### 5. المجموعات التسع في الدائرة
| المجموعة | العدد | معناها وأمثلة |
|---|---:|---|
| Ports & protocol | 3 | منافذ المصدر والوجهة والبروتوكول: Src Port, Dst Port, Protocol |
| IAT | 14 | Inter-Arrival Time: الزمن بين وصول الحزم، إجمالي/متوسط/انحراف/حدود التباعد في التدفق أو الاتجاهات |
| TCP flags | 14 | مؤشرات التحكم مثل SYN, ACK, FIN, RST, PSH, URG, CWR, ECE وإحصاءات اتجاهية |
| Bulk | 6 | إحصاءات مجموعات نقل البيانات في الاتجاهين: متوسط bytes/packets per bulk ومعدل bulk |
| Rates /s | 4 | سرعة التدفق: Flow Bytes/s, Flow Packets/s, Fwd Packets/s, Bwd Packets/s |
| Active/idle | 8 | إحصاءات فترات النشاط والخمول: mean, std, max, min لكل منهما |
| Volume | 8 | إجمالي الحزم والبايتات في الاتجاهين وإحصاءات subflow |
| Packet length | 16 | أحجام الحزم/segments وتوزيعها: max, min, mean, std, variance وغيرها |
| Other | 11 | Flow Duration, header length, Down/Up Ratio, initial windows, ICMP Code/Type وقياسات أخرى |
| Total | 84 | 84 اسمًا فريدًا، لا تكرار ولا نقص |

هذه المجموعات تقسيم توضيحي من إعداد العرض وليس خوارزمية clustering أو اختيار ميزات داخل النموذج. طابقنا جميع الأسماء الـ84 في خريطة E2 مع V4 feature_order وnumeric_features؛ zero missing/extra/duplicate. مساحة القوس تتناسب مع **عدد الميزات** في المجموعة، لا أهميتها ولا نسبة الهجمات ولا accuracy. IAT يعني Inter-Arrival Time؛ Fwd/Bwd تعني الاتجاه الأمامي والعكسي كما هو مسجل في بيانات التدفق. الـTCP flags ليست وحدها دليلًا على هجوم، والمنافذ والبروتوكول ليست تعريفًا قاطعًا للتطبيق.

### 6. هل نفذنا Feature Selection؟
العبارة الحالية "84 numeric inputs; no model-based feature selection. Exclusions help reduce leakage risk." صحيحة بخصوص المدخل النهائي: لم يتم تقليص قائمة الـ84 حسب ranking للأهمية إلى مجموعة أصغر؛ V4 feature_order يضم كل الـ84 المحفوظة. لكن توجد عملية استبعاد حقول بناء على طبيعتها واختيار مجموعة numeric-only في V4؛ لذلك لا نقول "لم يحدث أي اختيار أو استبعاد مطلقًا". كما لا نخلط feature importance بعد التدريب مع اختيار المدخلات قبل التدريب. الحلقات التسع تصنيف تعليمي ولا تعرض feature importance.

### 7. العلاقة بالمعالجة والتطبيق
في Notebook 04 تم fit للـnumeric median على train فقط، وconstant marker للفئات ثم OrdinalEncoder للفئات السياقية. في V4 config يوجد group-aware validation واختيار candidate no_id84؛ backend model_service.py يستخدم preprocessing adapter ويختار ترتيب المدخلات المحدد. النموذج يتعلم من الميزات الرقمية الـ84؛ schema التطبيق يستقبل 88 حقلًا. عدد الصفوف المستخدمة في تدريب V4 النهائي بحسب config هو 500,000 وليس عدد صفوف المصدر أو الجدول الأصلي. يحافظ S08 على عرضه المعتمد، لكن lineage بين عدد صفوفه وsplit V4 غير مثبت بعد.

### 8. أسئلة محتملة
- **What are X and y?** — X contains input features and y contains the target labels.
- **Why 91 columns but 84 model inputs?** — Six fields are excluded from direct V4 input and one is the target Label.
- **Are 85 or 88 the model feature count?** — No. 85 is the original table with Label; 88 is the newer input schema. V4 uses 84 numeric inputs.
- **What is IAT?** — Inter-Arrival Time, the time between packet arrivals.
- **Which group is most important?** — The chart cannot answer this. It displays counts, not importance.
- **Why exclude IPs and timestamps?** — To reduce dependence on identities and scenario-specific context; not a guarantee of no leakage.
- **Did you perform model-based feature selection?** — We retain all 84 prepared numeric inputs; metadata exclusions and candidate selection are distinct from ranking-based reduction.
- **What is Label?** — One ground-truth class per training flow; 27 labels include BENIGN and 26 attack-related labels.

**حدود التحقق:** مطابقة الكود والـmetadata والتقسيم التوضيحي والمصادر المحفوظة، لا تشغيل تدريب جديد ولا تقييم حي ولا اختبار عرض S09 مستقل. لا تعديلات للسلايد. 
**المراجع:** [S09 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/09-features/FeaturesSlide.tsx)؛ [E2 grouping map](../SCIENTIFIC_AUDIT_E2.md)؛ [feature metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S09 audit](../S09_FEATURE_ENGINEERING_AUDIT.md).

---

## S10 — Class Imbalance: Target Classes and Imbalance

**مكان السلايد في القصة:** التوزيع المحفوظ لا يتساوى: 316,514 BENIGN من 419,996، وعشر فئات أقل من 20 مثالًا. مثال توقع BENIGN دائمًا يوضح لماذا نحتاج Macro F1 وrecall لكل فئة. الوزن يساعد التدريب لكنه لا يخلق أمثلة جديدة.

**الربط بما بعده:** الخطوة التالية: نفصل بيانات التعلم عن التقييم ونختار استراتيجية التدريب.

**الحالة:** D61 منشور ومتحقق، محفوظ في D81. القيم الظاهرة من اختبار V4 (419,996). الجدول يقارنها تاريخيًا بالاختبار الأصلي.

### 1. هدف السلايد
في S09 حددنا X وy. الآن ندرس توزيع الـy: هل كل class عندها نفس عدد الأمثلة؟ الإجابة لا. Class Imbalance يعني وجود فئات كثيرة الأمثلة وأخرى نادرة جدًا. نموذج يتعلم من بيانات غير متوازنة قد يحقق Accuracy مرتفعة رغم ضعف اكتشاف بعض الفئات النادرة. في الأمن السيبراني فقدان هجوم نادر قد يكون مهمًا حتى لو أثره على المتوسط العام صغيرًا.

### 2. معنى الأرقام الظاهرة ومصدرها
السلايد يعرض test counts حقيقية (ليست عدد التوقعات الصحيحة أو توزيع التدريب) لعشر فئات مختارة فقط من إجمالي 27 label، منها BENIGN و26 label مرتبطة بالهجمات والمحاولات. القيم القديمة تطابق Notebook الأصلي cell 34 (zero-based). وأعدنا حساب القيم الأحدث من مجموع كل صف من مصفوفة V4 وقارنا كل الـ27 مع Notebook 04 cell 14؛ تطابق كامل.

| Class | الاختبار الأصلي (تاريخي) | SentinalAI / V4 test (المعروض) |
|---|---:|---:|
| BENIGN | 314,095 | 316,514 |
| Portscan | 31,812 | 31,813 |
| DoS Hulk | 31,694 | 31,694 |
| DDoS | 19,029 | 19,029 |
| Infiltration - Portscan | 13,724 | 14,354 |
| DoS GoldenEye | 1,513 | 1,514 |
| Botnet - Attempted | 813 | 813 |
| FTP-Patator | 794 | 794 |
| Heartbleed | 2 | 2 |
| SQLi - Attempted | 1 | 1 |
| إجمالي كل فئات الاختبار الـ27 (ليس مجموع الصفوف العشرة المعروضة) | 416,945 | 419,996 |
| BENIGN share | 75.33248% ≈ 75.3% | 75.36119% ≈ 75.4% |

SQLi - Attempted هو اختصار اسم الفئة الكامل Web Attack - SQL Injection - Attempted، وليس فئة إضافية. كلمة Attempted هنا جزء من التسمية الموثقة وليست نتيجة تخمين من النموذج. الأرقام الأربعة المختلفة والنسبة لا تعني أن القيم القديمة غير صحيحة؛ الفرق في مصدر الاختبار. S08 معتمد كمسار تنظيف الجدول الأصلي، بينما S04 يعرض بالفعل النسبة الحالية؛ لا نجمع المقامين وكأنهما تجربة واحدة.

### 3. لماذا Logarithmic Scale؟
الفئات تمتد من مئات الآلاف من السجلات حتى سجل واحد. إذا استخدمنا Linear Scale، قد تصبح أشرطة الفئات النادرة غير مرئية. لذلك نستخدم log10: كل خطوة على المحور ×10، وليس إضافة عدد ثابت. المثال 1 → 10 → 100 → 1K → 10K → 100K → 1M. يبدأ المحور في السلايد عند 0.1 باعتباره حدًا موجبًا للرسم اللوغاريتمي، لا يعني وجود 0.1 flow ولا أن عدد السجلات كسري. طول الشريط يتناسب مع لوغاريتم العدد لا العدد مباشرةً؛ الأعداد المكتوبة هي عدد السجلات الفعلي. اللون يبرز BENIGN والفئتين النادرتين المعروضتين، وليس خطورة الهجوم أو نتيجة التصنيف.

### 4. ما هي Rare Classes؟
في هذا السلايد اختير تعريف عملي: أقل من 20 عينة اختبار. 10 من أصل 27 فئة تحقق الشرط في كلا الاختبارين المحفوظين؛ لا يعني ذلك أن الرسم يعرض كل العشر النادرة. القائمة الكاملة المشتركة:

| Class | Test support |
|---|---:|
| DoS GoldenEye - Attempted | 16 |
| Web Attack - Brute Force | 15 |
| Infiltration - Attempted | 9 |
| Infiltration | 7 |
| SSH-Patator - Attempted | 5 |
| Web Attack - XSS | 4 |
| Web Attack - SQL Injection | 3 |
| FTP-Patator - Attempted | 2 |
| Heartbleed | 2 |
| Web Attack - SQL Injection - Attempted | 1 |

أقل من 20 هنا تعريف توضيحي لندرة عينات الاختبار، وليس threshold عالميًا ولا وزنًا يستخدمه النموذج تلقائيًا. Support هو عدد الأمثلة الفعلية من الفئة. في اختبار به مثال واحد، التوقع الصحيح يعطي recall=100% والخطأ يعطي 0%؛ لا نستطيع استنتاج أن النموذج ينجح دائمًا أو يفشل دائمًا من هذه العينة الصغيرة. وفي فئة بها مثالان، كل خطأ يغير recall بمقدار 50 نقطة مئوية.

### 5. لماذا Accuracy وحدها لا تكفي؟
Accuracy = عدد التوقعات الصحيحة / إجمالي العينات. إذا توقع نموذج افتراضي BENIGN لكل تدفق في اختبار V4، سيحصل على 316,514 / 419,996 ≈ 75.4% Accuracy، لكنه لن يصنف أي فئة هجوم تصنيفًا صحيحًا. هذا baseline تعليمي محسوب من التوزيع وليس نتيجة نموذج مدرب.

لكل فئة في multiclass نحسب TP/FP/FN باعتبارها الفئة الإيجابية مقابل باقي الفئات (one-vs-rest):
- Precision = TP/(TP+FP): من التوقعات التي قال النموذج إنها الفئة، كم توقعًا صحيحًا؟
- Recall = TP/(TP+FN): من العينات الفعلية لهذه الفئة، كم اكتشف النموذج بشكل صحيح؟
- F1 = 2 × Precision × Recall / (Precision+Recall): يوازن بينهما؛ عند عدم تعريف المقام تُذكر سياسة الحساب، والمثال الموثق يستخدم zero_division=0.

Macro Precision/Recall/F1 = المتوسط الحسابي لمقياس كل فئة على حدة على الفئات الـ27، دون وزن بعدد العينات. Macro F1 هو متوسط F1 لكل فئة وليس F1 محسوبًا من Macro Precision وMacro Recall. Weighted F1 يزن كل فئة حسب support، وقد يهيمن عليه أداء الفئات الكبيرة. لهذا عبارة السلايد "High accuracy can hide missed rare attacks" صحيحة، لكن macro ليس وحده ضمانًا للأمان؛ نحتاج كذلك per-class metrics وconfusion matrix وsupport.

### 6. كيف تعامل المشروع مع عدم التوازن؟
الـstratified split في Notebook 04 يحافظ تقريبًا على توزيع الفئات في train/test، لكنه لا يجعل الأعداد متساوية. Notebook الأصلي يتضمن أوزان الفئات في DT/RF (تُراجع تفاصيلها مع S11). V4 config الحالي يسجل selected_candidate=no_id84_sqrt8_400_d6 وweighting=sqrt_cap8، أي سياسة وزن مسماة بهذا الاسم؛ لا نخترع معادلتها الدقيقة دون كودها. لا نقول استخدمنا SMOTE أو oversampling أو أن مشكلة الندرة انتهت ما لم يوجد دليل تشغيل واضح. الـgroup-aware validation له دور في تقييم الاختيار، وليس إثبات اختبار مستقل على كل الشبكات.

### 7. دليل فعلي على أهمية المقاييس
ملف V4 final comparison يسجل Accuracy=99.912618%، Macro Recall=87.676582%، Macro F1=88.690466%، Weighted F1=99.911342% على اختبار 419,996. مصفوفة V4 تظهر Infiltration: 0/7 صحيحًا وSQLi - Attempted: 0/1 صحيحًا، وHeartbleed: 2/2 صحيحًا. هذه أرقام محفوظة، ليست إعادة تدريب؛ توضح بالفعل أن المتوسط العام قد يكون عاليًا بينما بعض الفئات لا تُلتقط بشكل صحيح. لا نستخدم نتائج V4 كتقييم لنموذج النسخة القديمة أو كضمان على شبكة حقيقية.

### 8. أسئلة المناقشة
- **What is class imbalance?** — Unequal representation of classes in the dataset.
- **Why use a logarithmic axis?** — To display very large and very small counts together; each step is ×10.
- **How many rare classes are there?** — Ten of 27 have fewer than 20 test samples in both documented splits.
- **Does 75.3% or 75.4% mean accuracy?** — No, these are BENIGN shares in two different test sets.
- **Why macro F1?** — It gives equal weight to each class's F1, including rare classes.
- **Does stratification balance the classes?** — No; it approximately preserves class proportions.
- **Can we trust a perfect recall with two examples?** — It describes those two examples only, not reliable generalization.
- **Did you solve imbalance completely?** — No. We use documented preparation, weighting and per-class evaluation; rare-class limitations remain.

### 9. التنفيذ الحالي
الأرقام الخمس المصححة منشورة منذ D61، بما فيها نسبة BENIGN 75.4%. باقي الرسم والـlog scale و10/27 محفوظة. لا نستخدم عمود المسار الأصلي بوصفه معروضًا.

**حدود التحقق:** قرأنا المصادر المثبتة ومخرجات الاختبار وحسبنا row sums والنسب وrare counts. لا إعادة عد للـCSV الخام أو إعادة تدريب أو اختبار بصري جديد لـS10. 
**المراجع:** [S10 source](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/10-imbalance/ImbalanceSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [Notebook 03](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/03_EDA.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [V4 confusion matrix](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv)؛ [V4 comparison](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_final_comparison.csv)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S10 audit](../S10_CLASS_IMBALANCE_AUDIT.md).

---

## S11 — Machine Learning Approach

**مكان السلايد في القصة:** في مسار SentinalAI المحفوظ، outer train هو 1,679,980 وtest هو 419,996. العينة الفعلية لـV4 مقدارها 500,000؛ inner validation يستخدم 400,000/100,000 قبل refit. الـgroup-aware هنا داخلي فقط. لا ننسب أرقام المسار الأصلي إلى هذه التجربة.

**الربط بما بعده:** الخطوة التالية: نفهم النماذج الثلاثة من أبسط فكرة إلى الأكثر تركيبًا.

**الحالة:** التصحيح D62/D80 منشور في D81؛ S08 يبقى مسار تنظيف أصلي منفصل عن التقسيم المحفوظ لـSentinalAI.

### 1. الهدف وما يظهر في السلايد
بعد تحديد الـfeatures وفهم عدم توازن الفئات، يوضح السلايد Supervised Learning Pipeline: إعداد البيانات، تقسيم train/test، تدريب Decision Tree وRandom Forest وXGBoost، ثم مقارنة توقعاتها بالتصنيفات الحقيقية في test. الأسهم تمثل مسارًا توضيحيًا، وليست تشغيلًا حيًا. مسار test يتجه إلى Evaluation ولا يدخل في fit. التدريب يستعمل X وy، وعند predict نعطي X ثم نقارن التوقعات بـy الحقيقي.

### 2. فصل التجربتين وعدم خلط الأعداد
| البيان | المسار الأصلي (تاريخي) | SentinalAI الحالي (المعروض) |
|---|---:|---:|
| جدول البيانات الذي قُسّم | 2,084,722 | 2,099,976 |
| Train partition (80% تقريبًا) | 1,667,777 | 1,679,980 |
| Held-out test (20% تقريبًا) | 416,945 | 419,996 |
| actual fit sample | كامل train الأصلي حسب كود fit | 500,000 وفق metadata وNotebook 05 |
| عدد ميزات المدخل | 84 | 88 للنماذج الأصلية في SentinalAI، 84 لـV4 |
| عدد الفئات | 27 | 27 |

المسار الأصلي موثق في Network-Intrusion-Detection cells 32–35,38,44–46,50–52 (zero-based). المسار الحالي موثق في Notebook 04 وNotebook 05 cells 6,27,63,77,79 وملفات metadata. لا نقول إن 1,679,980 صفًا تم استخدامها كلها في fit، ولا إن جدول S08 ذو 2,084,722 أنتج تقسيم V4. الدليل الحالي لا يثبت هذا الربط.

### 3. ماذا يعني Stratified Split وrandom_state؟
test_size=0.20 يخصص نحو 20% للاختبار و80% للتدريب؛ اختلاف النسبة الفعلي البسيط نتيجة الأعداد الصحيحة. stratify=y يحافظ تقريبًا على نسب الفئات في القسمين، وليس تحقيق توازن متساوٍ. random_state=42 بذرة لتكرار نفس التقسيم عند ثبات البيانات والظروف والبرمجيات؛ 42 ليست نسبة أو معيار جودة. الهدف أن يقيم الاختبار سجلات لم تدخل في fit؛ لكنه لا يضمن استقلال الجلسات أو الشبكات أو غياب التسرب. في SentinalAI تتعلم التحويلات الأساسية على outer train، ثم تستخدم للتحويل؛ في المسار الأصلي كانت median/mode قبل split كما شرح S08.

### 4. النماذج الثلاثة
- **Decision Tree:** شجرة واحدة تتعلم شروطًا على الميزات وتقسم الأمثلة تدريجيًا حتى تصل إلى قرار. مفهومة نسبيًا، وقد تتعرض لـoverfitting. في المسار الأصلي cell 35 يستخدم StandardScaler على train ثم transform test، وcell 38 يستخدم class_weight="balanced". scaling هنا اختيار تنفيذ أصلي وليس شرطًا عامًا للأشجار. لا ننسب هذا scaling إلى أحدث DT دون دليل؛ Notebook 06 الحالي يقيم النموذج المحفوظ على المصفوفة المجهزة، ولا يتضمن scaling جديدًا.
- **Random Forest:** مجموعة أشجار تقلل الاعتماد على شجرة واحدة. الأصل يثبت n_estimators=100 وclass_weight="balanced_subsample" وmax_depth=20 وmin_samples_leaf=2، مع المدخلات غير المقيّسة؛ baseline الأحدث له إعداداته الخاصة، فلا ننقلها بلا مراجعة. في Notebook 05 cell 27 يوجد تقرير معلمات RF المحفوظ وإثبات أنه يستخدم 88 feature. نشرح تجميع التوقعات بدقة في S13.
- **XGBoost:** boosting يبني أشجارًا تدريجيًا لتحسين دالة الخسارة؛ multiclass objective=multi:softprob، وLabelEncoder يحول أسماء الفئات إلى IDs أثناء التدريب ثم يعيد أسماءها بعد التنبؤ. الأصل استخدم 200 boosting rounds، depth=8 وlearning_rate=0.1. V4 نسخة لاحقة مختلفة: 400 rounds، depth=6، learning_rate=0.05، 84 numeric inputs وsample weights. لا نقول إن كل الإصدارات لها نفس الإعدادات أو إن 400 هو مجموع الأشجار الفردية في multiclass.

### 5. المسار الحالي الفعلي لـV4
Notebook 05 cell 27 يعيد بناء sample طبقي ثابت 500,000 من outer train، ويذكر أنه sample مشترك للـbaselines DT/RF/XGB. يؤكد 88 features للنماذج المحفوظة RF وOriginal XGB وV2. ملف training_metadata يؤكد actual_training_rows=500000 وtesting_rows=419996. في cells 63,65,75,77:
1. يؤخذ sample 500,000 من 1,679,980 outer train باستخدام stratify وseed=42.
2. StratifiedGroupKFold بخمس طيات محتملة، grouping حسب Src IP, Dst IP, Src Port, Dst Port, Protocol (directional 5-tuple). تم اختيار fold 3 يحافظ على 27 label في fit، و24 label في validation فقط. 400,000 fit / 100,000 validation؛ ليست تقسيمة الاختبار النهائي.
3. مقارنة candidates بما فيها 88 inputs أو 84 numeric، وأوزان مختلفة؛ اختير no_id84_sqrt8_400_d6 بواسطة validation macro F1 ثم macro recall عند التعادل. Macro validation هنا على الفئات ذات الدعم، وليس بالضرورة 27.
4. إعادة fit لـV4 على كامل sample 500,000 باستخدام الإعداد المختار، ثم تقييمه على test 419,996. الـ84 مدخلًا النهائية هي نفس ترتيب القائمة المدققة في S09.

الـgroup-aware validation هنا خاص بالـinner sample، لا يعني أن الـouter test نفسه group-disjoint. Notebook 05 cell 84 يحتوي كود تدقيق overlap دون outputs محفوظة؛ لا ندعي أن التدقيق أظهر صفر overlap أو نتيجة رقمية غير موجودة.

### 6. طريقة معالجة عدم التوازن (تفصيل موثق)
في Notebook 05 cell 65، sqrt_cap8: حساب balanced sample weights من labels المتاحة في fit، ثم square root، ثم قسمة الأوزان على متوسطها، ثم cap=8. أثناء refit يُعاد حسابها من labels الـ500k. الفكرة إعطاء الفئات الأقل تمثيلًا وزنًا نسبيًا أعلى دون أوزان غير محدودة؛ لا يعني تغيير عدد السجلات أو SMOTE. هذا يكمل S10، ولا يثبت حل جميع حالات الندرة. الـbalanced_subsample القديم مختلف عن هذا الإعداد.

### 7. المقارنة الصحيحة
المقارنة الأصلية استخدمت نفس test 416,945 للنماذج الثلاثة. المقارنة الحالية model_comparison.csv تسجل DT/RF/Original XGB على test 419,996، أما جدول V4 النهائي فيضم RF وOriginal XGB وV2 وV3 وV4 على test الموثق نفسه من حيث العدد ودعم الفئات، وليس DT ضمن جدول الخمسة. لم نثبت هوية كل صف استقلالًا. لا نخلط accuracy من الجدول القديم وmacro F1 من الجدول الجديد. الاشتراك في held-out test يساعد على المقارنة، لكنه لا يثبت أن جميع الخوارزميات نالت نفس ميزانية tuning أو أن النتائج تعمم على شبكة مستقلة.

### 8. S11 المنشور
2,099,976 → 1,679,980 train partition + 419,996 held-out test؛ التدريب الفعلي وفق التقارير 500,000. تعرض النماذج الثلاثة مع V4: 84 inputs. النص الخاص بالاختبار المشترك يصف التقارير المحفوظة؛ لا نتجاوز الدليل إلى تأكيد تطابق كل صف أو أن الميزات والتوليف متطابقان.

### 9. أسئلة محتملة
- **Why split the data?** — To fit on training examples and evaluate on held-out test examples.
- **What does stratify=y do?** — Approximately preserves the label distribution.
- **Did all models use 1.68 million rows in fit?** — Current saved metadata reports a 500,000-row training sample, not the whole outer training partition.
- **Why 88 vs 84?** — Baseline prepared input includes four context fields; V4 removes those from direct model inputs.
- **Why use multiple models?** — Compare saved results with matching documented test counts and class supports; row-level identity and equal tuning are not independently established.
- **What is group-aware validation?** — Groups are kept together during inner fit/validation splitting. It does not prove outer test group independence.
- **What did you do about rare classes?** — Stratification, weighting and macro/per-class evaluation; rare-class support remains limited.
- **What is the difference between test and validation?** — Validation selects settings from training data; held-out test evaluates after selection.

**حدود التحقق:** قراءة الكود ومخرجات notebooks وmetadata، لا إعادة تدريب أو فك joblib أو إعادة حساب overlap من ملفات خام، ولا اختبار بصري جديد. التعديل منشور D81 بعد البناء والمتصفح والتحقق الحي.
**المراجع:** [S11 source](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/11-ml-approach/MLApproachSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [Notebook 05](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/05_Model_Training.ipynb)؛ [Notebook 06](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/06_Model_Evaluation.ipynb)؛ [training metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S11 audit](../S11_ML_APPROACH_AUDIT.md).

---

## S12 — Decision Tree

**مكان السلايد في القصة:** Decision Tree تتعلم شروطًا تقسّم الأمثلة حتى تصل إلى ورقة. ميزتها سهولة شرح مسار القرار، وعيب محتمل overfitting. المسار المتحرك مثال للتعلم وليس نتيجة حقيقية.

**الربط بما بعده:** الخطوة التالية: هل يساعدنا الاعتماد على أكثر من شجرة؟

**الحالة:** تدقيق علمي مكتمل؛ الرسم تعليمي وليس الشجرة المدربة. لا تصحيح إلزامي في المصدر؛ إبقاء التصميم توصية للمستخدم، وليس تغييرًا أو اعتمادًا نيابة عنه.

### 1. الهدف وما يظهر
بعد شرح مسار التدريب في S11، نشرح إزاي نموذج واحد بياخد قرار. تبدأ شجرة واحدة من Root Node، ثم Decision Nodes، وBranches، ثم Leaf Nodes. الشكل يحتوي 7 عقد: جذر، عقدتي قرار داخليتين، و4 أوراق؛ هذا مثال بصري بسيط وليس عدد عقد نموذج المشروع. مسار مرسوم ثابت من الجذر إلى اليمين ثم الورقة اليمنى، وينتهي بـ Illustrative Example → BENIGN. النقطة المتحركة ترمز لتمثيل flow كامل بميزاته، مش packet منفرد بيتصنف فعليًا. العرض نفسه مكتوب فيه not an actual model prediction.

### 2. كيف تتعلم الشجرة؟
Decision Tree supervised classification: في fit تستقبل صفوف X وتصنيفات y. عند كل عقدة داخلية، تختبر الخوارزمية تقسيمات ممكنة مثل feature <= threshold مقابل feature > threshold، وتختار تقسيمًا يخفض عدم نقاء الفئات. تتكرر العملية حتى شروط التوقف، مثل max_depth أو min_samples_leaf أو عدم وجود تحسين. عند predict تتبع عينة جديدة مسارًا واحدًا حتى leaf، وتختار الفئة الأعلى في توزيع الفئات المتعلم في الورقة (قد يكون موزونًا). ليست بالضرورة فئة كل سجلات الورقة. شجرة binary بمعنى فرعين لكل split، لكنها تستطيع التنبؤ بـ27 فئة؛ لا تخلط binary splits مع binary classification.

### 3. Gini وEntropy: فكرة الاختيار
Gini = 1 − Σ pᵢ²، وEntropy = −Σ pᵢ log₂(pᵢ)، حيث pᵢ نسبة الفئة داخل العقدة، مع اعتبار 0 log 0 = 0. كلما زاد نقاء الفئات يقل impurity. مثال تعليمي لعقدة فيها 6 BENIGN و4 Attack: Gini = 1 − 0.6² − 0.4² = 0.48. تقسيمها إلى ورقتين نقيتين يجعل المتوسط الموزون صفرًا في المثال. لا ندعي أن الأرقام أو Gini/Entropy المختارة تخص الشجرة المحفوظة الحالية؛ الأصل لم يحدد criterion صراحة، ولا توجد قراءة مباشرة لمعاملات artifact الحالي في هذا التدقيق.

### 4. المثال الظاهر على السلايد
RST Flag Count > 0? يعني عدد إشارات TCP reset التي أحصاها الـflow؛ Bwd Packet Length Max > threshold? يعني أقصى طول packet في الاتجاه العكسي وفق feature extractor. الاسمان مطابقان لقائمة الميزات المجهزة (88) ومن المدخلات الرقمية. وجود RST لا يثبت هجومًا؛ والعتبة غير محددة عدديًا والرسم لا يعرض نتيجة Yes/No صريحة لكل فرع. المسار المضيء تعليمي، لا threshold مستخرج من model.tree_، ولا قاعدة تقول إن هذا المسار ينتج BENIGN في الواقع. لا تخترع قيمة threshold أو تدعي أن النموذج فحص flow حقيقيًا. الاتجاه الخلفي يقاس بالنسبة لاتجاه flow.

### 5. المزايا والقيود
المزايا: فهم المسار من الشروط حتى الورقة، تفسير قرار محلي إذا أتيحت الشجرة الفعلية، التعامل مع العلاقات غير الخطية والميزات الرقمية، وعدم اشتراط StandardScaler عادةً. القيود: deep tree قد تحفظ التدريب وتضعف على بيانات جديدة (overfitting)، وقد يتغير split مع تغير العينة (high variance). انخفاض impurity لا يعني تفسيرًا سببيًا، ولا يضمن أن كل هجوم يمكن كشفه. التحكم في العمق وحجم الأوراق وpruning قد يحسن التعميم، لكن لا ندعي تطبيق أي منها في أحدث artifact بلا دليل.

### 6. ربط الشجرة بالمشروع الحقيقي
الأصل b1f4bb0 cells 35,38–40: StandardScaler fit على train، transform test؛ DecisionTreeClassifier(random_state=42, class_weight="balanced") مع 1,667,777×84 تدريب و416,945×84 اختبار. class_weight balanced يعطي وزنًا عكسيًا لتكرار الفئات (n_samples / (n_classes × class_count))، وليس توليد سجلات جديدة. saved output accuracy 99.94% تاريخي فقط. SentinalAI Notebook 05 cell 27 وtraining_metadata: عينة 500,000 و88 prepared inputs للـbaseline، اختبار 419,996؛ Notebook 06 cell 9 يحمل DT المحفوظ. لا ننسب class_weight أو scaler أو عمق النسخة الأصلية إلى أحدث artifact دون دليل مباشر.

نتائج Decision Tree الحالية المحفوظة: accuracy 77.2057%، macro precision 54.1393%، macro recall 29.1465%، macro F1 20.1878%، weighted F1 72.9850%. التقرير يسجل BENIGN support 316,514 وrecall 99.9940%، و9 فئات ذات support موجب وrecall=0، منها Heartbleed (2) وWeb Attack - SQL Injection. لذلك accuracy وحدها غير كافية؛ baseline يتجاوز توقع BENIGN دائمًا بفارق ~1.8445 نقطة مئوية فقط (75.3612% مقابل 77.2057%). هذه مقارنة محفوظة وليست إعادة تدريب أو تفسير سببي لانخفاض النتائج بين التجربتين. S12 لا يعرض هذه الأرقام؛ تستخدم للفهم والدفاع دون استباق سلايد النتائج. V4 النهائي ليس Decision Tree منفردة.

### 7. أسئلة المناقشة
- **What is the root node?** — The first split in a decision tree.
- **Why can a binary tree predict 27 classes?** — Two branches per split do not limit the total number of possible leaf classes.
- **How is a split selected?** — By reducing impurity using a criterion such as Gini or entropy.
- **Is this the actual trained tree?** — No, it is a simplified illustrative path using real feature names.
- **Why can a single tree overfit?** — It may learn overly specific patterns from training data.
- **Does scaling have to be used?** — Not generally for trees; the historical implementation did scale inputs.
- **Why move to Random Forest?** — Multiple trees can reduce variance and improve robustness compared with relying on one tree.
- **Is 77.21% enough to prove good detection?** — No; macro F1 and rare-class recall show substantial limitations.

**حدود التحقق:** قراءة المصدر وملفات النتائج المحفوظة، لا إعادة تدريب أو تحميل joblib أو استخراج thresholds أو اختبار بصري جديد. التوصية: الاحتفاظ بسلايد S12 لأن المثال مميز بوضوح؛ شرح الفرق بين الشجرة الحقيقية والرسم أثناء الإلقاء. الانتقال إلى S13 بعد توجيه المستخدم.
**المراجع:** [Slide](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/12-decision-tree/DecisionTreeSlide.tsx)؛ [SVG](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/12-decision-tree/DecisionTreeViz.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [Notebook 05](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/05_Model_Training.ipynb)؛ [training metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)؛ [comparison](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/model_comparison.csv)؛ [classification reports](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/classification_reports.json).

---

## S13 — Random Forest

**مكان السلايد في القصة:** Random Forest تجمع أشجارًا متنوعة بدل الاعتماد على شجرة واحدة. مثال 3 من 5 تعليمي؛ التطبيق الفعلي يجمع احتمالات الفئات. الفكرة Bagging وليست بناء أشجار متتالية لتصحيح loss.

**الربط بما بعده:** جسر الفصل الثاني إلى الثالث: هل نقدر نضيف الأشجار بالتتابع لتحسين التوقع بدل مجرد تجميع أشجار متنوعة؟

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
