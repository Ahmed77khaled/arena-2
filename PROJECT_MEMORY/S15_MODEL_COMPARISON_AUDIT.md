# S15 Model Comparison — scientific and design audit

## 2026-12-11 — S15 Model Comparison read-only audit completed; master v1.1
Read exact S15 source, central results manifest, tests, S16 successor, branch history, CI and browser artifact. Current manifest is pending/null; D-52 prohibits using saved historic SentinalAI metrics. S15 source/stylesheet SHAs match QA commit 8ef04e25; shared projectResults.ts and qa/test15.cjs changed later on current stable source f1990ae7, so older CI is not a full exact-current-source rerun. Old S15 run 48580483003: build, 88/88 required, 97/97 expanded passed. Browser run 48580813588: 4/4 desktop normal/reduced profiles passed, no errors/overflow/scroll, min footer clearance 89.3945 CSS px; all 12 cells Pending, no Best or integrated badge. Artifact 16422386994 SHA256 c6536cd451a5caaf413f22641a04a70281d242b20407ad6429e51e0a0658ccd6 downloaded and four final screenshots visually inspected; no mobile QA. Found future gating issue: S15 uses integratedModel directly instead of verifiedIntegration, bypassing artifact/runtime/contract/class-map/reload evidence. No current data or code changes. Research-first design scenarios A/B/C recorded; recommend A (progressive table with Macro F1 emphasis), approval pending under D-53; no Codex task. Main e3efc191 protected, S15 is draft branch content; Arena frozen. S10 Codex not disturbed. [S15 audit](S15_MODEL_COMPARISON_AUDIT.md), master v1.1. Next step: user concept approval and fresh rebuilt evidence; S16 read-only audit can follow separately.

## S15 — Model Comparison

### 1. الهدف وما يظهر
تأتي S15 بعد شرح Decision Tree وRandom Forest وXGBoost في S12–S14. هنا لا نشرح خوارزمية جديدة؛ ننتقل من فهم كل نموذج إلى مقارنة عادلة بينها. السلايد تعرض ثلاثة صفوف: Decision Tree وRandom Forest وXGBoost، وأربعة مقاييس: Accuracy وMacro Precision وMacro Recall وMacro F1. في الحالة الحالية يظهر “Evaluation set pending verification” و“DRAFT · RESULTS PENDING”، وكل الخلايا الاثنتا عشرة تعرض Pending. لا يوجد نموذج فائز أو Integrated model ظاهر الآن، وهذا مقصود وليس خطأ في البيانات.

### 2. معنى المقاييس
- Accuracy = عدد التنبؤات الصحيحة من إجمالي سجلات الاختبار. مقياس إجمالي قد يهيمن عليه أداء الفئة الأكثر شيوعًا في بيانات غير متوازنة.
- Precision لكل فئة = من السجلات التي توقعها النموذج على أنها هذه الفئة، كم سجلًا كان صحيحًا؟ Macro Precision هو المتوسط الحسابي لقيم Precision للفئات، مع وزن متساوٍ لكل فئة.
- Recall لكل فئة = من السجلات الحقيقية لهذه الفئة، كم سجلًا اكتشفه النموذج؟ Macro Recall هو المتوسط غير الموزون لقيم Recall عبر الفئات.
- F1 لكل فئة هو المتوسط التوافقي بين Precision وRecall لهذه الفئة. Macro F1 هو المتوسط الحسابي لقيم F1 للفئات؛ ليس F1 محسوبًا من Macro Precision وMacro Recall بعد المتوسط.
- Weighted average يختلف: يزن نتيجة كل فئة حسب عدد أمثلتها (support)، ولذلك قد يقترب من أداء الفئات الكبيرة. السلايد لا تعرضه حاليًا، ولا ينبغي خلطه مع Macro.

المغزى: في Multi-class Classification مع Class Imbalance، لا تكفي Accuracy وحدها. Macro metrics تعطي كل فئة وزنًا متساويًا في المتوسط؛ لكنها لا تعني أن كل فئة لها العدد نفسه من سجلات الاختبار، ولا أنها تكشف كل تفاصيل الفئات النادرة. لهذا تأتي S16 بعدها لتعرض أين تقع الأخطاء على مستوى الفئات.

### 3. لماذا يجب أن تكون المقارنة على نفس الاختبار؟
إذا اختبرنا Decision Tree على مجموعة سجلات وRandom Forest أو XGBoost على مجموعة مختلفة، فالفروق قد تعكس اختلاف صعوبة الاختبار لا اختلاف جودة النماذج. يلزم أن تستخدم النماذج الثلاثة نفس held-out test split، ونفس تعريف labels وطريقة حساب المقاييس، مع توثيق بصمة split وبيانات المصدر وإصدار التشغيل. لا نعيد اختيار النموذج باستخدام test set؛ اختيار الإعدادات يتم على بيانات التدريب/التحقق، ثم يُستخدم الاختبار النهائي للمقارنة المحددة.

