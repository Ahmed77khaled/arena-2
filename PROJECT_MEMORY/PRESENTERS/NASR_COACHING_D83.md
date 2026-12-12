# عبد الرحمن نصر — Presenter Coaching | Discover | D83

**النطاق:** S01–S06 + مشهد الإشراف غير المرقم. **الحالة:** مادة تدريب جاهزة، لا تعني أن المتحدث تدرب أو اعتمد السكريبت.  
[العرض المنشور](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/) · [الشرح العلمي الكامل V3.3](../PRESENTATION_EXPLANATION.md) · [الشرح الشخصي](01-Abdul-Rahman-Nasr-EXPLANATION.md) · [سكريبت V2](01-Abdul-Rahman-Nasr.md).

## هدفك في القصة
أنت بتفتح رحلة اكتشاف، مش محاضرة عن كل algorithms. الجمهور يخرج من فصلك عارف إيه المشكلة، إيه اللي النظام بيصنفه، ليه ده صعب، وإيه الخريطة اللي هنمشي عليها. ما تكشفش شكل الموقع ولا نتايج عينة الديمو؛ ده دور الموافي في S21. استخدم البطاقات دي حسب احتياجك، مش امتحان إلزامي أو نص للحفظ.

## S01 — Opening & Supervision
- **الفهم:** IDS يكتشف أو يشير لنشاط مشبوه؛ IPS قد يمنع. X-IDS الحالي يصنف CSV flow records باستخدام نموذج متدرب، ولا يلتقط packets حية.
- **الحكي:** افتح بسؤال واحد: إزاي نميز الحركة الطبيعية من الحركة اللي تستحق التحقيق؟ عند ظهور الاسم عرّف المشروع. مع مشهد الإشراف اذكر Dr. Lamiaa Elmenshawy وEng. Aml Yasser، ولا تسبق المشهد أو تقرأ كل البيانات الإدارية.
- **الدفاع:** لو اتسألت عن X: اسم المشروع، مفيش توسعة موثقة. الدرع وSystem online مؤثر بصري، مش دليل تشغيل.
- **اختبار الفهم:** اشرح فكرة المشروع لصاحبك من غير كلمة AI كاختصار للفكرة. لو قال لك «يعني بتمنع الهجمات؟» صحح الفرق بجملة واحدة.
- **المخرج:** مين الفريق اللي حوّل السؤال ده لمشروع؟

## S02 — Our Team
- **الفهم:** خمسة أعضاء، أربعة مقدّمين؛ Aya Ahmed Mosleh عضو كامل. كروت الأدوار ملخصات عرض عامة، مش توزيع S01–24 ولا إثبات مساهمات تنفيذية.
- **الحكي:** لما الكروت تظهر، عرّف الفريق بإيجاز واحترم وقت استقرار المشهد. وضّح أننا هنقدم أربع فصول متصلة: Discover → Learn → Build → Demonstrate.
- **الدفاع:** لو اتسألت عن مساهمة شخص بعينه، ارجع للتقسيم الفعلي اللي الفريق يؤكده، متخترعش مسؤوليات من badge.
- **اختبار الفهم:** قدم الفريق في جملتين من غير ما تسرد تفاصيل كل دور. 
- **المخرج:** دلوقتي نعرف النظام بيشوف إيه أصلًا.

## S03 — Introduction
- **الفهم:** Packet وحدة بيانات، Flow record ملخص لحزم مرتبطة، وFeature قياس زي المدة أو عدد الحزم. Label الفئة المعروفة في التدريب؛ predicted label توقع النموذج أثناء inference. مش شرط معدل كبير يبقى هجوم.
- **الحكي:** اتبع Network Traffic → Network Intrusion → Why Automate. مثال تعليمي: 20 packet خلال ثانيتين يعني 10 packets/s في المثال المبسط. الرقم وحده لا يحدد هجومًا.
- **الدفاع:** ML يتعلم من أمثلة موسومة لتصنيف سجلات جديدة؛ التحريك وSCAN COMPLETE توضيح مفاهيمي لا مراقبة حية.
- **اختبار الفهم:** عندك سجل مدته 2s وعدد حزمه 20؛ هل تقدر تعرف الفئة من دول وحدهم؟ لا، نحتاج النمط الكامل والنموذج وقد يخطئ.
- **المخرج:** لو كل التدفقات عبارة عن قياسات، ليه التصنيف مش سهل؟

