# أحمد خالد الفلاح — Presenter Coaching | Learn | D83

**Chapter 02 — The Learning Journey | S07–S13.** مادة تدريب اختيارية جاهزة للمراجعة، ليست اعتمادًا للسكريبت أو إثباتًا للبروفة.
[العرض المنشور](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/) · [الشرح العلمي الكامل V3.3](../PRESENTATION_EXPLANATION.md) · [الشرح الشخصي](02-Ahmed-Khaled-Elfalah-EXPLANATION.md) · [سكريبت V2](02-Ahmed-Khaled-Elfalah.md).

## الشخصية: المهندس الذي يحول البيانات إلى تعلم
عبد الرحمن سلّم لك سؤالًا: «إزاي جهزنا الأمثلة اللي المحرك هيتعلم منها؟» خليك صاحب إجابة السؤال، مش مجرد قارئ أرقام. كل سلايد يحل مشكلة ويفتح سؤال السلايد التالي: مصدر الأمثلة → جودة البيانات → اختيار المدخلات والهدف → عدم التوازن → تدريب وتقييم صحيح → شجرة واحدة → تجميع أشجار. سلّم للرفاعي سؤال Boosting، ولا تسبق نتائج S15–17 أو تكشف شكل التطبيق وعينة الديمو قبل S21.

**مفتاح الحفظ بالفهم:** عندنا مساران موثقان لا يجوز دمجهما في تجربة واحدة. جدول S08 الأصلي بعد التنظيف 2,084,722 صفًا؛ تقسيم SentinalAI المحفوظ في S11 يبدأ من 2,099,976. لا نملك إعادة بناء مستقلة تثبت هوية الصفوف أو zero overlap. لا تشرح الاختلاف بتخمين.

## S07 — Dataset Overview
- **الفهم:** 2,099,976 flow records، 91 source columns، خمسة ملفات CSV من CIC-IDS2017. الصف ملخص لتدفق شبكي بخصائص وLabel، مش packet ولا هجوم مؤكد. عدد الجمعة الأكبر 547,557، والثلاثاء الأصغر 322,078؛ ده حجم البيانات وليس معدل الهجمات.
- **الحكي:** استلم سؤال عبد الرحمن: «عشان نعلّم النظام، محتاجين أمثلة فيها قياسات والفئة المعروفة». مع ظهور العد الإجمالي اذكر الحجم، ثم الأعمدة والملفات؛ أشر لتوزيع الأيام كدليل على تنظيم المصدر لا على جودة النموذج.
- **الدفاع:** لم نجمع الداتا بأنفسنا؛ لا ندعي Enhanced edition غير مثبتة. الأعداد من مخرجات notebooks المحفوظة وليست إعادة عد للملفات الخام. نسبة BENIGN في S04/S10 تخص الاختبار، لا كل الإنترنت.
- **تدريب فهم:** اشرح الفرق بين row وcolumn وlabel باستخدام سجل افتراضي فيه 20 packet ومدته ثانيتان. لا تستنتج الفئة من المثال وحده.
- **الانتقال:** «بس وجود كمية بيانات كبيرة مش معناه إنها جاهزة للتعلم؛ لازم ننضفها الأول».