### 4. حالة الأدلة — لا أرقام حتى إعادة البناء
D-52 يحكم هذه السلايد: نتائج التجارب القديمة تبقى تاريخية ولا تُنقل إلى المقارنة الجديدة. ملف src/shared/data/projectResults.ts الحالي يضع status=pending، وprovenance وdataset وcomparison وintegratedModel كلها null؛ لذلك verifiedComparison يعيد null، فتُعرض Pending بدل أصفار أو أرقام قديمة. هذا السلوك صحيح ويجب الحفاظ عليه حتى يصل دليل إعادة بناء ML الجديد. وجود CSV/تقارير ونماذج محفوظة في مستودع SentinalAI لا يجعلها تلقائيًا نتائج إعادة البناء المعتمدة لـS15.

بوابة إظهار المقارنة الحالية تتطلب manifest موثقًا: repository وcommit وrun ID، dataset SHA256 وtest-split SHA256، أحجام dataset/train/test وعدد الميزات والفئات، ومقاييس النماذج الثلاثة ضمن [0,1]، مع trainRows + testRows = cleanedRows. يجب أن تكون المقاييس من نفس مجموعة الاختبار وبنفس label set وzero-division policy. لا نضع نتائج اصطناعية من fixtures الاختبارات في العرض؛ قيم fixture داخل qa/test15.cjs لاختبار منطق التحقق فقط.

**ملاحظة تنفيذية قبل ملء البيانات:** ModelComparisonSlide.tsx يقرأ integratedModel مباشرةً بمجرد نجاح verifiedComparison، ويظهر شارة “Integrated model”. لكنه لا يستدعي verifiedIntegration، رغم أن projectResults.ts يحتوي على تحقق مستقل من تطابق model/runtime artifact hashes وtraining/runtime contract hashes وclass-map hashes ونجاح reload test. هذا يفتح احتمال ظهور شارة التكامل بمجرد توثيق المقارنة، حتى لو لم يكتمل دليل التوافق التشغيلي. قبل ملء manifest، يجب إما ربط الشارة بـverifiedIntegration أو تغيير معناها إلى “Selected model” إذا كان المقصود اختيارًا لا تكاملًا. لا يعني ذلك أن الشارة تظهر الآن؛ integratedModel حاليًا null.

### 5. علاقتها بالقصة وبـS16
S12: شجرة واحدة. S13: مجموعة أشجار. S14: أشجار Boosting متتابعة. S15: نضع نتائج النماذج الثلاثة جنبًا إلى جنب ونشرح لماذا Accuracy ليست الصورة كاملة. S16: ننتقل من المتوسطات إلى Confusion Matrix، ونرى الفئات التي أخطأ النموذج فيها وأكبر حالات الالتباس. لذلك لا نحمّل S15 قائمة الفئات النادرة أو تفاصيل الأخطاء؛ مكانها الطبيعي S16. العبارة الحالية “High accuracy alone can hide rare-class errors” تمهد لهذا الانتقال، و“Macro metrics weight each class equally” تشرح سبب عرض المقاييس الأربعة.

### 6. مراجعة التنفيذ والاختبارات
المصدر الحالي في فرع ChatGPT المستقر f1990ae7؛ Main المحمي e3efc191 لا يحتوي مسار S15، ولم يتغير. فرع S15 الأصلي 8ef04e25 متأخر 47 commit عن المصدر الحالي، لكن SHA لملفي ModelComparisonSlide.tsx وstyles.css متطابق بين النسختين. ملف projectResults.ts وqa/test15.cjs تغيرا بعد ذلك، لذلك لا نعتبر QA القديم تحققًا كاملًا من كل ملفات المصدر الحالية.

على commit 8ef04e25 نجح Build، والاختبار المطلوب 88/88، والموسع 97/97 (run 48580483003). Browser QA منفصل على المصدر نفسه نجح 4/4 حالات: 1440×810 و1280×720، normal وreduced motion؛ لم تظهر أخطاء أو overflow أو scroll، وأقل مسافة بين المحتوى والـfooter كانت 89.3945 CSS px. كل الحالات أكدت 12 خلية Pending، صفر خلايا Best، وعدم ظهور Integrated model. تم تنزيل artifact 16422386994 والتحقق من SHA256: c6536cd451a5caaf413f22641a04a70281d242b20407ad6429e51e0a0658ccd6، ومراجعة لقطات final الأربع بصريًا. هذه اختبارات سطح مكتب فقط؛ لا توجد mobile profile. وبسبب تغير manifest والاختبار بعد commit QA، لا ندّعي أن f1990 نفسه حصل على إعادة تشغيل S15 CI/Browser QA كاملة.