## S04 — Problem Statement
- **الفهم:** 316,514 من 419,996 = 75.4% تقريبًا، حصة BENIGN الفعلية في اختبار V4 المحفوظ. 26 attack-related labels تشمل attempted variants، بإجمالي 27 مع BENIGN. الفئات متفاوتة الحجم.
- **الحكي:** مع ظهور النسبة الطبيعية ثم فئات الهجوم، وضّح إن موديل بيقول BENIGN دائمًا يحقق حوالي 75.4% accuracy لكنه لا يكتشف الفئات المرتبطة بالهجوم. التحدي تقليل الإنذارات الكاذبة وعدم إغفال الهجمات. لا تسبق تفاصيل S10/S15/S16.
- **الدفاع:** FP في الرؤية الثنائية: طبيعي متوقع هجومًا. FN: هجوم متوقع طبيعيًا. خطأ بين فئتي هجوم مختلفتين يظل خطأ multi-class حتى لو كشف النشاط كغير طبيعي.
- **اختبار الفهم:** لو الدقة 99% لكن فئة نادرة لم تُكتشف إطلاقًا، هل نعتبر النظام كاملًا؟ لا؛ نحتاج recall لكل فئة وmacro metrics.
- **المخرج:** لازم نحول التحدي لأهداف واضحة.

## S05 — Project Objectives
- **الفهم:** Analyze بيانات CIC-IDS2017، Prepare 84 مدخلًا رقميًا لـV4، Train مقارنة DT/RF/XGBoost، Detect 27 فئة، Deliver توقعات مفهومة. 84 features ≠ 27 classes؛ API schema 88 حقلًا منها 4 سياقية لا تدخل V4 مباشرة.
- **الحكي:** اتبع ظهور الخمس مراحل؛ اذكر الهدف من كل مرحلة في جملة. ما تدخلش إعدادات التدريب ولا شكل الواجهة. 
- **الدفاع:** Supervised multi-class classification، لأن عندنا labels في التدريب وأكثر من فئتين. الهدف ليس IPS أو real-time capture. المقارنة نتائج محفوظة، ليست إعادة تدريب جديدة.
- **اختبار الفهم:** لو حد سألك «ليه 88 و84 و27؟» جاوب: عقد الإدخال، الميزات الرقمية للنموذج، الفئات الممكنة في المخرج.
- **المخرج:** إزاي الخمس أهداف تتحول لنظام متكامل؟

## S06 — System Architecture
- **الفهم:** تسع عقد في ثلاث مراحل: Dataset → Preprocessing → Feature Preparation؛ Training → Evaluation → Saved Inference Artifacts؛ FastAPI Backend → React Frontend → Prediction Results. دي lifecycle وليست رسم اتجاه الطلب الفعلي. الطلب وقت الاستخدام React → POST /predict → backend/adapter/model → response → React؛ من غير fit جديد. الملفات المحفوظة تشمل model وpreprocessing وlabel encoder.
- **الحكي:** مع ظهور الصفوف الثلاثة، اشرح سبب كل مرحلة: تجهيز أمثلة، تدريب/تقييم/حفظ، ثم استخدام التوقعات. ما تقرأش التسع بطاقات كأنها قائمة منفصلة؛ اربطها بوضوح.
- **الدفاع:** التدريب يحتاج X وy؛ عند الاستخدام نعطي X دون اشتراط Label. Evaluation يقارن predicted مع actual في test موسوم. الديمو لعينة غير موسومة يثبت التشغيل لا الدقة. فصل مسار التنظيف الأصلي عن تدريب V4 المحفوظ، وعدم ادعاء outer test group-disjoint، موضوعات أحمد والرفاعي.
- **اختبار الفهم:** ارسم من ذاكرتك مسار البناء بثلاث مجموعات، ثم ارسم مسار طلب جديد منفصلًا. لو رسمت React بعد FastAPI في الطلب نفسه، صحح الاتجاه.
- **Handoff:** «كده عرفنا المشكلة ورسمنا خريطة الحل. لكن الذكاء ده مش هيبدأ من فراغ؛ محتاج أمثلة يتعلم منها. أحمد، إزاي جهزنا الأمثلة دي؟»

