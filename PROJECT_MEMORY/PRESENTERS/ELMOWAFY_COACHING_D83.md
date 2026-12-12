# عمرو الموافي — Presenter Coaching D83 | Demonstrate

**Chapter 04 — Intelligence in Action | S20–S24 + Closing**. مادة اختيارية للتدريب بعد [الشرح العلمي الموحد V3.3](../PRESENTATION_EXPLANATION.md) و[الشرح الشخصي](04-Amr-Hossam-Elmowafy-EXPLANATION.md)، مع [سكريبت V2](04-Amr-Hossam-Elmowafy.md). [العرض D83 المنشور](https://ahmed77khaled.github.io/arena-2-draft-preview/final-shield-review/) — المصدر المثبت 17aa48d193d32fd4ed083dddb856c4586404f314. لا حفظ حرفي أو توقيت إلزامي؛ التدريب الفعلي واعتماد المتحدث لم يتما بعد.

## شخصيتك في القصة
عبد الرحمن قدم المشكلة، أحمد جهز رحلة التعلم، الرفاعي بنى المحرك. دورك توصل القيمة للمستخدم وتختم بأمانة. **Understand → Demonstrate → Acknowledge → Extend → Conclude → Thank.** لكل سلايد فكرة واحدة وجمل قصيرة. لا تعيد شرح الخوارزميات؛ اربط بما يراه الجمهور.

**استلام القصة من الرفاعي:** «زي ما عمرو وضّح، عندنا محرك بيحلل التدفقات ويرجع توقع. دلوقتي السؤال: إزاي المستخدم يقدر يفهم النتيجة ويستفيد منها؟»

**قاعدة D83:** S20 تشويق مفاهيمي فقط. لا صورة حقيقية للواجهة ولا أرقام نتيجة العينة ولا تشغيل شاشة التطبيق أمام اللجنة قبل S21. في S21 تبدأ البوابة تلقائيًا، لكن كشف التطبيق أو التسجيل خطوة مقصودة من المتحدث.

## S20 — Dashboard Interface | Understand
- **افهم:** الـDashboard يحوّل توقعات الموديل لمعلومات مفهومة؛ ليس موديلًا ثانيًا. Traffic overview ملخص للتدفقات، Predicted categories الفئات المتوقعة، Model confidence أعلى احتمال فئة. الرسم Conceptual view · Not the actual UI.
- **احكِ مع الحركة:** لما البوابة تفتح، قول: «المستخدم مش محتاج يشوف الـAPI أو تفاصيل التدريب؛ محتاج يفهم حركة الشبكة، الفئات اللي اتوقعت، وثقة الموديل في كل توقع.» عند اكتمال العناصر: «اللي قدامنا فكرة المخرجات، مش شكل التطبيق الحقيقي.»
- **احترس:** لا تقل إن الرسم screenshot أو mockup للواجهة الفعلية، ولا إن التوقع incident مؤكد. لا تذكر نتيجة الـ50 flow هنا حتى لو كنت حافظها.
- **تمرين:** اشرح الفرق بين عرض التوقع وصناعة التوقع في جملتين. لو حد سأل عن شكل الموقع، الجواب: «هنشوفه فعليًا في الديمو اللي جاي.»
- **جسر:** «خلونا نشوف الذكاء ده وهو بيتحول لنتيجة قدامنا.»

## S21 — System Demonstration | Demonstrate
- **افهم:** Input → Analyze → Prediction. الملف CSV فيه network flows، والـReact يرسل الصفوف إلى FastAPI، V4 يستخدم 84 مدخلًا رقمية من عقد 88 حقلًا، يرجع label وconfidence. التطبيق يصنف تدفقات محفوظة؛ مش live packet capture ولا IPS.
- **احكِ مع الحركة:** مع ظهور المراحل الثلاث: «هندخل بيانات الشبكة، المحرك يحللها، وبعدها نشوف التوقع والثقة.» لما الأزرار تظهر، اختر مسارًا واحدًا حسب الجاهزية. لا تقرأ النتائج قبل ظهورها.
- **Live (فقط لو متحقق مسبقًا):** قل «هنشوف تشغيل التطبيق الحقيقي على عينة CSV.» اختر Launch Live Demo ثم انتقل للتطبيق المفتوح والمختبر مسبقًا؛ خيار عنوان التطبيق يقبل HTTPS أو HTTP محليًا، لكنه لا يثبت تشغيل الخدمة. ارفع العينة التي تم اختبارها في البروفة (عينة عرض، لا عينة تدريب ML)، ثم اعرض ما ظهر بالفعل. لا تنقل أرقام التسجيل إلى عينة أو تشغيل مختلف. ارجع للعرض بعد النتيجة.
- **Recorded (البديل الموثق):** اضغط Play Recorded Demo وقل «ده تسجيل لتشغيل محلي حقيقي للنظام.» التسجيل الأصلي صامت ومدته 26.68 ثانية. اترك الرفع والتحليل والنتيجة تظهر؛ اشرح بعد ظهور النتيجة: 50 flow، 10 BENIGN، 40 non-BENIGN، أي 80% من التوقعات غير BENIGN. هذه 18 فئة هجوم متوقعة في العينة، لا 18 حادثًا مؤكدًا. العينة بدون ground truth، فلا يمكن استخراج accuracy منها. التسجيل ليس بثًا حيًا.
- **لو حصل عطل:** لا تستنزف وقت اللجنة بإعادة المحاولة. قل «هعرض لحضراتكم التسجيل المحفوظ لنفس فكرة التشغيل.» من شاشة launch استخدم Play Recorded Demo، أو ارجع Back to demo لو مناسب. لو الفيديو لم يعمل، استخدم النسخة المحلية التي ينبغي تجهيزها مسبقًا؛ السلايد يدعم لقطة أصلية عند فشل التسجيل، وفي حالة منع التشغيل قد تظهر رسالة بدل الفيديو، فاختر الاحتياطي المحلي. لو عرضت still فقط قل إنها لقطة نتائج محفوظة، لا فيديو ولا تشغيل لحظي. أوقف الفيديو قبل الانتقال أو استخدم Back to demo؛ مغادرة السلايد تعيد الحالة إلى ready.
- **دليل وحدود:** CI المحلي 48947823767 أثبت 50/50 HTTP 200، 10/40، و18 فئة متوقعة؛ 10.82 ثانية زمن تجربة محددة وليس SLA. CI normal المنفصل 48947143263 أثبت 100/100 استجابات وتوقعات BENIGN، وليس دقة 100%. لا رابط عام للتطبيق متحقق منه. D83 release تحقق من 4/4 profiles للتشغيل والإيقاف والإعادة ومغادرة السلايد، لا من بروفة اللابتوب والبروجكتور.
- **تمرين:** كرر المسار المسجل، ومسار الرجوع من Live، وحالة عدم تشغيل الفيديو بشكل منفصل في البروفة. اختبر قدرتك على شرح 80% في جملة من غير كلمة Accuracy.
- **جسر:** «شفنا النظام شغال، بس عشان نقيمه بشكل علمي لازم نعرف حدوده.»

## S22 — Limitations | Acknowledge
- **افهم:** ثلاث حدود: Unseen Networks (تغير التوزيع)، Rare Attacks (قلة الدعم)، Input Quality (صحة الخصائص). اختبار داخلي محفوظ مش اختبار خارجي، وgroup-aware validation الداخلي لا يثبت انفصال المجموعات في التقسيم الخارجي. القيم الصحيحة شكليًا قد تكون قياسات غير صحيحة.
- **احكِ مع الحركة:** عند Evidence Boundary: «الدليل اللي معانا له حدود.» ثم مع ظهور كل رسم قل جملة: «شبكة جديدة ممكن تختلف. الفئات النادرة بياناتها قليلة. والنتيجة بتتأثر بجودة البيانات الداخلة.» اختم: «A prediction is not a guarantee.»
- **دليل للمناقشة فقط:** 99.91% accuracy محفوظة لا تمنع recall صفر لفئتي Infiltration (0/7) وWeb Attack - SQL Injection - Attempted (0/1). Rebuilt evidence pending تعني أن إعادة البناء الجديدة لم تكتمل، وليس أن كل النتائج المحفوظة غير موجودة.
- **تمرين:** كيف ترد لو سأل الدكتور: هل تضمن نفس الأداء في شركتنا؟ «لا، لازم اختبار على بيانات شبكات مختلفة.»
- **جسر:** «الحدود دي هي اللي بتحدد الخطوات اللي هنشتغل عليها بعد كده.»

## S23 — Future Work | Extend
- **افهم:** نبدأ بالتحقق الخارجي، ثم تحسين rare-class recall، ثم تطوير real-time monitoring. Explore IPS بحث مستقبلي مشروط بالتحقق، وليس منعًا تلقائيًا جاهزًا.
- **احكِ مع الحركة:** عند ظهور المسارات: «أولًا نختبر على شبكات جديدة. ثانيًا نحسن اكتشاف الفئات النادرة. ثالثًا نطور المراقبة اللحظية. وبعد التحقق ممكن ندرس الانتقال لـIPS.» اختم Validate. Improve. Extend.
- **احترس:** كل البنود proposed/not implemented؛ لا تدّعِ تشغيلًا لحظيًا أو منعًا آليًا. IDS يكتشف أو يشير للاشتباه؛ IPS قد يتخذ إجراء وقائي، ويتطلب سياسة تحقق وتقييم false positives.
- **تمرين:** اربط أول هدفين بحدود S22. تحسين rare attacks يتم بالتدريب فقط ثم التقييم المستقل؛ لا نغيّر اختبارنا لنرفع النتيجة.
- **جسر:** «في النهاية، نقدر نرجع للسؤال اللي بدأنا بيه ونشوف إيه اللي حققناه بالفعل.»

## S24 — Conclusion | Conclude
- **افهم:** X-IDS prototype يربط V4 classifier بالتطبيق لعرض توقعات network flows. 27 traffic classes = BENIGN + 26 attack-related labels (منها attempted)، لا 27 هجومًا. القطاعات المتساوية في الحلقة ترمز للفئات، والقوس المفتوح يرمز للحاجة للتحقق الخارجي، مش gauge للأداء.
- **احكِ مع الحركة:** عند عودة الدرع استرجع البداية: «بدأنا بسؤال إزاي نميز حركة الشبكة، ووصلنا لموديل متدرب وتطبيق يقدر يعرض توقعاته.» عند ظهور 27 ثم النتائج: «في الـheld-out benchmark المحفوظ، حققنا 99.91% Accuracy و88.69% Macro F1 على 419,996 flow.» اختم: «بنينا research prototype، والتحقق على شبكات حقيقية مختلفة لسه مهم.»
- **احترس:** أرقام S24 ليست نتيجة عينة الديمو، ولا قياسًا جديدًا أو دليل إنتاج. لا تقول «اكتشفنا كل الهجمات» أو «ضمان الأمان».
- **تمرين:** احكِ قصة المشروع من المشكلة إلى التطبيق في ثلاث جمل بدون استطراد؛ ثم اشرح الفرق بين نتيجة الـ50 flow ونتيجة الـ419,996 flow.
- **جسر:** انهي كلام S24 أولًا، ثم انتقل للختام غير المرقم.

## Closing — Thank You | Thank
- **افهم:** ليس سلايد علميًا إضافيًا؛ رجوع الدرع الأصلي وThank You / Questions & Discussion يقفل الدائرة البصرية والقصة.
- **احكِ:** بعد ظهور الكارت: «وبكده نكون عرضنا رحلة X-IDS من المشكلة للبيانات، ومن التعلم للتطبيق. شكرًا لحضراتكم على وقتكم، ونتشرف بأسئلتكم.»
- **احترس:** لا أرقام جديدة ولا وعود، لا فيديو مستمر، ولا تفتح الواجهة ثانية إلا لو السؤال يستدعيها. في المناقشة يمكن الرجوع للسلايد المناسبة. الفريق كله مستعد للمناقشة، لا يقتصر الفهم على صاحب السلايد.
- **تمرين:** انهي الجملة ثم اسكت واستقبل اللجنة بهدوء؛ لا تكرر الخاتمة.

## قرار الديمو في يوم المناقشة (تدريب مقترح، غير منفذ بعد)
| الحالة | الإجراء | جملة صادقة |
|---|---|---|
| التطبيق المحلي جاهز ومختبر | Live من S21، ثم ارجع للعرض | «ده تشغيل مباشر للتطبيق على ملف CSV.» |
| التطبيق غير جاهز أو Live تعطل | التسجيل الأصلي من S21 | «ده تسجيل لتشغيل محلي حقيقي.» |
| WebM داخل العرض لم يعمل | نسخة محلية مستقلة تم اختبارها | «هنعرض التسجيل المحفوظ من النسخة المحلية.» |
| لا فيديو متاح ولكن still متاحة | لقطة النتائج الأصلية فقط | «دي لقطة للنتيجة المحفوظة؛ مش تشغيل مباشر.» |
| لا يوجد أي دليل قابل للعرض | اشرح المسار المفاهيمي بوضوح وانتقل | «التشغيل مش متاح دلوقتي؛ المسار هو CSV ثم التوقع والملخص.» |

قائمة جاهزية تُراجع في البروفة فقط:
- [ ] اختبار مصدر العرض D83 في fullscreen على جهاز العرض، وS20 دون كشف UI ثم S21 ready.
- [ ] تشغيل التطبيق المحلي والـbackend، فحص readiness، اختبار ملف عينة آمن دون بيانات شخصية أو حسابات حقيقية؛ حضّر التطبيق في تبويب مستقل لا يراه الجمهور قبل S21.
- [ ] حفظ WebM الأصلي وstill احتياطيًا محليًا، وفحص تشغيلهما دون إنترنت. لا تفترض أن الاحتياطيات المحلية جاهزة الآن.
- [ ] تجربة Live ثم العودة، والتسجيل وإيقافه وإعادته والرجوع، وتجربة fallback، ثم S22–24 والختام على البروجكتور الحقيقي.
- [ ] سجل الزمن الفعلي والإشكالات؛ لا تغييرات على العرض في هذا التدريب دون موافقة منفصلة.

## كارت الأرقام — للمذاكرة، لا للتلاوة
| الرقم | معناه الصحيح |
|---|---|
| 50 | سجلات العينة المختلطة المسجلة، بلا ground truth |
| 10 / 40 | BENIGN / non-BENIGN predictions في التسجيل |
| 80% | 40÷50 prediction share فقط |
| 18 | عدد الفئات المرتبطة بالهجمات المتوقعة في العينة المسجلة |
| 26.68 s | طول التسجيل لا مدة الإلقاء |
| 10.82 s | زمن تجربة التحليل المحلية السابقة لا ضمان |
| 88 → 84 → 27 | حقول API → مدخلات V4 المرتبة → مجموعة labels |
| 0/7 و0/1 | مثالان على rare-class recall في benchmark، لا الديمو |
| 419,996 | عدد held-out test flows المحفوظة |
| 99.91% / 88.69% | Accuracy / Macro F1 في benchmark المحفوظ |
| 100/100 | طلبات ناجحة وتوقعات BENIGN في normal sample منفصلة، لا Accuracy |

## 15 short English defense questions
1. **What is the dashboard's role?** It summarizes model predictions for the user; it is not a separate classifier.
2. **Is S20 the actual interface?** No. It is a conceptual view; the real application is revealed at S21.
3. **What does the demo show?** CSV-based network flow classification and presentation of labels and confidence.
4. **Is the recorded demo real?** It is an authentic recording of a previous local application run, not a live feed.
5. **What if the live demo fails?** Use the verified recording or tested offline copy and clearly identify it as recorded.
6. **Does 80% mean model accuracy?** No. It is the non-BENIGN prediction share in the recorded sample.
7. **Why can't you calculate accuracy from that sample?** It has no ground-truth labels.
8. **Does 18 mean 18 confirmed attacks?** No. It is the number of distinct attack-related labels predicted in that sample.
9. **What does confidence mean?** It is the highest predicted class probability, not severity or a guarantee.
10. **Does the model generalize to every network?** Not established. Independent external-network validation is needed.
11. **Why are rare attacks a limitation?** Few examples can lead to weak recall even with high overall accuracy.
12. **Is real-time monitoring implemented?** No. The current prototype classifies stored CSV flows.
13. **Does your system prevent attacks?** No. It is an IDS research prototype; IPS is a proposed future direction.
14. **What is the difference between demo and benchmark results?** The demo illustrates execution on a sample; the saved benchmark measures classification against known labels on 419,996 test flows.
15. **What did the project achieve?** A trained V4 classifier and local prototype for 27 traffic labels, with saved benchmark evidence and remaining external-validation needs.

## تدريب مختصر لو وقت المراجعة محدود
اختيار تدريبي وليس سكريبت بديل: اختصر شرح S20 إلى المخرجات الثلاث، S22 إلى القيود الثلاث، وS23 إلى الأولويات الثلاث وIPS المشروط. لا تختصر الإفصاح عن recorded vs live أو معنى 80% أو حدود benchmark. اشرح مع العناصر عندما تظهر، أو على الصورة المستقرة إذا خلص الأنيميشن. في Reduced Motion اتبع نفس الترتيب من غير انتظار. لا تحدد مدة نهائية إلا بعد البروفة.

## جدول التوقيت الفعلي (فارغ للتعبئة)
| الجزء | المحاولة 1 | المحاولة 2 | ملاحظات |
|---|---|---|---|
| استلام الفصل من الرفاعي | | | |
| S20 | | | |
| S21 intro | | | |
| S21 live | | | |
| S21 recorded (تجربة بديلة منفصلة) | | | |
| S21 fallback (تجربة منفصلة) | | | |
| S21 result + return | | | |
| S22 | | | |
| S23 | | | |
| S24 | | | |
| Closing | | | |
| Total live path | | | |
| Total recorded path | | | |

لا تجمع كل بدائل الديمو باعتبارها مدة واحدة للإلقاء. لا أزمنة تقديرية على أنها قياس، ولا اعتماد المتحدث مسبقًا.

## المراجع
- [S20 audit](../S20_DASHBOARD_INTERFACE_AUDIT.md) و[الشرح الشخصي](04-Amr-Hossam-Elmowafy-EXPLANATION.md).
- [D83 DemoSlide](https://github.com/Ahmed77khaled/arena-2/blob/17aa48d193d32fd4ed083dddb856c4586404f314/src/slides/21-system-demonstration/DemoSlide.tsx) · [Mixed runtime CI](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947823767) · [Normal runtime CI](https://github.com/Ahmed77khaled/arena-2/actions/runs/48947143263).
- [D83 conclusion evidence](https://github.com/Ahmed77khaled/arena-2/blob/17aa48d193d32fd4ed083dddb856c4586404f314/src/slides/24-conclusion/evidence.ts) · [D83 release CI](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48994858676).