### 7. البحث البصري والسيناريوهات المقترحة — غير معتمدة بعد
البحث يؤكد أن Macro هو المتوسط غير الموزون للفئات، وأن weighted يزن بحسب support؛ لذا يجب ألا نخلط الاسمين أو نختزل التقييم في Accuracy. في العرض، الجدول يعطي قراءة دقيقة للقيم، بينما heatmap يساعد على رؤية الأنماط بسرعة لكنه يحتاج مقياسًا ثابتًا وأرقامًا ظاهرة حتى لا يبالغ بصريًا في فروق صغيرة. [Scikit-learn: model evaluation and averaging](https://scikit-learn.org/stable/modules/model_evaluation.html)؛ [Systematic review of ML output visualisation](https://www.mdpi.com/2813-2203/5/3/24).

**A — جدول تدريجي محسّن (الأقرب للاستمرار الحالي):** تظهر أسماء النماذج أولًا، ثم المقاييس عمودًا بعد عمود، مع إبراز هادئ لعمود Macro F1 ووسم أفضل قيمة لكل مقياس بعد اكتمال الجدول. نحافظ على عبارة “Same held-out test set” فقط بعد التحقق، ونبقي الشارة المنفصلة للتكامل رهينة verifiedIntegration. الميزة: أرقام دقيقة ومقارنة مباشرة، ويكمل انتقال S12–S14 دون تغيير مفاجئ في الهوية. العيب: الجدول أقل سرعة في إظهار النمط من visualization رسومية.

**B — Heatmap مقارنة 3×4:** ثلاثة صفوف للنماذج وأربعة أعمدة للمقاييس، كل خلية تعرض القيمة الرقمية واللون يستخدم مقياسًا ثابتًا 0–100 لجميع الخلايا. يضاف إطار/رمز نصي لأفضل قيمة، فلا نعتمد على اللون وحده. الميزة: النمط والفروق تظهر سريعًا. العيب: اللون قد يضخم فروقًا صغيرة، ويحتاج شرحًا بصريًا إضافيًا للجمهور غير المتخصص.

**C — Macro F1 كقصة رئيسية:** رسم أفقي بسيط يقارن Macro F1 للنماذج الثلاثة، وبجواره أرقام Accuracy وMacro Precision وMacro Recall كقيم مساندة صغيرة. الميزة: takeaway سريع وسهل الشرح. العيب: قد يوحي خطأً بأن اختيار النموذج يعتمد على Macro F1 وحده قبل تثبيت معيار الاختيار، ويقلل حضور بقية المقاييس.

**التوصية المبدئية: A مع إبراز Macro F1 بوضوح دون إخفاء المقاييس الأخرى.** نحتفظ بالجدول الحالي كقاعدة لأنه مناسب لثلاثة نماذج وأربعة مقاييس، ونضيف وضوحًا بصريًا لا زخرفة. لا نعلن “أفضل نموذج إجمالًا” أو Integrated model قبل اكتمال الأدلة والقرار. هذا اقتراح للمناقشة فقط؛ D-53 يتطلب اعتمادك الصريح قبل أي تعديل أو إرسال مهمة إلى Codex.

### 8. أسئلة المناقشة
- Why compare all models on the same test set? — To make the comparison fair and keep test difficulty constant.
- Why is accuracy not enough? — A majority class can dominate accuracy while rare classes are missed.
- What does macro average mean? — It gives each class equal weight when averaging its metric.
- Is Macro F1 the F1 of Macro Precision and Macro Recall? — No. It is the mean of the per-class F1 scores.
- Does “Integrated model” mean the highest metric? — No. It means the model selected and verified for application integration; it must be supported by integration evidence.
- Are the Pending cells zero? — No. Results are intentionally withheld until the rebuilt evidence is verified.

**المراجع:** [S15 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/15-model-comparison/ModelComparisonSlide.tsx)، [S15 CSS](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/15-model-comparison/styles.css)، [central results manifest](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/shared/data/projectResults.ts)، [S15 tests](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/qa/test15.cjs)، [S16 next slide](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/16-confusion-matrix/ConfusionMatrixSlide.tsx)، [Build and tests run 48580483003](https://github.com/Ahmed77khaled/arena-2/actions/runs/48580483003)، [Browser run 48580813588](https://github.com/Ahmed77khaled/arena-2/actions/runs/48580813588).

---