## دفاع شفهي — أسئلة مختلطة
| سؤال اللجنة | إجابة English قصيرة | الفكرة اللي لازم تفهمها |
|---|---|---|
| What is X-IDS? | A machine-learning prototype for classifying network-flow records. | يصنف سجلات، ليس منعًا مباشرًا |
| Why flow-based classification? | Flow features summarize related packets and enable pattern-based classification. | ملخص قياسات لا حكم على packet وحدها |
| Is a port scan always malicious? | No. Context matters; a prediction is not a confirmed incident. | عدم تحويل التوقع إلى إثبات |
| What does 75.4% mean? | The actual BENIGN share of the saved held-out test set. | لا accuracy ولا نسبة الإنترنت |
| Why not accuracy alone? | Majority classes can mask poor minority-class recall. | class imbalance |
| Why supervised? | Training uses features and known class labels. | X وy |
| Why 27 classes? | One BENIGN label and 26 attack-related labels. | labels لا 26 حادثًا مؤكدًا |
| Why save preprocessing and the label encoder? | To reuse the fitted transformations and decode predictions consistently. | النموذج وحده لا يكفي |
| Does each CSV upload retrain the model? | No. The application reuses saved inference artifacts. | training ≠ inference |
| Is the application real-time or an IPS? | No. The current prototype performs CSV-based inference. | العمل المستقبلي مش منجز |

## بروفة مرنة وملاحظة الحركة
ابدأ بالعرض الفعلي D83، استخدم الجمل المفتاحية لا القراءة. الإشارات هنا أحداث لا ثوانٍ مقاسة؛ لو الأنيميشن سبق الكلام كمّل على المشهد المستقر، ولو Reduced Motion ظاهر اتبع ترتيب العناصر. لو نسيت تفصيلة ارجع للسؤال الرئيسي ثم أكمل، لا تعوضها بنتيجة غير مؤكدة. إذا سؤال اللجنة خرج عن فصلك، أجب بالمرجع المشترك؛ يمكن تسليم التفصيل للزميل المختص من غير تهرب. لا تبدأ التطبيق قبل S21.

| المشهد | بداية/نهاية فعلية | المدة | ملاحظة المتحدث |
|---|---|---|---|
| S01 + Supervision | — | — | — |
| S02 | — | — | — |
| S03 | — | — | — |
| S04 | — | — | — |
| S05 | — | — | — |
| S06 + Handoff | — | — | — |
| الإجمالي | — | — | — |

- [ ] عبد الرحمن يراجع الشرح ويعبر عنه بطريقته.
- [ ] يراجع معنى 75.4% و84/88/27 والفصل بين training/inference.
- [ ] أحمد يستقبل handoff دون تكرار المقدمة.
- [ ] قياس فعلي وتقييم وضوح الإلقاء؛ لا مدة إلزامية الآن.

**أدلة الحالة:** D83 source 17aa48d193d32fd4ed083dddb856c4586404f314؛ [live QA](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48994858676). هذه الحزمة مبنية على المصدر ومرجع V3.3، لا تجربة بشرية أو قياس إلقاء. حزمة AI السابقة D58 محفوظة لمن يريد تدريبًا بأسلوبه.