## S08 — Data Preprocessing
- **الفهم:** المسار الأصلي D59: ±Infinity → NaN؛ Fill Gaps بالـmedian الرقمي والـmode الفئوي في المسار الأصلي؛ Select & Merge لجدول 84 feature + Label؛ حذف 15,253 مكررًا وسجل واحد متعارض؛ 2,099,976 − 15,253 − 1 = 2,084,722 صفًا، 85 عمودًا. SentinalAI الأحدث يستخدم constant للفئوي، ولا نخلط طرق أو نواتج المسارين.
- **الحكي:** اتبع الخطوات الست عند ظهورها. وضّح ليه كل خطوة مهمة: infinity قيمة غير صالحة، fill يجعل القياسات قابلة للاستخدام، استبعاد التكرار والتعارض يحسن جودة أمثلة المسار الأصلي. عند العد النهائي قل صراحة «ده ناتج مسار التنظيف الأصلي، مش رقم تقسيم تدريب V4 اللي هنشوفه».
- **الدفاع:** median([2,4,100]) = 4؛ mode([TCP,TCP,UDP]) = TCP. لا نقول Infinity = 0. لا ندعي منع كل leakage؛ مسار الأصل عوّض القيم قبل split، والأفضل fit للتحويلات المتعلمة على train فقط. المسار المحفوظ الأحدث يفصل fit والتحويل بحسب outer train.
- **تدريب فهم:** احسب الناتج من الأرقام الثلاثة، ثم اشرح ليه مش هنحسب 80% من 2,084,722 وننسبها لـV4. لو اتسألت «هل نفس الصفوف اتدرب عليها V4؟» قل إن الدليل الحالي لا يثبت الربط.
- **الانتقال:** «بعد ما فهمنا التنظيف، الموديل محتاج يعرف إيه اللي يدخل له وإيه اللي هيطلعه».

## S09 — Features (X) and Target (y)
- **الفهم:** 91 = 84 رقمية + 6 مستبعدة من المدخل المباشر + 1 Label. الـ6: id وAttempted Cat، وأربعة سياقية Flow ID وSrc IP وDst IP وTimestamp. 88 حقلًا في API/schema = 84 + 4. الـ85 جدول الأصل = 84 + Label. V4 يستخدم الـ84 كلها مرتبة، لا model-based feature selection لاختيار subset أصغر؛ المجموعة الرقمية اختيرت باستبعاد حقول، فلا نقول لم نستبعد أي شيء. مجموع الحلقات التسع 84.
- **الحكي:** مع ظهور الفصل بين X وy، اسأل: «إيه المعلومات اللي نديها للموديل وإيه الإجابة اللي نطلبها منه؟» استخدم duration, packet length, flags كمثال، وقل إن Label هو الإجابة المعروفة أثناء التدريب. عند الحلقة 84 اشرح التنوع دون قراءة كل مجموعة أو شرح feature importance التي تخص S17.
- **الدفاع:** IPs/timestamps قد ترتبط بسيناريو الالتقاط؛ استبعادها من المدخل المباشر يقلل بعض المخاطر ولا يثبت غياب leakage. بعض الحقول تُستخدم في سياق أو grouping الداخلي لا كمدخل classifier. 27 classes عدد الفئات وليس عدد أعمدة المدخل. 
- **تدريب فهم:** لو أمامك جدول فيه 84 feature وLabel، ارسم X (84 عمودًا) وy (عمودًا واحدًا) ثم وضح مكان 4 حقول API السياقية. لماذا Label لا يدخل X؟ لأن ذلك يسرّب الإجابة.
- **الانتقال:** «حتى لو جهزنا الـfeatures صح، هل كل الفئات عندها أمثلة كفاية؟»

## S10 — Target Classes and Imbalance
- **الفهم:** V4 held-out test = 419,996؛ BENIGN = 316,514 أي 75.4% تقريبًا؛ عشر فئات من 27 support أقل من 20. Support عدد الأمثلة الحقيقية من الفئة، وليس عدد التوقعات الصحيحة. الرسم log scale (كل زيادة وحدة في الأساس 10 تعني ×10) حتى نرى الفئات النادرة. 
- **الحكي:** ابدأ من العمود الكبير ثم النادر. «لو موديل قال BENIGN لكل سجل، هيحقق حوالي 75.4% accuracy لكنه مش هيصنف أي فئة هجوم صح». لذلك نحتاج Macro F1 وper-class recall بجانب accuracy.
- **الدفاع:** لو فئة support=1، كل توقع يغير recall بين 0 و100%؛ لو support=2 كل واحد 50 نقطة. Macro F1 متوسط F1 للفئات، ليس F1 المحسوب من macro precision وmacro recall. Weighted F1 يعطي وزنًا بحسب support. Sample weighting يزيد تأثير أخطاء بعض الفئات في التدريب ولا يولد سجلات. Stratify يحافظ تقريبًا على التوزيع ولا يساوي الأعداد. لا تدعي SMOTE أو اختفاء الندرة.
- **تدريب فهم:** افترض 100 سجل، 90 طبيعي و10 هجوم؛ موديل يقول طبيعي دائمًا: accuracy=90% وattack recall=0%. المثال تعليمي لا يصف نتيجة X-IDS. 
- **الانتقال:** «عشان نقيس التعلم بعدل، لازم نفصل الأمثلة اللي هنتعلم منها عن اللي هنختبر عليها».

