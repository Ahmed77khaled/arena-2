> **SUPERSEDED — DO NOT USE AS AN APPROVED SCRIPT.** This v0.1 draft was superseded by the user's explanation-first workflow decision on 2026-12-11. Keep only as historical draft; no per-slide scripts will be prepared unless later requested for a finalized speaker allocation.

# Presenter 01 — S02 Our Team — speaking pack v0.1
Date: 2026-12-11. Status: draft, pending user approval. Locked presentation source 20200818fbdfd6bfa37799f91c8ade1a61644bb2. S01 v1.0 approved. This pack introduces team members and speaking topics, not independently verified individual implementation contributions.

## 1. Slide objective
Introduce all five contributors, acknowledge four presenters, provide the audience with a short roadmap, and transition smoothly from the team to the actual problem. Do not repeat the opening title or recite long biographies.

## 2. Speaking script — proposed Egyptian Arabic
والمشروع ده هو نتيجة شغل فريق مكوّن من خمسة أفراد.

أنا عبد الرحمن نصر، وهبدأ بتوضيح فكرة المشروع والمشكلة اللي بنحاول نحلها، وبعد كده الـSystem Architecture.

وزميلي أحمد الفلاح هيتكلم عن الـDataset والـData Preprocessing.

وبعده عمرو الرفاعي هيشرح الـMachine Learning Models وإزاي قيّمنا أداءها.

وعمرو الموافي هيستكمل شرح الـSystem Implementation وطريقة استخدام النظام.

ومعانا زميلتنا آية مصلح، وهي جزء من فريق العمل.

**[الانتقال إلى S03]**

وقبل ما ندخل في تفاصيل النظام، خلينا نفهم الأول إيه المقصود بالـNetwork Traffic، وليه محتاجين نظام يساعدنا في اكتشاف الأنشطة المشبوهة.

## 3. Animation and delivery
| Visual cue | Delivery |
|---|---|
| Automatic transition from supervision to the team grid | Brief pause, look at the audience. |
| Team cards settle and names become readable | Start the first line. Do not chase the animated scan bar. |
| Five cards visible | Introduce people in the order of the actual displayed cards, with a small glance or gesture if helpful. |
| Aya's card | Acknowledge her as a full team member; do not explain why she is not presenting or assign unconfirmed contributions. |
| End of team introduction | Say the transition sentence, then advance to S03. |

Portrait scanning runs automatically after the supervision handoff; CyberPortrait.tsx uses per-card delay 650 + index ×100ms before animation scaling. TeamSlide.tsx uses 380 + index ×80ms transition delay for active cards. These are authored CSS delays, not measured speech time. Use readable names and the settled grid as cues. Proposed speech duration roughly 30–40 seconds, to verify in rehearsal; no fixed total presentation duration. No motion changes.

## 4. Deep understanding and contribution boundaries
- Five members are listed, four have presenter flags. Aya Ahmed Mosleh remains a full contributor, not a speaker.
- Exact display names: Abdul Rahman Nasr; Ahmed Elfalah; Amr Elrefaiy; Amr Elmowafy; Aya Mosleh.
- Display topics: Introduction & System Architecture; Dataset & Data Preprocessing; ML Models & Evaluation; System Implementation & Live Demo; Aya has no presentation-topic label.
- Describe topics as what each person will explain rather than claiming that a person implemented a particular subsystem. Detailed individual engineering contributions must be confirmed by the team. Later speaker slide ranges remain provisional. The live-demo topic in the display does not prove runtime validation; S20/S21 are not implemented in the deck yet.
- Do not list all full legal names verbally or repeat technical detail; the audience can read the cards.

## 5. Expected questions
**Q: How many members are in your team?**
A: Our team consists of five members, and four of us will present.

**Q: How did you organize the presentation?**
A: We organized it around the project workflow: introduction and architecture, data preparation, model development and evaluation, and system implementation.

**Q: What is your part of the presentation?**
A: I will introduce the project, explain the problem and objectives, and describe the system architecture.

**Q: What was each person's actual contribution?**
A: Answer with team-confirmed implementation responsibilities, not inferred from the speaking order. No invented contribution details.

## 6. Transition and approval
Transition sentence appears at the end of the script, leading into S03's Network Traffic topic. Source evidence: src/deck.ts (full roster and presenter flags), src/slides/02-team/teamDisplay.ts (display names and presentation topics), TeamSlide.tsx, CyberPortrait.tsx, src/scene.tsx at locked SHA above; prior user approval of S02 display names and S01–06 content. Spoken wording draft only; final delivery pace and rehearsal pending. No source edits. Next: user approves or revises S02, then S03.
