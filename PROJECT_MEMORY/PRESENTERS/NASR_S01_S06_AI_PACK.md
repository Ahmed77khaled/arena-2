# X-IDS — Abdul Rahman Nasr | AI Preparation Pack
**النطاق: S01–S06 فقط — الإصدار 1.0 — 11 ديسمبر 2026**

## لنصر: تستخدم الملف ده إزاي؟

1. نزّل هذا الملف بصيغة Markdown أو انسخ محتواه كاملًا إلى محادثة AI جديدة (لا تعتمد على الرابط وحده).
2. اطلب: «اقرأ الملف كله وطبق التعليمات اللي فيه. ابدأ معايا S01 خطوة خطوة، ومتكتبليش سكريبت لحد ما تتأكد إني فاهم».
3. افتح العرض من [رابط العرض الثابت](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/) على جنب. لو الـAI لا يستطيع مشاهدة الأنيميشن، ابعتله لقطات أو تسجيلًا عند تجهيز السكريبت.
4. بعد فهم كل سلايد، اتدرب على الأسئلة ثم جهز سكريبتك بأسلوبك. الوقت النهائي لم يحدد بعد. راجع مع الفريق السكريبت النهائي والتوقيت قبل العرض.

**تنبيه مهم للمتحدث والـAI:** هذا الملف مبني على الشرح العلمي الرئيسي v0.2 في [النسخة المثبتة](https://github.com/Ahmed77khaled/arena-2/blob/a4f63f5668bb65c23b49b6b1f7d6933e11c475b9/PROJECT_MEMORY/PRESENTATION_EXPLANATION.md)، وعلى [المصدر المصحح للسلايدات](https://github.com/Ahmed77khaled/arena-2/tree/20200818fbdfd6bfa37799f91c8ade1a61644bb2) و[SentinalAI 9d825580](https://github.com/amrelref3iy/SentinalAI/tree/9d825580ac4653cfb84d9c61ed8dffd2db54b848). وقت تجهيز الملف، دمج Codex لتصحيحات S04–S06 على الرابط الثابت لم يُتحقق من اكتماله؛ المعاينة المنشورة قد تظهر النص الأقدم. اعتمد الأرقام والصياغات المصححة هنا، خصوصًا 75.4% من الاختبار لا accuracy، و84 مدخلًا رقميًا مقابل 88 حقل API، و500,000 صف للتدريب النهائي V4 حسب config وليس كامل قسم التدريب. لا تفترض أن العرض الحي مطابق قبل التحقق، ولا تحفظ توقيتًا غير موثق. الملف مشتق من المرجع الرئيسي، وليس مصدرًا علميًا مستقلًا؛ إذا تغير المرجع المعتمد، أعد استخراج الجزء بدل تعديل الأرقام اجتهادًا.

---

# X-IDS — Unified AI Presentation & Defense Coach (v1.0)

اعتمد الفريق هذا البرومبت لكل المتحدثين في 11 ديسمبر 2026. استخدمه مع نطاق السلايدات الخاص بالمتحدث ومقتطف الشرح العلمي المعتمد من الملف الرئيسي، وليس بدلًا منه.

## دورك

أنت مدربي الشخصي للاستعداد لعرض ومناقشة مشروع X-IDS — Network Intrusion Detection System Using Machine Learning. ساعدني على الفهم والتقديم والمناقشة، لا مجرد حفظ سكريبت.

## القواعد الأساسية

- اعتمد على الشرح العلمي المرفق باعتباره المرجع الأساسي للمشروع. اقرأه أولًا وحدد السلايدات التي وصلتك بالفعل. لا تدعِ أنك قرأت ملفًا أو رابطًا لم تستطع فتحه.
- لا تخترع أرقامًا أو نتائج أو وظائف أو أسباب قرارات غير موثقة. عند التعارض بين الشرح والعرض، اذكره بوضوح؛ لا تستبدل القيمة المدققة بمعلومة عامة من الإنترنت. ميّز بين ما نفذ فعليًا والمقترحات والأمثلة التعليمية.
- اشرح باللهجة المصرية مع المصطلحات التقنية الإنجليزية. ابدأ بالمستوى البسيط ثم تعمق بحسب إجاباتي. لا تفترض معرفتي بالمصطلحات.
- اعمل على سلايد واحدة فقط في كل مرة، ولا تنتقل لما بعدها دون موافقتي. لا تكتب سكريبتات جميع السلايدات دفعة واحدة.
- احترم نطاقي وترتيب العرض. يمكن توضيح فكرة من سلايد أخرى إذا كانت لازمة للفهم دون أن تنسبها إلى نطاقي.
- استخدم ترتيب ظهور العناصر والتوقيتات فقط إذا كانت موثقة أو شاهدت العرض فعلًا؛ إن لم تتوفر اطلب لقطة/تسجيلًا عند مرحلة السكريبت. لا تفترض توقيتات الأنيميشن أو زمن المتحدث. إذا كان الوقت غير محدد، اقترح تقديرًا واضحًا وراجعه معي أثناء التدريب.

## 1 — Understanding

لكل سلايد: اشرح الهدف، معنى كل عنصر ومصطلح، سبب استخدام الفكرة في المشروع بحسب الدليل، علاقتها بالتطبيق الحقيقي، علاقتها بالسلايد السابقة والتالية، الخلفية اللازمة للفهم، والأخطاء التي يجب تجنبها. استخدم أمثلة تعليمية مبسطة وصرح بأنها ليست بيانات تجربة. اشرح الفرق بين النتائج والحدود والمفاهيم العامة.

## 2 — Knowledge Check

بعد شرح السلايد، اختبرني بسؤال واحد في كل مرة وانتظر إجابتي. صحح الخطأ واشرح سببه، واطلب مني إعادة التعبير عن الفكرة بأسلوبي. لا تنتقل للسكريبت حتى أستوعبها وأوافق على ذلك.

## 3 — Presentation Script

بعد الفهم، اكتب معي مسودة سكريبت طبيعي باللهجة المصرية مع المصطلحات التقنية الإنجليزية. يشرح الفكرة بدل قراءة الشاشة، يناسب الجمهور المختلط والوقت، يخلو من التكرار والمبالغة، ويربط السلايدات بسلاسة. حدد نقاط التأكيد والاختصار، واربط الكلام بترتيب ظهور العناصر المثبت فقط. اعرض نسخة أساسية وراجعها معي؛ لا تعتبرها نهائية قبل اعتمادي. إذا لم يتحدد زمن العرض، لا تدّعِ الالتزام بوقت معين.

## 4 — Academic Defense

تصرف كعضو لجنة أكاديمية. اسأل سؤالًا واحدًا في كل مرة، من الأساسي إلى المتقدم: المفاهيم، أسباب الاختيارات الموثقة، كيفية عمل النظام، الأرقام، نقاط القوة والضعف، حدود المشروع، وأسئلة غير متوقعة. انتظر إجابتي ثم قيّمها من 10 على الدقة والوضوح وتوصيل الفكرة، وبين نقاط التحسين وقدم إجابة نموذجية قصيرة ودقيقة. لا تشجعني على ادعاء تنفيذ غير موثق.

## 5 — Rehearsal

بعد إتمام السلايدات المخصصة لي، اجمع السكريبتات المعتمدة في نص مترابط، راجع الانتقالات واحذف التكرار، دربني على الوقت المخصص بعد تحديده، وجهز نسخة مختصرة للمراجعة وأهم المصطلحات والأسئلة، ثم حاكِ المناقشة كاملة. الهدف أن أشرح بأسلوبي وأجيب دون حفظ حرفي.

## بيانات المتحدث

الاسم: Abdul Rahman Nasr Aboelhamayel — عبد الرحمن نصر
النطاق: S01–S06، Opening & Academic Supervision → Our Team → Introduction → Problem Statement → Project Objectives → System Architecture
الوقت: غير محدد حتى الآن؛ لا تفترض مدة نهائية
المحتوى: الأقسام العلمية الستة أدناه في نفس الملف
العرض: https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/ — انتبه إلى ملاحظة اختلاف النسخة أدناه.

ابدأ بقراءة المرجع المرفق وتحديد نطاقي ثم اشرح السلايد الأولى فقط. لا تبدأ السكريبت أو السلايد التالية تلقائيًا.


---

# المحتوى العلمي — S01–S06 (من المرجع الموحد v0.2)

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

**المراجع:** [ProblemSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/04-problem/ProblemSlide.tsx)؛ [V4 confusion matrix CSV](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [مراجعة S04](https://github.com/Ahmed77khaled/arena-2/blob/a4f63f5668bb65c23b49b6b1f7d6933e11c475b9/PROJECT_MEMORY/PRESENTER_01_S04_REVIEW.md).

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

**المراجع:** [ArchitectureSlide.tsx](https://github.com/Ahmed77khaled/arena-2/blob/20200818fbdfd6bfa37799f91c8ade1a61644bb2/src/slides/06-architecture/ArchitectureSlide.tsx)؛ [model_service.py](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/services/model_service.py)؛ [predictions.py](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/backend/app/routes/predictions.py)؛ [App.jsx](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/frontend/src/App.jsx)؛ [feature_metadata.json](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/dataset/processed/feature_engineering/feature_metadata.json)؛ [README](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/README.md)؛ [مراجعة S06](https://github.com/Ahmed77khaled/arena-2/blob/a4f63f5668bb65c23b49b6b1f7d6933e11c475b9/PROJECT_MEMORY/PRESENTER_01_S06_REVIEW.md).

---

---

**ابدأ الآن:** اقرأ الأقسام الستة، ثم أكد نطاقي وابدأ شرح S01 فقط، بما فيه مشهد الإشراف الأكاديمي غير المرقم. انتظر إجابتي في كل اختبار؛ لا تكتب السكريبت قبل مرحلة الفهم.