## S11 — Machine Learning Approach
- **الفهم:** المسار المحفوظ SentinalAI: outer dataset 2,099,976 → outer train 1,679,980 وheld-out test 419,996. Stratified sample من train حجمه 500,000. داخليًا استخدم 400,000 fit و100,000 validation لاختيار V4، ثم refit كامل 500,000. Inner grouping يعتمد directional five-tuple؛ outer split طبقي عشوائي وليس إثبات group-disjoint. Baselines DT/RF تستقبل 88 prepared features، V4 يستخدم 84 رقمية. 
- **الحكي:** اربط ظهور الفرعين بسبب الفصل: «ده الجزء المتاح للتعلم، وده الجزء اللي هنحكم بيه بعد التدريب». وضح أن 1.68M حجم القسم وليس actual fit. مع ظهور الـ500k وضح العينة؛ اختصر التفاصيل الداخلية في العرض الرئيسي واتركها للمناقشة. اذكر النماذج الثلاثة دون إعلان أرقام المقارنة قبل الرفاعي.
- **الدفاع:** random_state=42 بذرة تكرار لا نسبة أو معيار جودة. Validation داخلي لاختيار الإعدادات؛ test للتقييم النهائي المحفوظ. الاختبار ليس مصدرًا لتعلم النموذج. سياسة V4 الموثقة sqrt_cap8: balanced weights ثم جذر تربيعي وتطبيع بالمتوسط وسقف 8؛ لا تغير العدد. تطابق supports لا يثبت هوية كل صف أو استقلال كل المجموعات. لا ندعي إعادة تدريب أو zero leakage.
- **تدريب فهم:** ارسم شجرتي تقسيم منفصلتين، الأولى outer 80/20، والثانية 500k → 400k/100k داخل train فقط. ثم أعد الـ500k للـrefit دون لمس الـ419,996. اشرح لماذا 100k ليست test.
- **الانتقال:** «بعد ما فهمنا مسار التعلم، خلونا نشوف أبسط موديل بياخد قرار إزاي».

## S12 — Decision Tree
- **الفهم:** شجرة واحدة: Root → Decision Nodes → Branches → Leaf. تختار تقسيمات تقلل impurity؛ Gini = 1 − sum(p²). مثال تعليمي 6 طبيعي/4 هجوم يعطي 0.48. Binary split لا يعني binary classification؛ الأوراق يمكنها توقع 27 class. 
- **الحكي:** اتبع المسار المتحرك من الجذر إلى الورقة. وضّح السؤال على feature مثل RST Flag Count، ثم الفرع والـleaf. «الرسمة دي بتوضح منطق القرار، مش الشجرة الفعلية ولا نتيجة موديلنا». لا تخترع threshold أو تفسيرًا سببيًا للـRST. خليك عند قوة الفكرة ومشكلة overfitting.
- **الدفاع:** الشجرة العميقة قد تتعلم تفاصيل خاصة ببيانات التدريب فتضعف مع بيانات جديدة؛ ضبط العمق أو حجم الورقة قد يساعد. لا تنسب إعدادات المسار التاريخي للشجرة المحفوظة دون دليل. Tree models عادة لا تحتاج scaling لمجرد أنها شجرية.
- **تدريب فهم:** ارسم عقدة 6/4 واحسب Gini، وفسّر لماذا تقسيمها إلى أوراق نقية يخفض impurity في المثال، لكن لا يضمن تعميمًا.
- **الانتقال:** «طيب لو قرارنا معتمد على شجرة واحدة، نقدر نقلل حساسيتها إزاي؟»

