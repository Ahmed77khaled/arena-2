# Readability and non-technical presentation pass

This review branch is based on the organized ChatGPT version. Slides 03 and 05 are the pilot. The original finalists and main are unchanged.

## Audience-first standard
- One main idea per slide, understandable without the presenter knowing ML jargon.
- Use plain-English meaning first and technical term second; keep technical details for speaker notes or appendix.
- At 1366×768, aim for at least 18px for core narrative copy (1.35cqw at full width), 23px+ section headings, and larger key numbers. Small figure IDs are secondary, not the main story. On a phone, adapt layout rather than insist on desktop pixel sizes.
- Preserve the existing network background, manual navigation, and visual continuity. Reveal only when an animation demonstrates a concept; hold the final frame.
- Do not change verified project statistics or invent results. X-IDS uses network-flow records, not just website HTTP requests. BENIGN means normal traffic. 26 attack classes are the project's stated scope; distinguish this from measured per-class performance. XGBoost adds trees sequentially to reduce prediction error, not forests teaching one another.

## Review order
1. Slides 03 and 05: plain-language narrative, bigger text, purpose-driven objective stages (pilot implemented).
2. Slides 01–02, 04, 06: clarify title, context and end-to-end architecture without changing roles or technical facts.
3. Slides 07–11: show why data preparation, features, imbalance, and model training matter; prioritize key figures and plain explanations.
4. Slides 12–13: simplify model explanation, increase panel widths and narrative sizes, keep the vote example explicitly illustrative. Choose between the two finalist designs before integrating Slide 13; do not merge the alternatives blindly.
5. Verify desktop 1920×1080 and 1366×768, mobile landscape, animation replay, reduced motion, clipping and contrast. Run build and tests; validate the new copy and slide layout before approval.
6. Only after reviewing the existing 13 slides, design Slide 14.

Pilot visual verification is still required. No blanket font override; it could break absolute-positioned layouts.

## Full checkpoint pass

The approved 03/05 changes are retained. Slides 01, 02, 04, 06–13 have now received individually scoped typography/layout/copy edits. Technical figures, team identities and roles, the 13-slide order, existing visualization geometry, motion timings (apart from earlier RF disclaimer), keyboard/touch controls and background are unchanged. Smaller labels are deliberately retained where the 16:9 chart geometry requires it; the 18–22px target is for main narrative text, not a universal minimum. The final RF design is still a candidate, not a selection over Arena. No slide 14 has been added. Build and browser review must verify these changes before approval.
