# X-IDS — Presentation Explanation
# الشرح العلمي الكامل للعرض

**الإصدار:** 3.3 — 12 ديسمبر 2026 (مطابق للعرض المنشور D83؛ شرح علمي ومسار تعلم مترابط)  
**المحتوى الحالي:** S01–S24 والختام؛ D59 محفوظ وD80 يوضح النتائج المحفوظة. المحتوى مطابق للنسخة النهائية المنشورة؛ البروفة الشخصية والفعلية لا تزال مطلوبة.  
**الهدف:** مرجع واحد متجدد لجميع أعضاء الفريق، مستقل عن تقسيم المتحدثين. هذا ليس سكريبت إلقاء ولا نصًا للحفظ. يمكن لاحقًا استخراج أي نطاق متتالٍ، مثل S03–S12، لإعداد سكريبت خاص بالمتحدث الذي سيقدمه.

## خريطة الفهم المشتركة — اقرأها قبل أي سكريبت شخصي

**طريقة الدراسة المعتمدة:** كل عضو يقرأ ويفهم S01–S24 كاملة والختام، حتى لو كان سيقدم ستة سلايدات فقط. هذا الملف هو الشرح العلمي المشترك وليس نص إلقاء. بعد الفهم المشترك تُراجع الشروح الشخصية الأربعة المشتقة من نفس المرجع، ثم تُراجع سكريبتات V2 ويُضبط الإلقاء بالبروفة. لا تُستخدم السكريبتات كبديل عن الفهم.

### الفكرة الكاملة في دقيقة واحدة للفهم (ليست مدة إلقاء مقاسة)
X-IDS مشروع بحثي لتصنيف سجلات حركة الشبكة إلى 27 فئة باستخدام Supervised Machine Learning. نبدأ بسجلات Flow موسومة من CIC-IDS2017، ونوضح تنظيف البيانات وتحديد المدخلات والهدف وعدم التوازن. نقارن Decision Tree وRandom Forest وXGBoost، ونستخدم V4 اعتمادًا على نتائج التقييم المحفوظة، ثم نحفظ النموذج وأدواته ونربطها بواجهة React وFastAPI. التطبيق الحالي يحلل سجلات CSV ويعرض الفئة المتوقعة والثقة والملخص. ليس نظام IPS أو التقاطًا حيًا، ولم يثبت تعميم النتائج على شبكة خارجية. شرح التنظيف الأصلي منفصل عن مسار تدريب V4 المحفوظ؛ لا ندمجهما كأنهما تجربة واحدة.

| الفصل | سؤال الفهم الرئيسي | الناتج الذي يُسلَّم للفصل التالي |
|---|---|---|
| 01–06 — Discover | ما المشكلة وما خريطة الحل؟ | نحتاج أمثلة وقياسات موسومة |
| 07–13 — Learn | كيف نفهم البيانات ونعدها للتعلم، وكيف تتعلم الأشجار؟ | Bagging تمهيد لفكرة Boosting |
| 14–19 — Build | لماذا V4، كيف نقيمه، وكيف نحوله إلى خدمة؟ | API يعيد توقعات جاهزة للواجهة |
| 20–24 + Closing — Demonstrate | ماذا يرى المستخدم، وما حدود ما حققناه؟ | خلاصة واقعية ومناقشة |

**قاعدة المناقشة المشتركة:** فرّق دائمًا بين (1) مثال مرسوم تعليميًا، (2) نتيجة اختبار محفوظة بمقياس محدد، (3) تشغيل تطبيق على عينة غير موسومة، (4) تطوير مقترح. لا تُحوّل أي نوع إلى الآخر في الإجابة. افهم لماذا كل سلايد موجود وما علاقته باللي قبله وبعده؛ الإلقاء الفردي يأتي بعد ذلك.

## تحديث D83 — الحفاظ على مفاجأة عرض التطبيق (منشور ومتحقق حيًا)