## S13 — Random Forest
- **الفهم:** Bagging: أشجار متنوعة تتعلم على bootstrap samples مع replacement ومجموعة features مرشحة عشوائيًا عند كل split. عند inference نفس الـflow يدخل كل شجرة؛ scikit-learn RF يجمع متوسط احتمالات الفئات، لا بالضرورة أغلبية labels. الرسم 3/5 BENIGN توضيحي فقط، لا 60% confidence ولا عدد أشجار النموذج الحقيقي. RF المحفوظ 100 شجرة وفق التقرير، لا الخمس المرسومة.
- **الحكي:** مع ظهور الأشجار المتعددة، وضّح إن كل شجرة بتبص لنفس السجل بمنطق تعلم مختلف؛ مع التصويت التعليمي قل الفرق مع التطبيق الفعلي. التنوع والتجميع يقللان variance غالبًا، لكن لا يضمنان منع overfitting أو نجاح كل الفئات النادرة.
- **الدفاع:** في مثال ثنائي، ثلاث أشجار تعطي BENIGN probability=0.51 واثنتان=0.05؛ المتوسط (3×0.51+2×0.05)/5=0.326، رغم أغلبية 3 labels BENIGN. مثال لا يخص نتائج المشروع. RF يجمع أشجار bagging دون بناء كل شجرة لتصحيح loss السابقة؛ Boosting يبني مراحل متتابعة تحسن الخسارة. لا تقارن الأداء كأن الخوارزميات وحدها تختلف.
- **تدريب فهم:** اشرح المثال السابق لصاحبك في جملتين، ثم الفرق بين bootstrap في التدريب ونفس الـflow في inference.
- **Handoff:** «من شجرة واحدة وصلنا لمجموعة أشجار بتجمع قراراتها. طب لو بدل ما نكتفي بالتجميع، بنينا الأشجار بالتتابع عشان نحسن الخسارة؟ عمرو الرفاعي، هنا يبدأ دور XGBoost».

## كارت الأرقام — أهم فرق في فصلك

| الرقم | ماذا يمثل؟ | ما لا يعنيه |
|---|---|---|
| 2,099,976 / 91 / 5 | صفوف المصدر / أعمدته / ملفاته | عدد الهجمات |
| 15,253 + 1 | مكررات وسجل متعارض حُذفوا في الأصل | نفس حذف V4 مؤكد |
| 2,084,722 × 85 | جدول التنظيف الأصلي (84+Label) | مدخل تقسيم S11 |
| 91 = 84 + 6 + 1 | مصدر / ميزات V4 / استبعاد / هدف (84،6،1) | 91 feature للنموذج |
| 88 = 84 + 4 | عقد الإدخال الأحدث | 88 مدخلًا مباشرًا لـV4 |
| 27 | الفئات الممكنة | 27 هجومًا مؤكدًا |
| 316,514 / 419,996 | BENIGN في الاختبار؛ 75.4% | Accuracy |
| 10 / 27 | فئات support أقل من 20 في الاختبار | عدد الأخطاء |
| 1,679,980 / 419,996 | outer train partition / test | fit كامل الـtrain |
| 500k → 400k / 100k → 500k | عينة التدريب / inner fit-validation / refit | test جديد |
| 3/5 | تصويت تعليمي RF | ثقة حقيقية أو عدد الأشجار |

