# Abdul Rahman Nasr Aboelhamayel — X-IDS Presentation

**النطاق:** S01–S06

**الحالة:** قيد إعداد السكريبت؛ S01 v0.1 في انتظار اعتماد صريح

لكل سلايد: النص المنطوق، إشارات الأنيميشن، شرح الفكرة، أسئلة المناقشة وإجاباتها، المراجع، ثم حالة الاعتماد والبروفة. لا يُعد النص نهائيًا إلا بعد اعتماده، ولا تُضاف نتائج غير متحققة.

## خريطة العمل

| السلايد | السكريبت | الاعتماد | البروفة |
|---|---|---|---|
| S01 Opening + Academic Supervision | v0.1 جاهزة للمراجعة | بانتظار الموافقة | لم تتم |
| S02 Our Team | لم يبدأ | لم يعتمد | لم تتم |
| S03 Introduction | لم يبدأ | لم يعتمد | لم تتم |
| S04 Problem Statement | لم يبدأ | لم يعتمد | لم تتم |
| S05 Project Objectives | لم يبدأ | لم يعتمد | لم تتم |
| S06 System Architecture | لم يبدأ | لم يعتمد | لم تتم |

## S01 — Opening & Academic Supervision

Date: 2026-12-11. Status: proposed script for user/speaker review; not final memorization or rehearsal approval. Content baseline 20200818fbdfd6bfa37799f91c8ade1a61644bb2; S01–06 frozen by user approval. Scientific baseline amrelref3iy/SentinalAI at 9d825580ac4653cfb84d9c61ed8dffd2db54b848. Presenter: Abdul Rahman Nasr Aboelhamayel. Egyptian Arabic with English technical terms is the provisional delivery choice.

## 1. Spoken script
After the X-IDS title finishes revealing:
بسم الله الرحمن الرحيم، السلام عليكم ورحمة الله وبركاته. مع حضراتكم عبد الرحمن نصر، والنهارده هنقدم مشروعنا X-IDS، وهو Network Intrusion Detection System باستخدام الـMachine Learning. فكرة المشروع إننا نحلل بيانات حركة الشبكة ونصنفها، عشان نساعد في التعرف على الأنماط المشبوهة.

When the academic-supervision cards appear:
المشروع تحت إشراف الدكتورة لمياء المنشاوي، وبمساعدة المهندسة أمل ياسر.

When the team cards arrive, proceed to the S02 speaking pack (not yet drafted).

## 2. Animation and delivery cues
- Do not recite the changing status text during the opening animation. Let the network/shield tell the visual story; it is an illustrative animation, not real inference.
- Source clock runs logical 0–10 s, 1.5x normal playback (roughly 6.67 s of active playback); use the fully revealed title as the cue, not a stopwatch. Reduced motion differs. Opening waits for navigation after completion.
- Keep introduction on the held opening screen; proposed 22–30 s depending on pace, not measured or committed. Start the supervision transition only after the introduction ends. The next forward command triggers S01-B, not a numbered slide.
- Supervision timing: reveal 800 logical ms (~0.53 s); clear 11250 (~7.5 s), team 13150 (~8.77 s), scan 13650 (~9.1 s), static reduced-motion hold 5 s. Read both names as soon as cards are readable; keep the acknowledgment around 4–5 s in rehearsal so it fits even the reduced-motion hold. Pause for the team reveal; do not add a long speech over the automatically moving bridge.
- No animation/timing change proposed. The total speaking duration is unconfirmed; actual projector rehearsal remains required.

## 3. What Abdul Rahman must understand
An IDS detects or flags patterns indicative of intrusion; an IPS aims to prevent/block them. X-IDS is an academic CSV-based network-flow classification prototype: an uploaded flow record describes characteristics of traffic, e.g. duration, packet rates, and packet lengths. A trained classifier predicts a traffic label from its features. It is not a packet sniffer, live traffic monitor, incident verifier, or blocking system. The existing application code includes React and FastAPI inference with saved XGBoost V4 artifacts, but no live runtime validation is being asserted here. Do not explain the animation as actual packet capture, classification or protection. S01 is an introduction, not the results slide.

## 4. Likely examiner questions — study notes
- What does IDS stand for? Intrusion Detection System; identifies suspicious activity, not necessarily blocks it.
- Why use ML? It learns statistical patterns from labeled flow records to classify new records; it can help analyze many examples, but generalization and false alarms remain limitations.
- Does X-IDS monitor the network in real time? No. Current scope is classification of uploaded CSV flow records; live capture and prevention are outside the implemented scope.
- What is the difference between detection and prevention? Detection flags or predicts possible intrusion; prevention requires a separate control/policy to restrict traffic. The project currently predicts labels, not enforcement.
- Is the opening animation a demonstration? No. It illustrates the idea visually; actual model inference is separate from the presentation.
- Is a predicted attack label proof of an incident? No; the label is a model output requiring context and validation.
- What did the project use as input? Network-flow features rather than raw packet payloads; 84 numeric features for the final V4 model, with the API receiving 88 fields. Detailed counts belong to the later slides.

## 5. Evidence and approval
Presentation sources: src/slides/01-opening/OpeningSlide.tsx, SupervisionBridge.tsx, supervisionTiming.ts, src/shared/hooks/openingPhase.ts, motionTiming.ts, usePlayback.ts and src/scene.tsx at 20200818fbdfd6bfa37799f91c8ade1a61644bb2. Scientific claims: SentinalAI README.md at pinned scientific SHA above, especially project scope/model/input sections. Credits confirmed by user; Arabic transliterations are spoken suggestions, official English display unchanged. No model training rerun, live demonstration, formal timing validation or new production edit. Next: review wording and delivery style with user, approve S01 before drafting S02.


[السجل الأصلي للسكريبت](../PRESENTER_01_S01_SPEAKING_PACK.md)

## S02 Our Team

لم يبدأ إعداد السكريبت؛ يُستكمل بعد اعتماد السلايد السابق.

## S03 Introduction

لم يبدأ إعداد السكريبت؛ يُستكمل بعد اعتماد السلايد السابق.

## S04 Problem Statement

لم يبدأ إعداد السكريبت؛ يُستكمل بعد اعتماد السلايد السابق.

## S05 Project Objectives

لم يبدأ إعداد السكريبت؛ يُستكمل بعد اعتماد السلايد السابق.

## S06 System Architecture

لم يبدأ إعداد السكريبت؛ يُستكمل بعد اعتماد السلايد السابق.

[العودة لفهرس المتحدثين](README.md)