النسخة النهائية الحالية [D83](https://github.com/Ahmed77khaled/arena-2/tree/17aa48d193d32fd4ed083dddb856c4586404f314) تعرض S20 كرسم مفاهيمي للمخرجات دون صورة الموقع أو أرقام عينة الديمو. أول كشف للواجهة عند تفعيل S21 عمدًا، مع تسجيل ولقطة احتياطية أصليين. نجح [النشر والتحقق الحي](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48994858676): 132/132 ملفًا و48/48 سجل تنقل و4/4 حالات تشغيل الفيديو، دون أخطاء متصفح. لا تُقال نتائج العينة المسجلة قبل ظهورها؛ الأرقام العلمية الخاصة بالاختبار المحفوظ S15–S16 لا تتغير. D81 هو خط الأساس التاريخي قبل تعديل S20.

## مرجع الحالة الحالية — D83/D82

المصدر النهائي المنشور [17aa48d1](https://github.com/Ahmed77khaled/arena-2/tree/17aa48d193d32fd4ed083dddb856c4586404f314)، [الرابط الثابت](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/). نجحت [QA العلمية](https://github.com/Ahmed77khaled/arena-2/actions/runs/48984028026) (132/132 و144/144 و26 حالة متصفح)، [مراجعة العرض الكامل](https://github.com/Ahmed77khaled/arena-2/actions/runs/48984990267) (54 لقطة، 24 سلايد والختام، وضعان)، و[النشر والتحقق الحي D81](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48986197189) (132/132 ملفًا، 48/48 سجلات تنقل، 4/4 تسجيل الديمو). لا إعادة تدريب أو اختبار بروجكتور حقيقي؛ مراحل التدقيق القديمة مراجع تاريخية فقط. تقسيم D82 النهائي: S01–06 عبد الرحمن، S07–13 أحمد، S14–19 الرفاعي، S20–24 والختام الموافي. راجع [فهرس المتحدثين](PRESENTERS/README.md).

| الجزء | التفسير الذي نعتمده في الشرح الحالي |
|---|---|
| S07–S08 | 2,099,976 تدفقًا في خمسة ملفات، 91 عمود مصدر؛ مسار التنظيف الأصلي D59 حذف 15,253 تكرارًا وسجلًا متعارضًا فأصبح 2,084,722 ×85. S07/S08 منشوران D78؛ لا ندّعي اتصال هذا الجدول مباشرة بتقسيم V4. |
| S10–S11 | اختبار SentinalAI المحفوظ 419,996، قسم تدريب 1,679,980 من 2,099,976؛ التدريب الفعلي 500,000. 88 مدخل baseline مقابل 84 لـV4، وليس كل الـ1.68 مليون fit. التقسيم stratified random؛ group-aware للتحقق الداخلي من V4 فقط. |
| S15–S16 | D80 يتيح عرض نتائج SentinalAI المحفوظة في وحدة منفصلة؛ ليست إعادة تدريب جديدة. المقارنة والمصفوفة تعرضان النتائج المحفوظة في النسخة المنشورة. تقارير DT/RF تطابق دعم الفئات الـ27 في مصفوفة V4، لكن لم نفحص هوية الصفوف فرديًا. لا نختزل فرق الأداء في الخوارزمية وحدها. |
| S17 | Gain من V4 المحفوظ، 43.33% لأعلى أربع ميزات؛ لا تعني دقة أو تفسيرًا سببيًا. |
| S18–S19 | اختبارات التطبيق المحلي الفعلية نجحت سابقًا: 8/8 API، عينة normal 100 وعينة مختلطة 50، تشغيل محلي وليس خدمة إنتاج أو تجربة جديدة. الشارة Local runtime/API tested محفوظة في D83. |
| S20–S24 | تمهيد مفاهيمي في S20 ثم عرض عملي لعينة غير موسومة في S21، ثم حدود البحث والعمل المستقبلي وخلاصة benchmark المحفوظ؛ لا تعميم على شبكات خارجية أو إثبات منع هجمات. |

### جدول S15 الحالي (نتائج محفوظة، لا rebuilt)

| Model | Accuracy | Macro Precision | Macro Recall | Macro F1 |
|---|---:|---:|---:|---:|
| Decision Tree | 77.21% | 54.14% | 29.15% | 20.19% |
| Random Forest | 99.90% | 82.53% | 81.68% | 81.50% |
| XGBoost V4 | 99.91% | 90.98% | 87.68% | 88.69% |

الجدول من baseline report وV4 final comparison المثبتين في [savedEvaluation.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/shared/data/savedEvaluation.ts). مجموعة الاختبار بحسب التقارير 419,996 و27 فئة. لا نؤكد تطابق كل صف أو مقارنة متحكمًا فيها للـfeatures؛ D52 rebuilt manifest يبقى Pending مستقلًا. في S16: 419,629 صحيحة، 367 خطأ، 142 Portscan→Infiltration - Portscan و100 عكسها و36 Web Attack - XSS - Attempted→Web Attack - Brute Force - Attempted؛ فئتان support موجب وrecall صفر (1 و7). كل الـ729 خانة أُعيد جمعها وطابقت المقاييس. الأرقام المعروضة من المصفوفة، لا من نتيجة الديمو.

## طريقة استخدام المرجع

لكل سلايد: ما يظهر بالفعل، شرح المحتوى والمصطلحات، مثال عند الحاجة، العلاقة بالمشروع الحقيقي، حدود المعلومة، وأسئلة للفهم. اقرأ بالترتيب وافهم السبب وراء كل خطوة؛ لا تحفظ صياغة بعينها. الأمثلة التعليمية ليست نتائج تجارب جديدة.

## المصادر المعتمدة

| المصدر | الإصدار المثبت |
|---|---|
| المستودع العلمي والتطبيقي SentinalAI (المشار إليه باسم Essential AID في المحادثة) | [main — 9d825580](https://github.com/amrelref3iy/SentinalAI/tree/9d825580ac4653cfb84d9c61ed8dffd2db54b848) |
| محتوى S01–S06 بعد التصحيح والاختبار | [20200818](https://github.com/Ahmed77khaled/arena-2/tree/20200818fbdfd6bfa37799f91c8ade1a61644bb2) |
| دليل الاختبارات للنسخة المصححة | [CI 48848001770](https://github.com/Ahmed77khaled/arena-2/actions/runs/48848001770): Build، 129/129، 6/6 Chromium |
| تقرير التدقيق التفصيلي | [PRESENTER_01_CONTENT_AUDIT.md](PRESENTER_01_CONTENT_AUDIT.md) |

**تنبيه النسخ:** دمج S04–S06 على المصدر f1990ae7d0e12f7fa405bc08b351804235122a6d منشور وفق [CI 48860933943](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943) الناجح بما فيه خطوة التحقق من الملفات الحية والمتصفح. لم نجر اختبارًا حيًا مستقلًا هنا. S08 معتمد كما هو وفق إفادة الفريق ودليل التنظيف الأصلي؛ لا نخلط ذلك مع أرقام تقسيم V4 المحفوظة. [خطة الدمج للرابط الثابت](STABLE_PRESENTATION_HANDOFF.md). لا يعني التدقيق إعادة تدريب النماذج أو تشغيل التطبيق فعليًا أو إثبات الأداء على شبكة حقيقية.

## الفهرس وحالة الإنجاز

| السلايد | العنوان | حالة الشرح |
|---|---|---|
| [S01](#s01--opening--academic-supervision) | Opening & Academic Supervision | مكتمل — مدقق؛ طريقة الشرح وافق عليها المستخدم |
| [S02](#s02--our-team) | Our Team | مكتمل — مدقق |
| [S03](#s03--introduction) | Introduction | مكتمل — مدقق |
| [S04](#s04--problem-statement) | Problem Statement | مكتمل — مطابق للنسخة المصححة |
| [S05](#s05--project-objectives) | Project Objectives | مكتمل — مطابق للنسخة المصححة |
| [S06](#s06--system-architecture) | System Architecture | مكتمل — مطابق للنسخة المصححة |
| [S07](#s07--dataset-overview) | Dataset Overview | 2,099,976 / 91 / 5؛ تسمية CIC-IDS2017 العامة منشورة |
| [S08](#s08--data-preprocessing) | Data Preprocessing | مسار التنظيف الأصلي D59، منشور بوسم Original |
| [S09](#s09--feature-engineering-features-x-and-target-y) | Feature Engineering | 84 مدخلًا وLabel؛ 88 حقل API |
| [S10](#s10--class-imbalance-target-classes-and-imbalance) | Class Imbalance | اختبار V4 الحالي، 419,996 |
| [S11](#s11--machine-learning-approach) | Machine Learning Approach | مسار التدريب المحفوظ؛ 500k fit |
| [S12](#s12--decision-tree) | Decision Tree | مثال تعليمي |
| [S13](#s13--random-forest) | Random Forest | مثال تعليمي |
| [S14](#s14--xgboost) | XGBoost | مثال تعليمي وإعداد V4 |
| [S15](#s15--model-comparison) | Model Comparison | saved evaluation منشور |
| [S16](#s16--confusion-matrix) | Confusion Matrix | 27×27 saved V4 منشورة |
| [S17](#s17--feature-importance) | Feature Importance | saved V4 gain منشور |
| [S18](#s18--model-integration) | Model Integration | تكامل محلي مختبر |
| [S19](#s19--api-integration) | API Integration | API محلي مختبر |
| [S20](#s20--dashboard-interface) | Dashboard Interface | رسم مفاهيمي للمخرجات؛ الكشف الحقيقي عند S21 (D83) |
| [S21](#s21--system-demonstration) | System Demonstration | تسجيل التشغيل المحلي مختبر |
| [S22](#s22--limitations) | Limitations | حدود الأدلة الحالية |
| [S23](#s23--future-work) | Future Work | مقترحات غير منفذة |
| [S24](#s24--conclusion) | Conclusion | خلاصة benchmark المحفوظ |
| Closing | Thank You | غير مرقم |

---

## S01 — Opening & Academic Supervision

**مكان السلايد في القصة:** نبدأ بسؤال المشروع: إزاي نفرّق بين حركة الشبكة الطبيعية وحركة تستحق التحقيق؟ الدرع يرمز لفكرة الكشف، لا لحماية مؤكدة. العنوان والإشراف يعرّفان المشروع، وبعدهما ننتقل إلى الناس اللي بنوه.

**الربط بما بعده:** الخطوة التالية: مين الفريق، وإيه الرحلة اللي هيشرحها؟

### 1. الهدف وما يظهر في السلايد
تعريف الجمهور بهوية المشروع ومجاله: **CYBERSECURITY RESEARCH**، اسم **X-IDS**، العنوان **Network Intrusion Detection System Using Machine Learning**، والوصف **Intelligent Network Traffic Classification and Cyber Attack Detection**. يلي ذلك الإشراف الأكاديمي في مشهد انتقالي غير مرقم، ثم الفريق.

- X-IDS هو اسم المشروع. IDS اختصار لـ Intrusion Detection System؛ لا يوجد تعريف موثق لتوسعة حرف X.
- Cybersecurity هو مجال حماية الأنظمة والشبكات والبيانات من التهديدات.
- Network Intrusion Detection System هو نظام يهدف إلى اكتشاف مؤشرات الأنشطة المشبوهة في الشبكة.
- Machine Learning يعني تعلم الأنماط من أمثلة سابقة واستخدام نموذج متدرب لتصنيف أمثلة جديدة.
- Traffic Classification يعني تحديد الفئة التي يتوقع النموذج أن ينتمي إليها سجل حركة الشبكة؛ مثل BENIGN أو إحدى الفئات المرتبطة بالهجمات.

### 2. الفكرة العلمية للمشروع
المشروع الحالي ليس برنامجًا يقرأ كل حزمة مباشرةً من كارت الشبكة؛ هو نظام أكاديمي يتعامل مع سجلات Network Flow في ملف CSV. كل سجل يمثل تدفقًا ملخصًا بقياسات رقمية مثل المدة وعدد الحزم والأحجام والمعدلات. خلال التدريب يتعلم النموذج العلاقة بين هذه القياسات والـ Label المعروف. عند الاستخدام يتلقى سجلًا جديدًا ويخرج predicted class ودرجة ثقة النموذج.

مثال تعليمي: تدفق عادي قد يكون اتصال متصفح بخادم، بينما تدفقات مرتبطة بمحاولة تعطيل خدمة قد تحمل أنماطًا مختلفة. لا يمكن الجزم بالفئة من قياس واحد؛ النموذج يعتمد مجموعة خصائص، وقد يخطئ.

### 3. معنى الإشراف والأنيميشن
البيانات الإدارية التي أكدها المستخدم: Dr. Lamiaa Elmenshawy — Project Supervisor؛ Eng. Aml Yasser — Teaching Assistant؛ Higher Institute for Engineering and Technology at Manzala؛ Academic Year: 2025–2026. هذه ليست بيانات علمية مستخرجة من نموذج ML. حركة الشبكة وتكوين الدرع وعبارة System online تمثيل بصري لفكرة المشروع، وليس اختبار API أو مراقبة حقيقية أو إثبات حماية.

### 4. الفرق بين IDS وIPS
IDS يكتشف أو يبلّغ عن نشاط قد يكون مشبوهًا. IPS يتدخل لمنع أو تقييد حركة مرور وفق سياسة حماية. المشروع الحالي لا يحظر حركة الشبكة ولا يطبق IPS؛ ميزات logging طويل الأجل وIPS وcloud deployment معروضة في التطبيق كخطط مستقبلية، لا كوظائف جاهزة. لا تساوي prediction إثبات وقوع حادثة.

### 5. أسئلة فهم
- What does IDS stand for? — Intrusion Detection System.
- Does X-IDS capture live network traffic? — No, the current application analyzes uploaded CSV network-flow records.
- What is the difference between IDS and IPS? — IDS detects or reports suspicious activity; IPS can take preventive action.
- Is the shield animation a real demonstration? — No, it illustrates the concept.

**المراجع:** [OpeningSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/01-opening/OpeningSlide.tsx)؛ [SupervisionBridge.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/01-opening/SupervisionBridge.tsx)؛ [README العلمي](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md).

---

## S02 — Our Team

**مكان السلايد في القصة:** الفريق خمسة أعضاء وأربعة متحدثين، لكن المشروع قصة واحدة وليس أربعة مشاريع. نفهم الأدوار من غير ما نخلط بين عناوين كروت الفريق وحدود الفصول المعتمدة.

**الربط بما بعده:** الخطوة التالية: نفهم أولًا ما الذي يراه نظام كشف التسلل أصلًا.

### 1. الهدف وما يظهر
السلايد تعرض خمسة كروت لأعضاء الفريق وتقول: Five team members. One network security project. أربعة كروت تحمل Presenter؛ أسماء العرض مختصرة، والأسماء الكاملة في بيانات الفريق. الأسماء والتقسيم ليسا نتيجة نموذج تعلم آلة.

| الاسم المعروض | الاسم الكامل في المصدر | موضوع العرض الظاهر |
|---|---|---|
| Abdul Rahman Nasr | Abdul Rahman Nasr Aboelhamayel | Introduction & System Architecture |
| Ahmed Elfalah | Ahmed Khaled Elfalah | Dataset & Data Preprocessing |
| Amr Elrefaiy | Amr Yasser Elrefaiy | ML Models & Evaluation |
| Amr Elmowafy | Amr Hossam Elmowafy | System Implementation & Live Demo |
| Aya Mosleh | Aya Ahmed Mosleh | لا يوجد عنوان لموضوع تقديم؛ عضو كامل وغير متحدث |

### 2. معنى موضوعات العرض
Introduction & System Architecture: تعريف المشكلة والأهداف، وإعطاء صورة كبيرة عن رحلة البيانات حتى النتائج.
Dataset & Data Preprocessing: مصدر السجلات، تنظيف البيانات وإعداد المدخلات للتدريب.
ML Models & Evaluation: فهم النماذج المستخدمة ومقارنة النتائج وتقييم الأخطاء، وليس قراءة accuracy وحدها.
System Implementation & Live Demo: دمج النموذج بالتطبيق والـAPI والواجهة وشرح استخدامه. وجود كلمة Live Demo في بطاقة الفريق يوضح الموضوع العام ولا يثبت تشغيلًا حيًا أمام اللجنة. S20/S21 منفذان ومنشوران في D83؛ اختبارات التسجيل ناجحة، والتطبيق الحي يحتاج بروفة فعلية.
آية عضو أساسي في الفريق، وعدم قيامها بالإلقاء لا يعني أنها ليست مشاركة في المشروع.

### 3. العلاقة بباقي العرض
ترتيب المواضيع يساعد في فهم قصة المشروع من المشكلة إلى البيانات ثم النموذج ثم التطبيق. هذه العناوين ملخصات عرض عامة محفوظة، وليست نطاقات D82 الدقيقة أو إثباتًا مستقلًا لمساهمة كل شخص في كتابة كل مكون. عند تغيير التقسيم، تُراجع بطاقة الموضوع فقط إذا أصبحت غير مناسبة؛ الشرح العلمي المرقم لا يعتمد على اسم المتحدث.

### 4. حدود الدقة
أسماء العرض والعضوية مستندة إلى deck.ts وteamDisplay.ts وتأكيد المستخدم. ملف presentation-topics.md الداخلي القديم يذكر اسم Aya Nofal؛ لا نعتمده لأن سجل الفريق الفعلي والكارت وتأكيد المستخدم جميعها Aya Ahmed Mosleh. لم نغير ذلك الملف أو أي كود في هذه المرحلة. الـCyber Scanning مجرد مؤثر بصري لتعريف أعضاء الفريق.

### 5. أسئلة فهم
- How many members and presenters? — Five team members, four presenters.
- How is the project organized? — Data preparation, machine-learning development/evaluation and application integration.
- Does the presenter badge prove implementation ownership? — No; the team should confirm actual contributions separately.

**المراجع:** [deck.ts](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/deck.ts)؛ [teamDisplay.ts](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/02-team/teamDisplay.ts)؛ [TeamSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/02-team/TeamSlide.tsx).

---

## S03 — Introduction

**مكان السلايد في القصة:** الوحدة التي نتعامل معها هي الـNetwork Flow: مجموعة قياسات تلخص اتصالًا، وليست حكمًا على كل packet. الموديل يتعلم علاقة القياسات بالفئة من سجلات موسومة، ثم يتوقع فئة سجل جديد.

**الربط بما بعده:** الخطوة التالية: لماذا التصنيف صعب رغم توفر تلك القياسات؟

### 1. ماذا تعرض السلايد؟
ثلاث أفكار مترابطة، مع رسم للشبكة وحركة حزم مصورة: Network Traffic، Network Intrusion، Why Automate. العبارة العلمية المعتمدة الأولى: “Network flows summarize traffic patterns such as duration, rate and packet size.” توجد إشارتان مرئيتان إلى Normal traffic (BENIGN) وSuspicious traffic (ATTACK)، وML ANALYZES FLOW FEATURES ثم SCAN COMPLETE. الرسم موسوم CONCEPTUAL TRAFFIC MODEL.

### 2. Network Traffic — ما حركة الشبكة؟
هي البيانات المتبادلة بين الأجهزة عبر الشبكة. الـPacket وحدة من البيانات المنقولة، أما الـFlow فهو تجميع للحزم المرتبطة بتدفق أو اتصال وفق تعريف أداة تجميع التدفقات. غالبًا يُميز التدفق باستخدام معلومات مثل المصدر والوجهة والمنافذ والبروتوكول، ويُلخّص في سجل يحمل قياسات. لا يعني ذلك أن كل packet هي صف مستقل، أو أن كل عملية تصفح تنتج تدفقًا واحدًا فقط.

أمثلة خصائص موجودة بالفعل في feature_metadata.json:

| الخاصية | المعنى |
|---|---|
| Flow Duration | المدة الزمنية للتدفق |
| Flow Bytes/s | معدل البايتات في الثانية |
| Flow Packets/s | معدل الحزم في الثانية |
| Fwd Packet Length Mean | متوسط طول الحزمة في الاتجاه الأمامي |
| Total Fwd Packet | عدد الحزم في الاتجاه الأمامي |
| Flow IAT Mean | متوسط الزمن بين الحزم |

IAT تعني Inter-Arrival Time. وجود معدلات وأحجام ومدد يسمح بتحليل نمط التواصل دون الاعتماد على محتوى الـpayload نفسه. الاتجاه الأمامي والخلفي يتعلقان باتجاه التدفق كما عرفته أداة الاستخراج، لا بصفة المهاجم والضحية.

### 3. Network Intrusion — لماذا ليست كل الحركة متشابهة؟
هناك حركة طبيعية مثل التواصل العادي مع خدمة، وهناك حركة مرتبطة بمحاولات تعطيل الخدمة أو الوصول غير المصرح به أو الاستكشاف أو غيرها من الأنشطة. BENIGN هو اسم الفئة الطبيعية في الداتا. ATTACK في الرسم تلخيص بصري للفئات المرتبطة بالهجوم؛ النموذج الفعلي متعدد الفئات وليس مجرد مخرج ثنائي.

مثال توضيحي فقط: إذا وُجد معدل حزم مرتفع جدًا فقد يكون بسبب ضغط استخدام مشروع، أو نشاط غير طبيعي. لذلك ارتفاع المعدل وحده لا يثبت الهجوم. النموذج يدرس مزيجًا من الخصائص، ولا تكون كل التهديدات سريعة أو واضحة.

### 4. Why Automate — لماذا التعلم الآلي؟
كميات سجلات الشبكة قد تكون كبيرة بحيث يصعب فحصها يدويًا. Supervised Machine Learning يستخدم أمثلة تحتوي على Features وLabel أثناء التدريب. بعد التدريب، يقدّم توقعًا لفئة سجل لم يُعطَ له label في وقت الاستخدام. الهدف مساعدة التحليل وتخفيف العبء، لا الاستغناء عن مراجعة الأخطاء أو ضمان الكشف عن كل هجوم.
المشروع يستخدم CSV flow records، والأنيميشن الذي يحرك الحزم أو شريط scan لا يمثل لقطات من مرور حي أو نتائج حقيقية للنموذج.

### 5. مثال لفهم الفرق بين المدخلات والمخرجات
مثال مبسط غير مأخوذ من الداتا: سجل مدته ثانيتان وفيه 20 حزمة؛ المعدل المبسط 10 packets/s إذا حسبناه على نفس الفترة. هذه خاصية input. أما BENIGN أو Portscan فهو label يمكن أن يكون معروفًا أثناء التدريب أو متوقعًا أثناء inference. الحساب للتوضيح وليس بيانات فعلية أو قاعدة كشف.

### 6. أسئلة فهم
- What is the difference between a packet and a flow? — A packet is a unit of transferred data; a flow record summarizes related packets.
- What are flow features? — Numerical measurements such as duration, packet counts, rates and lengths.
- Does a high packet rate prove an attack? — No, legitimate traffic may also have high rates.
- Why automate traffic classification? — To help analyze large volumes and identify patterns efficiently.
- Is the animation real traffic? — No, it is a conceptual illustration.

**المراجع:** [IntroSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/03-introduction/IntroSlide.tsx)؛ [traffic.ts](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/shared/data/traffic.ts)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [README](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md).

---

## S04 — Problem Statement

**مكان السلايد في القصة:** المشكلة متعددة الفئات، مع تفاوت شديد في عدد أمثلتها. وجود 75.4% BENIGN في اختبار V4 المحفوظ يجعل الدقة وحدها مؤشرًا ناقصًا. لا نخلط بين توزيع الفئات والدقة.

**الربط بما بعده:** الخطوة التالية: نترجم المشكلة لأهداف تنفيذية يمكن قياسها.

### 1. ماذا تعرض السلايد؟
لوحتان: Normal Traffic (BENIGN) وMalicious Traffic. الرقم 75.4% of the test set مقابل 26 attack-related labels. الأمثلة المعروضة: DoS/DDoS، Portscan، Botnet، Infiltration، Brute force، Web attacks. الخلاصة: Identify attack-related traffic while minimizing false alarms.

### 2. مصدر الرقم 75.4% والتحقق منه
أعدنا قراءة مصفوفة الالتباس المحفوظة لـ XGBoost V4 Group-Aware عند الإصدار العلمي المثبت. عدد السجلات الفعلية في الصف BENIGN هو مجموع جميع خلايا ذلك الصف، وليس الخانة القطرية فقط:

| القيمة | العدد |
|---|---:|
| إجمالي سجلات الاختبار | 419,996 |
| Actual BENIGN | 316,514 |
| Actual non-BENIGN | 103,482 |
| Predicted correctly as BENIGN (خانة BENIGN القطرية) | 316,501 |

316,514 ÷ 419,996 × 100 = 75.36119391613254% ≈ **75.4%**.

النسبة هي توزيع فئة BENIGN في مجموعة الاختبار المحفوظة تحديدًا، لا دقة النموذج، ولا نسبة طبيعية مؤكدة للإنترنت كله. مجموع الفئات الأخرى 24.6% تقريبًا. الخانة القطرية مختلفة لأنها تستبعد السجلات الطبيعية التي صنفها النموذج خطأً على أنها فئات أخرى. لا نستنتج من هذا الرقم وحده أداء جميع الفئات.

### 3. ما معنى 26 attack-related labels؟
عدد الفئات في metadata = 27، منها BENIGN و26 فئة أخرى مرتبطة بالهجمات، وبعضها يحمل لاحقة Attempted. التعبير الدقيق attack-related labels لأن أكثر من label يمكن أن يرتبط بالعائلة نفسها؛ لا نقول 26 نوع هجوم مختلف تمامًا أو 26 هجومًا وقع بالفعل.

شرح العائلات الظاهرة:
- DoS/DDoS: أنشطة تهدف لتعطيل توفر الخدمة أو إغراقها؛ DDoS يرتبط بمصادر موزعة.
- Portscan: استكشاف المنافذ والخدمات؛ قد يكون مشروعًا في سياق اختبار مصرح به، لذلك السياق مهم.
- Botnet: نشاط مرتبط بأجهزة مُتحكم بها بصورة منسقة.
- Infiltration: فئات مرتبطة بالتسلل أو محاولات الوصول غير المصرح به.
- Brute force: محاولات تخمين بيانات الوصول بصورة متكررة، ومنها بعض تسميات FTP/SSH أو الويب.
- Web attacks: فئات تستهدف تطبيقات الويب، مثل SQL Injection وXSS في الداتا.
هذه أمثلة للعائلات الموجودة وليست القائمة الكاملة للـ27 labels.

### 4. التحدي: Class Imbalance وFalse Alarms
Class Imbalance يعني تفاوت عدد الأمثلة بين الفئات. BENIGN يمثل غالبية الاختبار، وبعض الفئات الأخرى نادرة جدًا. لذلك قد يبدو accuracy مرتفعًا رغم ضعف التنبؤ بفئات نادرة. مثال تعليمي: نموذج يختار BENIGN دائمًا على مجموعة الاختبار هذه سيحقق accuracy يقارب 75.4% دون كشف أي فئة مرتبطة بهجوم؛ وبالتالي لا تكفي accuracy وحدها.

عند تحويل المشكلة مؤقتًا إلى Attack مقابل BENIGN لشرح الأخطاء:
- False Positive (FP): سجل طبيعي صُنّف كمرتبط بهجوم، فيمكن أن ينتج إنذار كاذب.
- False Negative (FN): سجل مرتبط بهجوم صُنّف طبيعيًا، فيمكن أن يفوت التنبيه عنه.
وفي تقييم multi-class يمكن أيضًا أن يُخطئ النموذج في تحديد أي فئة هجوم بالضبط؛ قد يظل على مستوى الثنائي Attack لكنه مخطئ في الفئة التفصيلية.

هدف المشروع تقليل الإنذارات الكاذبة مع اكتشاف الفئات المرتبطة بالهجوم. لا نعد بعدم وجود أخطاء أو كشف جميع التهديدات. التقييم التفصيلي بالـprecision وrecall وmacro F1 والـconfusion matrix يأتي في السلايدات المختصة لاحقًا.

### 5. أسئلة فهم
- What does 75.4% represent? — The actual BENIGN share of the held-out test set, not model accuracy.
- Why are there 26 attack-related labels? — There are 27 labels in total including one BENIGN label; several labels distinguish attempted variants.
- What is a false positive? — A benign flow predicted as an attack-related class in the binary attack-versus-benign view.
- Why is accuracy alone insufficient? — Majority classes can dominate the metric and hide poor rare-class detection.

**المراجع:** [ProblemSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/04-problem/ProblemSlide.tsx)؛ [V4 confusion matrix CSV](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [مراجعة S04](PRESENTER_01_S04_REVIEW.md).

---

## S05 — Project Objectives

**مكان السلايد في القصة:** الأهداف تجمع بين فهم البيانات وتجهيزها، مقارنة ثلاثة نماذج، تصنيف 27 فئة وإيصال النتيجة للمستخدم. النجاح ليس مجرد تدريب موديل، بل الوصول إلى تطبيق مفهوم في حدود البحث.

**الربط بما بعده:** الخطوة التالية: كيف تنتظم تلك الأهداف في نظام واحد؟

### 1. الهدف وما يظهر
المجال: Artificial Intelligence & Cybersecurity؛ نوع المهمة: Machine Learning — Classification. خمس مراحل متتابعة: Analyze، Prepare، Train، Detect، Deliver. الرسالة: From network flow records to a predicted class.

### 2. Analyze — Study labeled CIC-IDS2017 network-flow records
نبدأ بالداتا التي يحتوي كل سجل تدريبي فيها على قياسات ومعه Label. ندرس الأعمدة، القيم، توزيع الفئات، ونفهم خصائص البيانات قبل اختيار نموذج. المستودع يوثق CIC-IDS2017 ويحتوي notebooks للتحليل والإعداد. لا ندعي أن البيانات قياس لحركة الشبكة الحالية للجمهور أو أن استخدام داتا معروفة يثبت الأداء في كل بيئة. المصدر يثبت مجموعة البيانات المستخدمة بالاسم، وليس أن جميع نتائج الأبحاث الخارجية تنطبق عليها.

### 3. Prepare — Prepare 84 numeric inputs for XGBoost V4
المدخلات (Features أو X) تصف السجل، بينما Target أو y هو Label. نموذج V4 النهائي يستخدم 84 مدخلًا رقميًا بالترتيب المحفوظ. الـAPI والواجهة يتوقعان 88 حقلًا؛ الأربعة الإضافية هي Flow ID وSrc IP وDst IP وTimestamp. وجود هذه الأربعة في schema لا يعني أن V4 يستخدمها في قراره النهائي. الكود يعالج المدخلات ثم ينتقي ترتيب 84 ميزة رقمية للنموذج، ويستبعد الأربعة المذكورة.
لا نخلط بين 84 features و27 classes. الأول عدد عناصر وصف كل سجل في مدخل النموذج؛ الثاني عدد الفئات الممكنة في المخرج. ولا نقول إن كل النماذج الثلاثة تعمل على 84 مدخلًا، فهذه العبارة تخص V4 تحديدًا. حذف المعرفات والسياق قد يقلل اعتماد النموذج على سمات خاصة ببيئة الالتقاط، لكنه لا يضمن غياب leakage أو التعميم.

### 4. Train — Compare three machine learning models
التدريب هو تعلم أنماط من أمثلة تحتوي على labels. المقارنة الموجودة تشمل Decision Tree وRandom Forest وXGBoost؛ النموذج الذي تستخدمه الواجهة الحالية هو XGBoost V4 Group-Aware. Decision Tree نموذج شجري منفرد؛ Random Forest مجموعة أشجار تُجمّع قراراتها؛ XGBoost طريقة gradient boosting تعتمد بناء أشجار تتابعيًا لتحسين التنبؤ. هذه تعريفات عامة؛ تفاصيل المقارنة والأرقام والمفاضلة تأتي في سلايدات النماذج، ولا نعلن أن النموذج أفضل مطلقًا على أي بيانات.
التقييم يتم باستخدام البيانات والنتائج المحفوظة في المشروع، وليس إعادة تدريب النموذج كلما أُدخل CSV جديد.

### 5. Detect — 27 classes: BENIGN and 26 attack-related classes
المهمة multi-class classification. النموذج يتوقع label من مجموعة التسميات التي تعلمها. واجهة المستخدم قد تجمع مخرجاته إلى Benign/Attack لإظهار ملخص ثنائي، لكنها تعرض الفئات التفصيلية أيضًا. التصنيف المحدد لا يمثل إثبات حادث أو شدة هجوم. 27 تشمل الفئة الطبيعية وفئات Attempted ضمن التسميات الأخرى.

### 6. Deliver — Show predictions in an easy-to-use dashboard
الهدف النهائي تحويل عمل ML إلى تطبيق قابل للاستخدام: واجهة React تعرض نتائج تحليل ملف CSV وتسمح بعرض الفئات والملخصات والبحث والتصفية والتصدير. الـFastAPI يربط الواجهة بخدمة التنبؤ. Confidence هو أكبر احتمال فئة يخرجه النموذج، وليس درجة خطورة الهجوم أو احتمالًا مثبتًا لوقوع حادثة. الكود يدعم هذه الوظائف، لكن هذا التدقيق ليس اختبار تشغيل فعليًا ولا دراسة تجربة مستخدم.

### 7. أسئلة فهم
- Why are there 88 input fields but only 84 V4 features? — Four context fields are part of the upload/API schema but excluded from V4's model inputs.
- What is the difference between X and y? — X contains input features; y is the known class label during training.
- What type of ML task is this? — Supervised multi-class classification.
- Which model does the dashboard currently use? — XGBoost V4 Group-Aware.
- Does every upload train a new model? — No, it uses saved inference artifacts.

**المراجع:** [ObjectivesSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/05-objectives/ObjectivesSlide.tsx)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [model_service.py](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/services/model_service.py)؛ [App.jsx](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/frontend/src/App.jsx)؛ [README](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md).

---

## S06 — System Architecture

**مكان السلايد في القصة:** المراحل الثلاث تربط الإعداد بالتطوير بالتطبيق. التدريب ينتج نموذجًا وأدوات محفوظة؛ التوقع يستخدمها دون إعادة التدريب. الرسم خريطة دورة حياة، وليس حركة كل طلب API.

**الربط بما بعده:** جسر الفصل الأول إلى الثاني: عرفنا المشكلة والحل كخريطة؛ نحتاج الآن أمثلة يستطيع المحرك التعلم منها.

### 1. ماذا تعرض السلايد؟
رسم مكون من 9 عقد موزعة على ثلاث مراحل: Data Preparation، Model Development، Application / Inference. النص المعتمد: From dataset preparation to CSV-based prediction، واسم الرسم SYSTEM LIFECYCLE. الأرقام والأسهم تتبع دورة حياة بناء النظام ودمجه، لا اتجاه كل request أثناء الاستخدام.

### 2. المرحلة الأولى — Data Preparation
**01 — CIC-IDS2017 Flow Dataset:** مصدر سجلات الشبكة ذات القياسات والـlabels. المستودع يوثق إعداد ملفات CSV المأخوذة من مجموعة CIC-IDS2017. التسمية العامة هي المثبتة؛ لم نثبت رسميًا اسم نسخة enhanced معينة من المصدر، لذلك لا نضيف الاسم القديم Enhanced.

**02 — Data Preprocessing:** جعل البيانات قابلة للاستخدام، مثل التعامل مع القيم المفقودة وغير المنتهية وتنسيق أنواع الحقول. الكود الفعلي في خدمة التنبؤ يحوّل المدخلات الرقمية ويتعامل مع NaN باستخدام imputer محفوظ؛ ويعالج حقول السياق أيضًا وفق الـschema. لا نستبدل القيم أو ندرب imputer جديدًا عند كل inference.

**03 — Feature Preparation:** تحديد أعمدة X والـLabel y وترتيب المدخلات وتجهيز البيانات للتدريب والتقييم. metadata يثبت 1,679,980 سجلًا في قسم التدريب و419,996 سجل اختبار بعد الإعداد؛ V4 config يسجل 500,000 صف لإعادة التدريب النهائية. الـ88 حقلًا في schema تختلف عن الـ84 رقمية النهائية لـV4. إعداد الميزات هنا لا يعني أن النموذج أجرى feature selection قائمًا على الأهمية لاختيار مجموعة فرعية من الـ84؛ V4 يستعمل المجموعة الرقمية المحفوظة كاملةً.

### 3. المرحلة الثانية — Model Development
**04 — Model Training:** استخدام البيانات التدريبية لتعلم العلاقة بين X وy. تشمل المقارنة DT وRF وXGBoost. تدريب V4 واختيار مرشحه تمّا ضمن workflow موثق؛ Group-aware validation يتعلق باختيار المرشح باستخدام تجميع قائم على five-tuple، وليس وحده إثبات أن الاختبار الخارجي group-disjoint أو أن النموذج يعمم على شبكة جديدة.

**05 — Model Evaluation:** تطبيق النموذج على بيانات اختبار منفصلة عن التدريب بحسب split المحفوظ، مقارنة التوقعات بالـlabels الحقيقية، واستخدام confusion matrix وmetrics. لا نخلط بين training performance وheld-out test performance، ولا نجعل تقييم الداتا benchmark ضمانًا لأداء النظام في الواقع.

**06 — Saved Inference Artifacts:** بعد التطوير نحتفظ بمكونات إعادة الاستخدام: نموذج V4 المتدرب، label encoder الذي يربط أرقام الفئات بالأسماء، preprocessing adapter/pipeline الذي يحافظ على نفس طريقة إعداد البيانات وترتيب الميزات، بالإضافة إلى schema/config/metadata. النموذج وحده لا يكفي إذا اختلفت المدخلات أو mapping الفئات. الكود يتحقق عند تحميل الملفات من ترتيب المدخلات وعدد الميزات والفئات وتوافق الـartifacts.

### 4. المرحلة الثالثة — Application / Inference
**07 — FastAPI Backend:** يستقبل طلبات التنبؤ في POST /predict، ويمررها لخدمة ModelService؛ يوجد أيضًا /health لفحص الجاهزية. يستخدم backend الملفات المحفوظة، يتحقق من الخصائص ويعدّها ثم يستدعي النموذج.

**08 — React Frontend:** واجهة رفع ملف CSV، فحص الأعمدة، وإرسال كل سجل للـAPI مع model=xgboost. عمود Label ليس مطلوبًا للتنبؤ؛ الواجهة تستبعده إن وجد. لا تُرسل البيانات إلى training pipeline لإعادة تدريب النموذج.

**09 — Prediction Results:** تستقبل الواجهة الفئة المتوقعة وconfidence وتعرضها مع الملخصات. في خدمة V4، model.predict يرجع class ID، ويستخدم الـencoder لإرجاع اسم الفئة، وmax(predict_proba) هو confidence. النتيجة مفيدة للتحليل، لكنها ليست إثبات حادثة أو مقياس خطورة.

### 5. الفرق بين Training وInference
| Training / development (قبل الاستخدام) | Inference (وقت الاستخدام) |
|---|---|
| أمثلة labeled | سجل جديد؛ label غير لازم |
| تعلم النموذج وإعداد المعالجة | استخدام المعالجة والنموذج المحفوظين |
| تقييم النموذج وحفظ artifacts | إنتاج prediction وconfidence |
| تغيير أوزان/بنية النموذج خلال التدريب | لا إعادة تدريب عند رفع CSV |

### 6. اتجاه البيانات الحقيقي عند رفع ملف
رسم السلايد يشرح مراحل تطوير النظام إلى المنتج، لذلك وضع FastAPI قبل React في ترتيب البناء ليس معناه أن المستخدم يرفع الملف للـbackend أولًا دون واجهة.

المسار الفعلي:
1. User → React: رفع ملف CSV يحتوي الأعمدة المطلوبة.
2. React → FastAPI: لكل flow طلب POST /predict مع 88 حقلًا وmodel=xgboost، دون Label.
3. FastAPI → ModelService: التحقق من المدخلات وتطبيق saved preprocessing، وإرجاع 84 numeric features مرتبة.
4. XGBoost V4: يتنبأ بمعرف الفئة ويحسب احتمالات الفئات.
5. Backend: يحول المعرّف إلى اسم label ويحسب أكبر احتمال كدرجة confidence.
6. FastAPI → React: يرجع prediction وconfidence؛ الواجهة تعرض النتائج والملخصات.

هذا المسار مثبت من الكود، وليس سجل تجربة live runtime في هذا التدقيق. لا يوجد في هذا النظام التقاط مباشر للحزم، أو IPS يعمل تلقائيًا، أو خدمة cloud مثبتة التشغيل.

### 7. أسئلة فهم
- Why save preprocessing as well as the model? — To apply the same transformations and feature order during inference.
- What is the label encoder used for? — Mapping class IDs to their human-readable labels.
- Why is the architecture a lifecycle? — It describes development and integration stages, not the direction of every API request.
- Where does prediction begin? — The user uploads a CSV in React; the frontend calls FastAPI.
- What does confidence represent? — The maximum predicted class probability, not confirmed incident probability or attack severity.
- Is the model retrained after every upload? — No.

**المراجع:** [ArchitectureSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/06-architecture/ArchitectureSlide.tsx)؛ [model_service.py](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/services/model_service.py)؛ [predictions.py](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/routes/predictions.py)؛ [App.jsx](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/frontend/src/App.jsx)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [README](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md)؛ [مراجعة S06](PRESENTER_01_S06_REVIEW.md).

---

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

**المراجع:** [DatasetSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/d0afa2810445f45cc42fe69fa5fb633cdfe89e33/src/slides/07-dataset/DatasetSlide.tsx)؛ [Notebook 01](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/01_Data_Inspection.ipynb)؛ [Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb)؛ [Notebook 03](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/03_EDA.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [feature metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [training metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S07 audit](S07_DATASET_AUDIT.md).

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

**المراجع:** [S08 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/08-preprocessing/PreprocessingSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [SentinalAI Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [S08 audit](S08_PREPROCESSING_AUDIT.md).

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
**المراجع:** [S09 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/09-features/FeaturesSlide.tsx)؛ [E2 grouping map](SCIENTIFIC_AUDIT_E2.md)؛ [feature metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S09 audit](S09_FEATURE_ENGINEERING_AUDIT.md).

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
**المراجع:** [S10 source](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/10-imbalance/ImbalanceSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [Notebook 03](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/03_EDA.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [V4 confusion matrix](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv)؛ [V4 comparison](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_final_comparison.csv)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S10 audit](S10_CLASS_IMBALANCE_AUDIT.md).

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
**المراجع:** [S11 source](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/11-ml-approach/MLApproachSlide.tsx)؛ [original notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [Notebook 05](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/05_Model_Training.ipynb)؛ [Notebook 06](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/06_Model_Evaluation.ipynb)؛ [training metadata](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/training_metadata.json)؛ [V4 config](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/xgboost/xgboost_v4_group_aware_config.json)؛ [S11 audit](S11_ML_APPROACH_AUDIT.md).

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
[D80 savedEvaluation.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/shared/data/savedEvaluation.ts) يقرأ نتائج منفصلة عن [projectResults.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/shared/data/projectResults.ts) الذي يبقى rebuilt pending. لا بصمات split أو run جديدة مختلقة. [D81 CI](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48986197189) وD80 QA يؤكدان الأرقام المرئية. تصميم D63 التدريجي محفوظ. التفاصيل التاريخية قبل إدخال saved results موجودة في [تقرير التنفيذ](S15_PROGRESSIVE_IMPLEMENTATION_REPORT.md) والإصدارات السابقة للمرجع.
 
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

[تقرير التدقيق ومصادر المصفوفة](S16_CONFUSION_MATRIX_AUDIT.md).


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
هذه أهمية عالمية وصفية للموديل التاريخي المحفوظ، وليست نسبة من Accuracy أو احتمالية هجوم أو مساهمة سببية، ولا تفسر قرارًا منفردًا. الميزات المترابطة قد تتشارك الأهمية. GitHub أكد commit وtree المثبتين وكل عشرة Git blob IDs وأحجامها؛ الـcommit غير موقّع. الـZIP لا يحتوي بايتات الموديل نفسه، لذلك تمت مراجعة سجل الاستخراج والكود وملفات النتائج ومطابقتها، لكن لم يُعاد تحميل الموديل أو إعادة حساب SHA-256 الخاص ببايتاته في هذه المراجعة. كما يحتوي الأرشيف على live-marker-after فقط، لا before marker؛ لذلك لا يثبت الأرشيف وحده المقارنة قبل/بعد. [تقرير التدقيق الكامل وSHA256](S17_V4_IMPORTANCE_EVIDENCE_RECEIPT.md).

### 5. حالة العرض
تم اعتماد D-65: الحفاظ على B+C مع توضيح طريقة Gain وعرض نتائج V4 التاريخية في S17 فقط. المرشح المعزول يقرأ درجات الـ84 من ملف منفصل عن rebuilt manifest (الذي يظل Pending). يعرض XGBoost V4 · saved model مع شارة HISTORICAL V4، وAverage split gain · share across all 84 inputs، وأعلى أربع نسب 18.32% و8.70% و8.33% و7.99%. لا تعتبر هذه المقاييس نتائج إعادة تدريب أو اعتمادًا لباقي السلايدات. تم تعديل مصدر S17 فقط وإضافة اختبارات؛ CI 48934598477 اكتمل بنجاح: البناء، 124/124 اختبارًا أساسيًا، 136/136 موسعًا، 8/8 حالات Chromium، بدون أخطاء متصفح. تمت مراجعة 12 لقطة نهائية وملء الشاشة؛ الأسماء والنسب ظاهرة دون تداخل، مع ملاحظة صغر بعض النصوص على الهاتف. أقل مسافة قبل التذييل 5.328125 CSS px. لم يتم اختبار بروجكتور فعلي أو وضع الهاتف الرأسي. نُشرت نسخة S17 المعزولة 3b8ee9e على الرابط الثابت وتحققنا من 130 ملفًا و4/4 حالات Chromium حيّة، دون نشر تغييرات S15/S16. [تقرير التحقق](S17_SAVED_V4_VERIFICATION_REPORT.md).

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
النسخة المنشورة D81 تحافظ على الصندوق والـhinge وتوضح الأدوار الثلاثة ومسار 88→84→decoded label (27 فئة)، وشارة Saved V4 · Local runtime tested. الكود المثبت SentinalAI 9d825580؛ تم تشغيل اختبارات API الثمانية بنجاح، وتشغيل عينة normal 100 وعينة مختلطة 50 محليًا في CI (48947143263/48947823767). لا إعادة تدريب أو ضمان خدمة عامة. [التدقيق](S18_MODEL_INTEGRATION_AUDIT.md).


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
- هل تم تشغيل الـAPI والتحقق من الرد؟ نعم في CI المحلي: 8/8 اختبارات و100/100 + 50/50 HTTP 200؛ لم نثبت production readiness أو زمنًا مضمونًا. [التدقيق](S19_API_INTEGRATION_AUDIT.md).

## S20 — Dashboard Interface

**مكان السلايد في القصة:** بعد أن تعرف الجمهور على المحرك والـAPI، نفهم كيف تتحول التوقعات إلى معلومات مفهومة للمستخدم، دون أن نكشف شكل الواجهة الحقيقية أو نتيجة العينة.

**الربط بما بعده:** عرفنا ما الذي يستطيع المستخدم فهمه؛ الآن نشاهد التطبيق الحقيقي وهو يعمل.

### ما يظهر ولماذا
في D83 يظهر Cyber Portal برسم SVG رمزي بعنوان CONCEPTUAL VIEW · NOT THE ACTUAL UI، وثلاثة مخرجات: Traffic overview (ملخص التدفقات)، Predicted categories (BENIGN والفئات المرتبطة بالهجمات)، Model confidence (أكبر احتمال فئة). لا تظهر صورة الموقع أو أرقام العينة. الرسم ليس mockup للواجهة ولا دليل تجربة؛ الـDashboard يعرض التوقعات ولا يشكل مصنفًا مستقلًا. الخلاصة: See the intelligence in action؛ كشف التطبيق في السلايد التالي.

### الدليل التاريخي والمذاكرة فقط
D81 كانت تعرض لقطة واجهة حقيقية في S20؛ الآن اللقطة محفوظة دون تعديل كاحتياطي لـS21. تفاصيل العينة الحقيقية وأسئلتها التالية للدراسة والمناقشة بعد الديمو فقط، لا تُنطق في S20.

### الدليل الحقيقي (للمذاكرة وبعد كشف S21)
العينة المختلطة 50 flow مختارة مسبقًا من 1000 سجل في attack_test.csv بالفهرس floor(i×1000/50)، i=0..49، دون اختيار بناء على التوقع. عقد الإدخال 88 حقلًا؛ لا Label/ground truth في الملف. التشغيل المحلي المثبت SentinalAI 9d825580 نجح: 50 طلب HTTP 200، 50 توقعًا، 10 BENIGN و40 non-BENIGN، 18 فئة هجوم متوقعة. 40/50 = 80% **prediction share** وليس Accuracy أو نسبة هجمات مؤكدة. مجال confidence 46.82–99.9997% تقريبًا من التقرير؛ ليس severity أو احتمال حادث معايرًا. عينة normal المنفصلة: 100 توقع BENIGN من 100 طلب ناجح؛ ليست قياسًا للدقة لغياب الحقيقة المرجعية. [CI المختلط](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947823767)، [CI normal](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947143263)، [تدقيق S20](S20_DASHBOARD_INTERFACE_AUDIT.md).

### سؤال المناقشة (بعد كشف S21)
هل 80% دقة؟ No. It is the proportion of non-BENIGN predictions in this sample. لماذا 18 وليس 26؟ هذه الفئات التي ظهرت في هذه العينة، لا عدد الفئات التي يدعمها الموديل. هل 50/50 HTTP نجاح يعني 50 توقعًا صحيحًا؟ لا، نجاح الطلب يثبت التشغيل وليس صحة التصنيف.

## S21 — System Demonstration

**تدريب D83 (منشور):** أول عرض للموقع الفعلي يكون هنا بعد اختيار Live أو Recorded. بعد ظهور نتائج العينة المسجلة تحديدًا، نشرح 50 تدفقًا، 10 BENIGN و40 non-BENIGN؛ 80% حصة توقعات وليست دقة. لو العينة الحية مختلفة، نقرأ نتيجتها الفعلية بدل إسقاط الأرقام المحفوظة عليها.

**مكان السلايد في القصة:** الديمو يوضح CSV → Analyze → Prediction. التسجيل الأصلي 26.68 ثانية من تشغيل محلي حقيقي؛ اختيار Live أو Recorded متعمد. لا ندعي packet capture حيًا أو أن التوقعات كلها صحيحة.

**الربط بما بعده:** الخطوة التالية: بعد ما شفنا النظام يشتغل، ما الذي لم نثبته بعد؟

### ما يظهر
بوابة Input → Analyze → Prediction توضح رفع CSV، تحليل XGBoost V4، label + confidence. تظهر تلقائيًا، لكن فتح الديمو أو التسجيل خطوة متعمدة بيد المتحدث. Live Demo يتيح الانتقال لتطبيق محلي مُشغّل مسبقًا أو إدخال عنوان متحقق؛ لا يوجد رابط عام مؤكد. Recorded Demo يعرض WebM أصليًا لمدة 26.68 ثانية من العينة المختلطة نفسها، مع Pause/Replay/Back، ويوقف التشغيل عند مغادرة السلايد. لو فشل الفيديو تظهر لقطة أصلية بديلة؛ جهز نسخة محلية مستقلة أيضًا.

### ما يقوله المتحدث
هذه تجربة تشغيلية للنظام الحقيقي: واجهة React ترسل سجلات إلى FastAPI، يجهزها الـadapter ويشغل V4، ثم تظهر النتيجة والملخص. التسجيل دليل محفوظ على تشغيل محلي في CI، لا دليل شبكة مباشرة أو إثبات 40 حادثًا. لا نستخدم أسماء الهجمات كتأكيد مستقل من دون labels. العرض نفسه ليس التطبيق، ولا يعيد تدريب الموديل. التشغيل العادي من العينة المختلطة استغرق 10.82 ثانية في هذه التجربة، لا نعد ذلك SLA أو زمن تشغيل على جهاز المناقشة. اختبارات S21 الحية D83 مرت على أربعة profiles؛ البروفة الفعلية على اللابتوب والبروجكتور ما زالت مطلوبة.

### أسئلة
What if the demo fails? — Use the original recorded demo and offline fallback. Is this live packet capture? — No, CSV-based flow inference. Why show confidence? — It is the highest predicted class probability, not model accuracy. [مصدر S21](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/21-system-demonstration/DemoSlide.tsx).

## S22 — Limitations

**مكان السلايد في القصة:** النتيجة الداخلية المرتفعة لا تضمن شبكة جديدة، ولا تحل ندرة أمثلة بعض الفئات أو مشكلات جودة الإدخال. التوقع إشارة للتحقيق لا حكم نهائي.

**الربط بما بعده:** الخطوة التالية: نحول الحدود إلى أولويات عمل مستقبلي واقعية.

### ما يظهر
درع X-IDS داخل Evidence Boundary ثم ثلاث صور توضيحية: Unseen Networks، Rare Attacks، Input Quality. تظهر بالتتابع وتنتهي بعبارة A prediction is not a guarantee. الأيقونات ليست قياسًا أو حالات شبكة فعلية. الشارة Rebuilt evidence pending تخص تجربة إعادة البناء التي لم ندّعِ إكمالها؛ لا تلغي النتائج المحفوظة المعتمدة D80.

### شرح القيود
1. شبكة مختلفة في الزمن أو البيئة أو نوع الأجهزة قد تغير توزيع المدخلات؛ نتيجة الاختبار الداخلي لا تثبت generalization. التقسيم الخارجي المحفوظ stratified random، وليس دليلًا على انفصال كل الـgroups. التحقق group-aware الداخلي لا يعوض اختبار شبكة خارجية.
2. الفئات النادرة: في V4، Infiltration دعمها 7 وrecall صفر؛ Web Attack - SQL Injection - Attempted دعمها 1 وrecall صفر. Accuracy 99.91% لا تعني نجاح كل الفئات؛ Macro F1 88.69% يُظهر فرقًا مهمًا لكنه لا يحل مشكلة الدعم الصغير.
3. الـAPI يتوقع 88 حقلاً صحيحة، ثم V4 يستخدم 84 مرتبة. رفض الأعمدة الناقصة أو الخاطئة والتحقق من المدخلات لا يضمن أن القيمة صحيحة في العالم الحقيقي؛ جودة القياس وتغير المصدر يظلان مهمين.
لا يوجد منع آلي للهجمات أو مراقبة حية في النموذج الحالي. Confidence غير معايرة بالضرورة.

### أسئلة
Does the result generalize to new networks? — Not established; external validation is needed. Why is rare-class recall important? — A high aggregate score can hide missed rare classes. [مصدر S22](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/22-limitations/LimitationsSlide.tsx).

## S23 — Future Work

**مكان السلايد في القصة:** اختبار شبكات جديدة، تحسين الفئات النادرة، ثم Real-Time Monitoring، وبحث IPS مشروطًا بالتحقق. كلها خطوات مقترحة لا وظائف منفذة؛ لا منع تلقائي بناء على مجرد label.

**الربط بما بعده:** الخطوة التالية: نلخص ما تحقق فعليًا وما تبقى دون مبالغة.

### ما يظهر
ثلاثة مسارات تخرج من حدود النظام الحالي: Test on New Networks، Improve Rare-Attack Detection، Real-Time Monitoring، ثم Explore IPS كاحتمال بعيد مشروط بالتحقق. الشارة PROPOSED / NOT IMPLEMENTED واضحة؛ Validate. Improve. Extend.

### خطة علمية
- اختبار خارجي ببيانات شبكات أخرى وأزمنة مختلفة، وعزل مجموعات/جلسات التدريب والاختبار عند الإمكان؛ قياس macro metrics وrecall لكل فئة مع support.
- جمع أمثلة نادرة ممثلة، ثم تجارب وزن الفئات أو sampling داخل التدريب فقط، مع تقييم مستقل. لا نعيد وزن/توليد test data لإظهار أداء أفضل.
- تطوير التقاط flow features في الزمن الحقيقي والتحقق من عقد الإدخال والكمون ومعدل المعالجة والتغير مع الزمن؛ هذا غير مطبق حاليًا.
- بحث IPS لاحقًا: لا نحول كل توقع إلى منع تلقائي. يحتاج سياسة تحقق ومراقبة وتنفيذ تدريجي وتقييم false positives وأثرها قبل أي قرار منع.
الأولوية تحقق خارجي ثم تحسين الاستدعاء للفئات النادرة ثم التشغيل اللحظي، وليس ادعاء اكتمالها.

### سؤال المناقشة
What is the difference between IDS and IPS? — IDS detects/flags suspicious activity; IPS may take preventive action. Our current prototype classifies stored flows; the IPS is a future research direction. [مصدر S23](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/23-future-work/FutureWorkSlide.tsx).

## S24 — Conclusion

**مكان السلايد في القصة:** نعود للسؤال الأول: بنينا نموذج V4 وتطبيقًا يصنف سجلات الشبكة إلى 27 فئة. التقييم المحفوظ 99.91% Accuracy و88.69% Macro F1 على 419,996 سجلًا؛ النتائج داخل benchmark وليست ضمانًا خارجيًا.

**الربط بما بعده:** نهاية القصة: ننتقل للختام غير المرقم ثم المناقشة، مع جاهزية كل عضو لشرح أي جزء من المشروع.

### ما يظهر
عودة الدرع الأصلي، 27 قطاعًا متساويًا يرمز كل واحد إلى فئة، وقوس مفتوح كرمز لبقاء التحقق الخارجي. ليست القطاعات مخطط نسب أو مقياس دقة. اليسار 27 Traffic classes / XGBoost V4 Group-Aware، اليمين Held-out Benchmark: 99.91% Accuracy و88.69% Macro F1 على 419,996 test flows. الخاتمة: From research to an IDS prototype. Real-world validation remains essential.

### الخلاصة العلمية
أنجزنا نموذج بحثي متكامل لتصنيف تدفقات الشبكة وواجهة لعرض نتائج الموديل، مع دليل اختبار داخلي محفوظ ودليل تشغيل محلي. المقاييس من V4 المحفوظ لا نتائج إعادة تدريب، ولا اختبار مستقل على شبكة خارجية. الفرق بين Accuracy وMacro F1 يشير إلى أهمية الفئات النادرة. ليست نتيجة 100% ولا دليل منع هجمات. تجنب وصف النظام production-ready أو ضمان الأمان. [evidence.ts](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/24-conclusion/evidence.ts)، [ConclusionSlide](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/24-conclusion/ConclusionSlide.tsx).

### صياغة مختصرة للفهم
Our XGBoost V4 prototype classifies network flows into 27 labels. On the saved held-out benchmark, it achieved 99.91% accuracy and 88.69% Macro F1. The local application demonstrates the prediction pipeline, but external-network validation and rare-class improvement remain essential.

## Closing — Thank You (غير مرقمة)

هذه ليست سلايد علمية إضافية أو نتيجة أخرى. يعود الدرع الأصلي وتظهر Thank You / Questions & Discussion، لاستقبال أسئلة اللجنة. ينتقل المتحدث إليها يدويًا بعد إنهاء S24؛ لا نضيف أرقامًا أو وعودًا جديدة. في المناقشة نعود للسلايد المناسبة عند الحاجة. [ClosingScene](https://github.com/Ahmed77khaled/arena-2/blob/1921fc4baffab2f3f070fa978272d1e46451bdf1/src/slides/24-conclusion/ClosingScene.tsx).

## سجل الشرح

- 2026-12-11 — S01: شرح الهوية، طبيعة التدفق وIDS/IPS وحدود التطبيق.
- 2026-12-11 — S02: مراجعة الأسماء والأدوار الظاهرة؛ تمييز العضوية عن الإلقاء والمساهمة الفعلية.
- 2026-12-11 — S03: شرح النقاط الثلاث وخصائص التدفقات والأنيميشن التوضيحي.
- 2026-12-11 — S04: تحقق حسابي من مصفوفة V4؛ شرح النسبة والتفاوت والأخطاء.
- 2026-12-11 — S05: ربط الأهداف الخمسة بالـmetadata والكود.
- 2026-12-11 — S06: شرح العقد التسع والفرق بين lifecycle ومسار inference الحقيقي.
- 2026-12-11 — S07: مطابقة الأعداد وتوضيح الفرق بين train partition وV4 refit، وتسجيل ملاحظة Enhanced دون تغيير العرض.
- 2026-12-11 — S08: اكتشاف أن أرقام التنظيف الحالية في العرض تخص النسخة القديمة، وتوثيق الشرح الصحيح واقتراح التصحيح دون تغيير المصدر.
- 2026-12-11 — المستخدم اعتمد S08 كما هو بعد إفادة الفريق؛ أُلغي اقتراح التعديل، وأضيف شرح مطابق للعرض مع حفظ اختلاف أدلة V4.
- 2026-12-11 — S09: تحقق كامل من أسماء الـ84 feature وترتيبها وتوزيعها على تسع مجموعات؛ شرح علمي دون تغيير السلايد.
- 2026-12-11 — S10: مطابقة كل الأعداد المعروضة مع الاختبار الأصلي، وإعادة جمع مصفوفة V4 ومطابقتها مع توزيع Notebook 04؛ توثيق الفرق واقتراح توحيد النسخة.
- 2026-12-11 — اعتماد توحيد S10 مع V4؛ تسليم نطاق التنفيذ لـCodex، لا نشر مؤكد.
- 2026-12-11 — S11: مراجعة المسارين، توضيح 500k fit و88/84 inputs، اقتراح تعديل مستقل دون تغيير العرض.
- 2026-12-11 — D-62: اعتماد S11 وتعديل TSX على فرع مستقل c1f6a1e9؛ لا نشر أو QA كامل بعد.
- 2026-12-11 — S12: تدقيق Decision Tree، فصل الرسم التوضيحي عن نموذج baseline الحالي، إضافة نتائج محفوظة للتفسير.
- 2026-12-11 — S13: مراجعة Random Forest، المعاملات والنتائج والتصويت التعليمي؛ لا تعديل للسلايد.
- 2026-12-11 — S14: شرح Gradient Boosting وV4 والمعاملات وraw scores مقابل probabilities؛ لا تعديل للسلايد.
- 2026-12-11 — S15: تدقيق مصدر المقارنة وmanifest والاختبارات؛ القيم Pending وفق D-52. تم بحث ثلاثة سيناريوهات بصرية، والتوصية A بانتظار اعتماد المستخدم. لا تعديل للمصدر.
- 2026-12-12 — S10 منشور وفق CI 48880893504؛ S15 A معتمد ومرشح d974ced4 مختبر، دون نشر. S11 منفصل.
- 2026-12-12 — S16: تدقيق المصفوفة والمقاييس المحفوظة والاقتراح A دون تعديل المصدر.
- 2026-12-12 — D-64: اعتماد A؛ تنفيذ مرشح S16 مستقل، وCI قيد التنفيذ.
- 2026-12-12 — D-64: التحقق من CI و12 لقطة للمرشح؛ لا نشر أو نتائج ML جديدة.
- 2026-12-12 — S17: تدقيق علمي، لا نتائج محفوظة في خلية استخراج الأهمية؛ مهمة Codex للقراءة فقط جاهزة.
- 2026-12-12 — S17: تدقيق ZIP الحالي، checksum وJSON/CSV والـprovenance؛ توثيق أعلى 20 وقيم Gain، لا تعديل للمصدر أو نشر.
- 2026-12-12 — D-65: اعتماد وتنفيذ S17 التاريخي في مرشح مستقل 721ae93؛ البناء والاختبارات البرمجية نجحت، QA المتصفح قيد التنفيذ، لا نشر.
- 2026-12-12 — D-65: CI مكتمل، 124/124 و136/136 و8/8 Chromium، مراجعة 12 لقطة، لا نشر.
- 2026-12-12 — D-66: نشر S17 المعزول والتحقق الحي نجح؛ run 48937679240.
- 2026-12-12 — S18: مراجعة الكود المثبت، إضافة شرح S18، اقتراح A دون تنفيذ.
- 2026-12-12 — D-67: اعتماد A وتنفيذ المرشح المعزول، CI 48939633010 قيد التنفيذ.
- 2026-12-12 — D-67 QA ناجح؛ D-68 النشر بدأ وstaged checks نجحت، live pending.
- 2026-12-12 — S19 مراجعة المصدر والشرح والسيناريو A المقترح؛ لا تعديل.
- 2026-12-12 — D80: مرجع v3.0 يكمل S20–24 والختام ويضيف تحديث الحالة الحالية للنتائج ومساري البيانات. النسخة المرشحة قيد QA المتصفح؛ المطابقة النهائية لاحقًا.

- 2026-12-12 — D81/D82: v3.1 يطابق النسخة المنشورة، يصحح حالة S07/S10/S11/S15/S16/S18/S19 في الأقسام، يحفظ D59 وD52، ويثبت الفصول الأربعة. البروفة الفعلية ليست منفذة.