## دفاع شفهي — أسئلة اللجنة
| السؤال | إجابة English قصيرة | مفتاح الفهم |
|---|---|---|
| What does one row represent? | One summarized network flow, not one packet or confirmed attack. | Flow |
| Why does S08 have fewer rows than S11? | S08 documents original cleaning; S11 describes a separately documented saved training run. Their exact row lineage is not established. | مساران |
| Why replace infinity with NaN? | To mark invalid values for subsequent missing-value handling. | لا تحولها لصفر بلا دليل |
| Why 91, 85, 88 and 84? | Source columns, original clean table including label, API fields, and numeric V4 inputs respectively. | الأعداد ليست متضاربة |
| Why separate X and y? | X contains input features; y contains the class labels used as training targets. | لا leakage من label |
| Did you perform model-based feature selection? | No, V4 uses all 84 retained numeric inputs; context fields are excluded from direct model input. | استبعاد لا ranking |
| What is class imbalance? | Unequal class frequencies, which can hide poor minority-class performance. | Support |
| How does weighting help? | It changes the relative contribution of training errors, not the number of samples. | لا SMOTE مزعوم |
| Does stratification balance all classes? | No, it approximately preserves existing class proportions. | حفظ النسب |
| Did V4 fit 1.68 million rows? | No. That is the outer training partition; the recorded final fit used 500,000 rows. | partition ≠ fit |
| Is the outer test group-disjoint? | Not established; group-aware validation was used inside the training sample. | لا zero overlap مزعوم |
| Why use a validation set? | To select model settings without using the held-out test for fitting. | inner vs outer |
| Can a binary decision tree predict 27 classes? | Yes. Binary splits do not restrict the number of possible class labels. | split ≠ class count |
| Does the RF toy vote mean 60% confidence? | No. It is illustrative; the actual RF averages class probabilities. | التصويت مثال |
| How does bagging differ from boosting? | Bagging aggregates diverse trees; boosting adds stages to improve the current objective. | جسر الرفاعي |

## البروفة والتنسيق
راجع الشرح الكامل أولًا، ثم استخدم السكريبت V2 والبطاقات دي حسب احتياجك. متكررّش مقدمة عبد الرحمن؛ استلم سؤال الأمثلة مباشرة. ما تسبقش الرفاعي بنتائج المقارنة؛ الأرقام التدريبية هنا لفهم المسار. لا تكشف شكل التطبيق أو نتائج عينة الديمو. إشارة الحركة مبنية على ظهور العناصر لا مدة إلقاء مقاسة؛ لو ظهرت العناصر أسرع منك، كمّل على الصورة المستقرة. لو اتسألت عن الأعداد المتعارضة، استخدم كارت الأرقام بدل تخمين سبب. ولو الوقت ضيق اختصر أمثلة الأيام وGini، لا تختصر الفرق بين المسارين أو fit/test أو كون الرسومات تعليمية.

| المشهد | بداية/نهاية فعلية | المدة | ملاحظة |
|---|---|---|---|
| S07 + استقبال عبد الرحمن | — | — | — |
| S08 | — | — | — |
| S09 | — | — | — |
| S10 | — | — | — |
| S11 | — | — | — |
| S12 | — | — | — |
| S13 + تسليم الرفاعي | — | — | — |
| الإجمالي | — | — | — |

- [ ] أحمد يشرح المسارين من الذاكرة بلا خلط، ويشرح 91/85/88/84.
- [ ] يتدرب على class imbalance وfit/validation/test وRF probability averaging.
- [ ] عبد الرحمن وأحمد والرفاعي يجربون التسليم بدون تكرار أو فجوات.
- [ ] قياس فعلي على العرض؛ مراجعة وضوح الإلقاء والأسئلة، لا زمن إلزامي الآن.

**الدليل:** مصدر D83 المنشور 17aa48d193d32fd4ed083dddb856c4586404f314، [التحقق الحي](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48994858676)، مرجع V3.3 وشرح S07–13. لم تُجرَ إعادة تدريب أو بروفة بشرية بهذه الحزمة.
