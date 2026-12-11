# X-IDS — Presentation Explanation
# الشرح العلمي الكامل للعرض

**الإصدار:** 0.3 — 11 ديسمبر 2026  
**المحتوى الحالي:** S01 إلى S08، ثمانية أقسام شرح علمي؛ S08 يحتاج تصحيح العرض قبل المطابقة البصرية.  
**الهدف:** مرجع واحد متجدد لجميع أعضاء الفريق، مستقل عن تقسيم المتحدثين. هذا ليس سكريبت إلقاء ولا نصًا للحفظ. يمكن لاحقًا استخراج أي نطاق متتالٍ، مثل S03–S12، لإعداد سكريبت خاص بالمتحدث الذي سيقدمه.

## طريقة استخدام المرجع

لكل سلايد: ما يظهر بالفعل، شرح المحتوى والمصطلحات، مثال عند الحاجة، العلاقة بالمشروع الحقيقي، حدود المعلومة، وأسئلة للفهم. اقرأ بالترتيب وافهم السبب وراء كل خطوة؛ لا تحفظ صياغة بعينها. الأمثلة التعليمية ليست نتائج تجارب جديدة.

## المصادر المعتمدة

| المصدر | الإصدار المثبت |
|---|---|
| المستودع العلمي والتطبيقي SentinalAI (المشار إليه باسم Essential AID في المحادثة) | [main — 9d825580](https://github.com/amrelref3iy/SentinalAI/tree/9d825580ac4653cfb84d9c61ed8dffd2db54b848) |
| محتوى S01–S06 بعد التصحيح والاختبار | [20200818](https://github.com/Ahmed77khaled/arena-2/tree/20200818fbdfd6bfa37799f91c8ade1a61644bb2) |
| دليل الاختبارات للنسخة المصححة | [CI 48848001770](https://github.com/Ahmed77khaled/arena-2/actions/runs/48848001770): Build، 129/129، 6/6 Chromium |
| تقرير التدقيق التفصيلي | [PRESENTER_01_CONTENT_AUDIT.md](PRESENTER_01_CONTENT_AUDIT.md) |

**تنبيه النسخ:** دمج S04–S06 على المصدر f1990ae7d0e12f7fa405bc08b351804235122a6d منشور وفق [CI 48860933943](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943) الناجح بما فيه خطوة التحقق من الملفات الحية والمتصفح. لم نجر اختبارًا حيًا مستقلًا هنا. S08 ما زال يحمل الأرقام التاريخية؛ الشرح المصحح أدناه لا يعني أن السلايد تم تعديله. [خطة الدمج للرابط الثابت](STABLE_PRESENTATION_HANDOFF.md). لا يعني التدقيق إعادة تدريب النماذج أو تشغيل التطبيق فعليًا أو إثبات الأداء على شبكة حقيقية.

## الفهرس وحالة الإنجاز

| السلايد | العنوان | حالة الشرح |
|---|---|---|
| [S01](#s01--opening--academic-supervision) | Opening & Academic Supervision | مكتمل — مدقق؛ طريقة الشرح وافق عليها المستخدم |
| [S02](#s02--our-team) | Our Team | مكتمل — مدقق |
| [S03](#s03--introduction) | Introduction | مكتمل — مدقق |
| [S04](#s04--problem-statement) | Problem Statement | مكتمل — مطابق للنسخة المصححة |
| [S05](#s05--project-objectives) | Project Objectives | مكتمل — مطابق للنسخة المصححة |
| [S06](#s06--system-architecture) | System Architecture | مكتمل — مطابق للنسخة المصححة |
| [S07](#s07--dataset-overview) | Dataset Overview | مكتمل — الأرقام مدققة؛ ملاحظة تسمية غير مطبقة |
| [S08](#s08--data-preprocessing) | Data Preprocessing | شرح مصحح؛ العرض يحتاج تعديل الأرقام القديمة |
| S09–S19 | السلايدات الموجودة التالية | لم يبدأ التدقيق التفصيلي في هذا المرجع |
| S20–S21 | غير منفذة في العرض الحالي | لا نختلق محتوى غير موجود |
| S22–S24 + Closing | السلايدات الموجودة الأخيرة | لم يبدأ التدقيق التفصيلي في هذا المرجع |

---

## S01 — Opening & Academic Supervision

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
System Implementation & Live Demo: دمج النموذج بالتطبيق والـAPI والواجهة وشرح استخدامه. وجود كلمة Live Demo في بطاقة الفريق يوضح موضوعًا مقررًا ولا يثبت أن العرض التجريبي اشتغل؛ S20/S21 لا يزالان غير منفذين في العرض.
آية عضو أساسي في الفريق، وعدم قيامها بالإلقاء لا يعني أنها ليست مشاركة في المشروع.

### 3. العلاقة بباقي العرض
ترتيب المواضيع يساعد في فهم قصة المشروع من المشكلة إلى البيانات ثم النموذج ثم التطبيق. هذه العناوين هي توزيع العرض الحالي، وليست إثباتًا مستقلًا لمساهمة كل شخص في كتابة كل مكون. عند تغيير التقسيم، تُراجع بطاقة الموضوع فقط إذا أصبحت غير مناسبة؛ الشرح العلمي المرقم لا يعتمد على اسم المتحدث.

### 4. حدود الدقة
أسماء العرض والعضوية مستندة إلى deck.ts وteamDisplay.ts وتأكيد المستخدم. ملف presentation-topics.md الداخلي القديم يذكر اسم Aya Nofal؛ لا نعتمده لأن سجل الفريق الفعلي والكارت وتأكيد المستخدم جميعها Aya Ahmed Mosleh. لم نغير ذلك الملف أو أي كود في هذه المرحلة. الـCyber Scanning مجرد مؤثر بصري لتعريف أعضاء الفريق.

### 5. أسئلة فهم
- How many members and presenters? — Five team members, four presenters.
- How is the project organized? — Data preparation, machine-learning development/evaluation and application integration.
- Does the presenter badge prove implementation ownership? — No; the team should confirm actual contributions separately.

**المراجع:** [deck.ts](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/deck.ts)؛ [teamDisplay.ts](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/02-team/teamDisplay.ts)؛ [TeamSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/02-team/TeamSlide.tsx).

---

## S03 — Introduction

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

### 1. الهدف وما يظهر في السلايد
ينقلنا السلايد من System Architecture إلى الأساس الذي بُني عليه التعلم: **DATA FOUNDATION / Dataset Overview**. تظهر ثلاث بطاقات: TOTAL NETWORK FLOWS — **2,099,976**؛ TOTAL COLUMNS — **91**؛ DATASET FILES — **5**. ويعرض الرسم عدد التدفقات من Monday إلى Friday مع عد تصاعدي. كل الأرقام متطابقة مع المخرجات المحفوظة. النص الحالي “Traffic records from Enhanced CIC-IDS2017” يحتاج احترازًا: لم يثبت اسم نسخة Enhanced معينة في المصدر الحالي، كما سجلنا في S06. الصياغة المقترحة “Traffic records from the CIC-IDS2017 flow dataset”. لم نعدل العرض بالتوازي مع دمج Codex.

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
تمت مطابقة جميع الأعداد المعروضة مع مخرجات notebooks والـmetadata وإعادة جمع الأعداد وحساب النسب. ملفات CSV الأصلية الكبيرة ليست موجودة في شجرة Git المقروءة؛ لم نعد تشغيل notebooks أو نعد حساب الصفوف من الملفات الخام أو ندرّب النموذج. لا اختبار جديد للتطبيق أو ادعاء أداء على شبكة حقيقية. لا حاجة لتغيير الأرقام؛ ملاحظة Enhanced اقتراح نصي غير مطبق حتى انتهاء مهمة Codex ومراجعة النسخة المدمجة.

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

**الحالة: الشرح العلمي مصحح، لكن نص وأرقام السلايد الحالي تحتاج تعديلًا قبل الاعتماد البصري.** العرض الحالي يشرح تنظيف النسخة الأقدم من المشروع. الأرقام القديمة صحيحة في سياقها، ولكن لا يجوز استخدامها على أنها نتائج SentinalAI الحالية.

### 1. الهدف
بعد S07 عرفنا حجم البيانات، والآن نوضح كيف نهيئ سجلات الـNetwork Flow حتى تصبح صالحة للتحليل والتعلم. البيانات قد تحتوي أسماء أعمدة غير موحدة، صفوفًا مكررة، قيمًا غير رقمية صالحة للحساب أو Label مفقودًا. التنظيف يعالج هذه المشكلات بطريقة موثقة مع المحافظة على الملفات الأصلية. لا يعني التنظيف حذف عدد معين من السجلات بالضرورة.

### 2. ما يظهر حاليًا وما يخص النسخة الأقدم
السلايد يبدأ بخمسة CSV ومجموع 2,099,976 سجلًا و91 عمودًا، وهذه الأرقام صحيحة للنسختين. ثم يعرض Fix Infinity، Fill Gaps (median/mode)، Select & Merge (85 columns)، Remove Copies (−15,253)، Fix Conflict (−1)، Cleaned Data (2,084,722). راجعنا الـnotebook القديم مباشرة: بعد اختيار 84 feature وLabel، كان هناك 15,253 تكرارًا تامًا، ثم مجموعة واحدة لها نفس الميزات مع Label مختلف، وحُذف سجل Infiltration - Portscan وأُبقي Portscan يدويًا. الحساب صحيح: 2,099,976 − 15,253 − 1 = 2,084,722. لكنه يخص تجربة Network-Intrusion-Detection القديمة؛ ولا يثبت أن الـLabel الذي تم الإبقاء عليه صحيح. **لا تستخدم هذا العدد في شرح pipeline الحالي لـSentinalAI.** الاختبار القديم 416,945، بينما الحالي 419,996.

### 3. مراحل التنظيف في SentinalAI الحالية (Notebook 02)
- **Normalize Columns:** إزالة المسافات الزائدة من أسماء الأعمدة وتوحيد المسافات الداخلية، لمنع عدم تطابق أسماء الحقول.
- **Check Duplicates:** البحث عن الصفوف المتطابقة داخل كل CSV على جميع أعمدة المصدر قبل إسقاط المعرّفات. مخرجات التشغيل المحفوظ أظهرت صفر صف مكرر محذوف من كل ملف. هذا لا يثبت عدم وجود تكرار بين الملفات أو بعد إسقاط المعرّفات.
- **Fix Infinity:** استبدال +∞ و−∞ بقيمة NaN في الأعمدة الرقمية. مثال تعليمي: معدل packets/s إذا كانت مدة التدفق صفرًا قد ينتج قيمة غير منتهية؛ NaN تعني أن القيمة غير متاحة/غير صالحة، وليست صفرًا. لا نحذف الصف لمجرد استبدال القيمة.
- **Validate Labels:** حذف الصف الذي لا يملك Target عند وجود عمود هدف معروف، ثم Notebook 04 يتحقق من Label ويزيل الفراغات والأسماء الفارغة. الأعداد المحفوظة ظلت نفسها، فلا ندعي حذف صفوف في التشغيل الحالي.
- **Save cleaned files:** حفظ خمس نسخ منفصلة دون تعديل الخام. الدمج الفعلي في Notebook 04 يجمعها بنفس ترتيب الأعمدة إلى مصفوفة 2,099,976 × 91.

| File | Original rows | Cleaned rows | Duplicates removed | Missing cells remaining |
|---|---:|---:|---:|---:|
| Monday | 371,624 | 371,624 | 0 | 6 |
| Tuesday | 322,078 | 322,078 | 0 | 0 |
| Wednesday | 496,641 | 496,641 | 0 | 2 |
| Thursday | 362,076 | 362,076 | 0 | 2 |
| Friday | 547,557 | 547,557 | 0 | 0 |
| Total | 2,099,976 | 2,099,976 | 0 | 10 |

العشرة هنا **خلايا ناقصة وليست بالضرورة عشرة صفوف**. Notebook 04 يحدد 5 قيم ناقصة في Flow Bytes/s و5 في Flow Packets/s. لا نقول إن البيانات أصبحت خالية من القيم الناقصة في نهاية Notebook 02.

### 4. مرحلة إعداد الميزات ومعالجة القيم الناقصة (Notebook 04)
بعد الدمج والتحقق من الـLabel، يتم فصل الهدف واستبعاد id وAttempted Category، فيتبقى 88 مدخلًا: 84 رقمية و4 سياقية. فحص الأعمدة الثابتة أو الخالية بالكامل لم يسفر عن حذف أعمدة إضافية في التشغيل المحفوظ.
- تقسيم stratified 80/20 (random_state=42): 1,679,980 training-partition rows و419,996 test rows؛ كل 27 فئة موجودة في القسمين.
- **Median imputation:** تعلم القيمة الوسيطة لكل feature رقمية من training split فقط ثم استخدامها في transform لكل من train وtest. المثال التعليمي [2, 4, 100] وسيطه 4؛ يعوض به القيمة الناقصة بدل الصفر أو المتوسط شديد التأثر بالقيمة المتطرفة. المثال ليس بيانات المشروع.
- **Categorical imputation:** استخدام الرمز الثابت __MISSING__، وليس mode في النسخة الحالية. ثم OrdinalEncoder يحول الفئات إلى أرقام، ويعطي الفئة غير المعروفة −1. الأربع حقول السياقية موجودة في schema لكن V4 يستخدم فقط الـ84 الرقمية.
- المخرجات المحفوظة بعد هذه التحويلات: train (1,679,980 ×88)، test (419,996 ×88)، وصفر NaN وصفر infinite values في مصفوفتَي المدخلات. هذا لا يعني أن القيم الأصلية كانت كلها سليمة.

### 5. لماذا fit على التدريب فقط؟
إذا استخرجنا median أو mapping من بيانات الاختبار قبل التقييم، فنحن نستخدم معلومات عن مجموعة يفترض أن تبقى غير مرئية أثناء التعلم. هذا أحد أشكال data leakage المحتملة. تعلم التحويل على التدريب فقط يقلل هذا الخطر، ولكنه ليس إثباتًا لغياب جميع أشكال التسرب أو استقلال التدفقات. التقييم العشوائي stratified ليس اختبارًا على شبكة مختلفة تلقائيًا. V4 config يوثق group-aware validation داخل العينة (400,000 fit و100,000 validation)، وإعادة تدريب نهائية 500,000 صف، ولا يساوي ذلك كامل قسم التدريب. لا نخلط بين الخطوات هنا والـfit النهائي.

### 6. العلاقة بالتطبيق
وقت التنبؤ، backend/app/services/model_service.py يحول المدخلات الرقمية غير المنتهية إلى NaN ويطبق numeric_imputer المحفوظ من adapter؛ يستخدم التحويلات الفئوية ثم ترتيب ميزات V4 المحفوظ. الهدف هو الاتساق بين تدريب النموذج وطريقة تجهيز البيانات عند الاستخدام. لسنا بصدد إعادة تدريب النموذج لكل CSV يرفعه المستخدم. لم نفك ملفات joblib أو نشغل inference في هذا التدقيق.

### 7. التعديل المقترح على العرض (غير مطبق)
نحتفظ بالتصميم العام والملفات الخمسة ونبدل القصة الرقمية القديمة: Normalize Columns → Check Duplicates (0 removed per file) → Fix Infinity (±∞ → NaN) → Validate Labels → Merge 5 CSV (2,099,976 ×91) → Cleaned Data (2,099,976 rows · 10 missing cells). العداد لا ينخفض في التشغيل الحالي. ننقل شرح imputation لمرحلة إعداد الميزات بعد split؛ لا نظهر رقم 2,084,722 على أنه نتيجة النسخة الحالية. تفاصيل الاقتراح ومصدر التعارض في [S08 audit](S08_PREPROCESSING_AUDIT.md).

### 8. أسئلة محتملة للمناقشة
- **Did you remove 15,253 duplicate rows in the current version?** — No. That number belongs to the historical projected dataset. The current per-file cleaning reports show zero removed duplicates.
- **How many rows remain after current cleaning?** — 2,099,976 rows with 91 source columns, across five files.
- **What is the difference between NaN and zero?** — NaN means missing or invalid; zero is a numerical value.
- **How many missing values remained before feature preparation?** — Ten missing cells, five in each of two rate features; not necessarily ten records.
- **How did you handle missing values?** — Numeric median learned on training data; categorical constant marker and ordinal encoding.
- **Why fit the imputer only on train?** — To avoid using test-set statistics in preparation.
- **Are 85 columns the current model dataset?** — That was the older 84-feature-plus-label table. Current saved schema has 88 inputs; V4 uses 84 numeric features.
- **Does zero removed duplicates mean all flows are unique?** — No. Only the documented per-file full-row check is established.

**حدود التحقق:** قرأنا الكود والمخرجات المحفوظة والـmetadata وراجعنا المصدر القديم مباشرة. لا ملفات CSV خام متاحة لإعادة التشغيل، ولم نعد التدريب أو نختبر أداء التطبيق أو السلايد بصريًا في هذه المهمة. الشرح الحالي مرجع مصحح؛ مطابقة العرض تنتظر تعديل S08 واعتماده.

**المراجع:** [S08 slide source](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/08-preprocessing/PreprocessingSlide.tsx)؛ [Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb)؛ [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb)؛ [backend preprocessing](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/services/model_service.py)؛ [historical notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb)؛ [S08 audit](S08_PREPROCESSING_AUDIT.md).

---

## ملخص الأرقام الثابتة في أول ثماني سلايدات

| الرقم | التفسير الصحيح |
|---|---|
| 27 | عدد الـlabels الكلي |
| 26 | labels مرتبطة بالهجمات، منها محاولات |
| 84 | عدد المدخلات الرقمية المرتبة لـXGBoost V4 |
| 88 | حقول upload/API schema، تشمل 4 context fields |
| 2,099,976 | إجمالي التدفقات في ملفات المصدر الخمسة |
| 91 | عدد أعمدة المصدر |
| 0 | الصفوف المكررة المحذوفة لكل ملف في SentinalAI الحالية |
| 10 | الخلايا الناقصة بعد التنظيف وقبل إعداد الميزات |
| 5 | عدد ملفات الأيام |
| 1,679,980 | حجم قسم التدريب، لا عدد صفوف fit النهائي |
| 500,000 | عدد صفوف V4 refit وفق الإعداد المحفوظ |
| 419,996 | سجلات الاختبار |
| 316,514 | actual BENIGN في مصفوفة V4 المحفوظة |
| 75.4% | نسبة BENIGN من الاختبار، لا accuracy |

## سجل الشرح

- 2026-12-11 — S01: شرح الهوية، طبيعة التدفق وIDS/IPS وحدود التطبيق.
- 2026-12-11 — S02: مراجعة الأسماء والأدوار الظاهرة؛ تمييز العضوية عن الإلقاء والمساهمة الفعلية.
- 2026-12-11 — S03: شرح النقاط الثلاث وخصائص التدفقات والأنيميشن التوضيحي.
- 2026-12-11 — S04: تحقق حسابي من مصفوفة V4؛ شرح النسبة والتفاوت والأخطاء.
- 2026-12-11 — S05: ربط الأهداف الخمسة بالـmetadata والكود.
- 2026-12-11 — S06: شرح العقد التسع والفرق بين lifecycle ومسار inference الحقيقي.
- 2026-12-11 — S07: مطابقة الأعداد وتوضيح الفرق بين train partition وV4 refit، وتسجيل ملاحظة Enhanced دون تغيير العرض.
- 2026-12-11 — S08: اكتشاف أن أرقام التنظيف الحالية في العرض تخص النسخة القديمة، وتوثيق الشرح الصحيح واقتراح التصحيح دون تغيير المصدر.
- **الخطوة التالية:** اعتماد تصحيح S08 ثم مراجعة عرضه؛ S09 بعد التوجيه.
