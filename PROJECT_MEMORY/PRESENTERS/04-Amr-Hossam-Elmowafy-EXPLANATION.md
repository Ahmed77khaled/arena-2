# عمرو الموافي — الشرح الشخصي | Demonstrate

**النطاق:** S20–S24 + Closing. هذا ملف فهم وتدريب، لا نص للحفظ. مصدره [الشرح العلمي الكامل](../PRESENTATION_EXPLANATION.md) V3.3؛ حالة العرض الحي D83 المنشور والمتحقق منه.

**حزمة التدريب الاختيارية:** [Elmowafy Coaching D83](ELMOWAFY_COACHING_D83.md) — تدريب الإلقاء والديمو والبدائل والمناقشة؛ لم تُقَس البروفة.

## قصتك ودورك
استلم ناتج المحرك، وضّح مخرجات النظام قبل كشف الموقع. في D83 المنشور يكون S20 تشويقًا مفاهيميًا وS21 أول كشف فعلي؛ بعد النتيجة اشرح معناها وحدودها.

## تسليم القصة
اختتم بعودة السؤال الأول والنتائج المحفوظة، ثم المناقشة.

اقرأ الشرح المشترك أولًا؛ اشرح كل فقرة بأسلوبك، وراجع الاحترازات وأسئلة المناقشة. بعد الفهم استخدم [سكريبت V2](04-Amr-Hossam-Elmowafy.md) للتدرب على الإلقاء، ثم قِس الزمن في البروفة. لا تعتبر قراءة الملف اعتمادًا للسكريبت.

## S20 — Dashboard Interface

**مكان السلايد في القصة:** بعد أن تعرف الجمهور على المحرك والـAPI، نفهم كيف تتحول التوقعات إلى معلومات مفهومة للمستخدم، دون أن نكشف شكل الواجهة الحقيقية أو نتيجة العينة.

**الربط بما بعده:** عرفنا ما الذي يستطيع المستخدم فهمه؛ الآن نشاهد التطبيق الحقيقي وهو يعمل.

### ما يظهر ولماذا
في D83 يظهر Cyber Portal برسم SVG رمزي بعنوان CONCEPTUAL VIEW · NOT THE ACTUAL UI، وثلاثة مخرجات: Traffic overview (ملخص التدفقات)، Predicted categories (BENIGN والفئات المرتبطة بالهجمات)، Model confidence (أكبر احتمال فئة). لا تظهر صورة الموقع أو أرقام العينة. الرسم ليس mockup للواجهة ولا دليل تجربة؛ الـDashboard يعرض التوقعات ولا يشكل مصنفًا مستقلًا. الخلاصة: See the intelligence in action؛ كشف التطبيق في السلايد التالي.

### الدليل التاريخي والمذاكرة فقط
D81 كانت تعرض لقطة واجهة حقيقية في S20؛ الآن اللقطة محفوظة دون تعديل كاحتياطي لـS21. تفاصيل العينة الحقيقية وأسئلتها التالية للدراسة والمناقشة بعد الديمو فقط، لا تُنطق في S20.

### الدليل الحقيقي (للمذاكرة وبعد كشف S21)
العينة المختلطة 50 flow مختارة مسبقًا من 1000 سجل في attack_test.csv بالفهرس floor(i×1000/50)، i=0..49، دون اختيار بناء على التوقع. عقد الإدخال 88 حقلًا؛ لا Label/ground truth في الملف. التشغيل المحلي المثبت SentinalAI 9d825580 نجح: 50 طلب HTTP 200، 50 توقعًا، 10 BENIGN و40 non-BENIGN، 18 فئة هجوم متوقعة. 40/50 = 80% **prediction share** وليس Accuracy أو نسبة هجمات مؤكدة. مجال confidence 46.82–99.9997% تقريبًا من التقرير؛ ليس severity أو احتمال حادث معايرًا. عينة normal المنفصلة: 100 توقع BENIGN من 100 طلب ناجح؛ ليست قياسًا للدقة لغياب الحقيقة المرجعية. [CI المختلط](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947823767)، [CI normal](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947143263)، [تدقيق S20](../S20_DASHBOARD_INTERFACE_AUDIT.md).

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
