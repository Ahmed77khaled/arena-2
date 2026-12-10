# S22 — Limitations | scenario discussion, not implementation approval

## Purpose and position
Final narrative: after the real S21 demonstration, honestly distinguish a working classifier from complete security protection. Bridge to S23 Future Work: each verified limitation motivates a concrete development direction. User approved working on S22–24 first while actual dashboard arrives; final deck order does not change.

## Evidence and wording
- Generalization: “Unseen networks — performance may vary.” Historical notebook used a stratified random split, not an external site/time-disjoint test. The rebuilt model's validation is pending; do not assert it has no external evaluation.
- Rare classes: “Rare attacks — limited examples can reduce reliability.” Historical dataset had very low support in several classes; current class distribution and per-class metrics must be verified. No numeric claims or invented error probabilities.
- Input contract: “Input quality — valid features are required.” Historical FastAPI expects required numerical columns and rejects invalid values; confirm actual new contract before final release. No claim of automatic cleaning, live capture, novel-class detection or prevention.
- Detection is not prevention: useful spoken distinction, not an additional dense visual card unless separately approved. Current capability verification pending.
- Takeaway proposal: “Detection is valuable. Its limits still matter.” or “A prediction is not a guarantee.” Use second as recommended concise takeaway.
- Label pending rebuilt evidence in draft; historical findings stay in notes, not shown as current results. See ML_SOURCE_EVIDENCE.md, SCIENTIFIC_AUDIT_E2.md, ML_REBUILD_SYNC_PROTOCOL.md and projectResults.ts pending manifest.

## Alternatives
A — Three limitation panels. Three large equally weighted columns (network/domain, rare examples, input contract), icon and one short label each; stagger reveal, then takeaway. Extremely readable and simple, but resembles earlier card layouts.

B — Boundary of confidence/evidence. One large X-IDS shield outline or abstract model symbol inside a subtle dashed evidence boundary. Three connected external vignettes around it represent changing networks, sparse examples and malformed/missing features. Each appears in order, using amber highlights and neutral labels; no arrows implying actual model rejection or detection, no boundary interpreted as measured probability. Strong identity/story, risk of overcomplicated layout or shield interpreted as protection; title and note clarify conceptual illustration.

C — Three visual mini-examples. One horizontal teaching strip: two differing network topologies, sparse labeled dots, a complete vs incomplete feature row. Reveal one at a time and finish all visible, no fake measured chart values. More explicit for non-ML viewers, risk of crowded details.

Recommendation B+C: combine a restrained central evidence-boundary symbol and three simple visual vignettes (not boxed mini-dashboards). Keep three headings and short captions, one takeaway, shared persistent network background dimmed, restrained cyan for identity and amber for caveats; final frame stable and readable. Prefer 4–6 real seconds total reveal as provisional timing; no flashing, no red failure animation, no numerical scores. Reduced motion complete immediate static. User chooses concept before implementation. No final exact timing/geometry approved.

## Noncontiguous work gate
Existing source deck.ts registers S01–19 as contiguous slides and footer/navigation uses actual positions. A development candidate for S22 must preserve its true identity and final number, not silently append it as S20. Before code, agree on isolated preview strategy (e.g. standalone review harness for S22 or dedicated draft with clearly labeled reserved slots and regression checks). No changes to live S19 preview, source main, Arena, canonical, or accepted S01–19 without separate approval. Integrate into final S01–24 order only after appropriate review; S20 and S21 remain dashboard-dependent. D-42/52/53/54/55 apply.


## S22 hybrid B+C approved

2026-12-10 — User explicitly approves S22 hybrid B+C and asks to begin, offering Codex assistance for quality. Approved storyboard: central X-IDS shield/evidence boundary, three progressively revealed simple illustrations (unseen networks, rare attack examples, input quality), restrained amber caveats, concise plain-English captions, stable final takeaway 'A prediction is not a guarantee.' Provisional 0–6 real seconds; reduced motion static complete. Rebuilt scientific evidence pending; qualitative cautions only, no quantitative data or claims of actual protection, rejection, or current external validation. Implementation order remains S22 first, S23 after review. Technical choice: standalone S22 review entry/harness, no changes to current deck.ts, scene.tsx, existing slide CSS, accepted navigation, live hosting, protected refs, or model manifest. Use actual shared design styles and network background, separate route/build entry, true 22/24 counter, review-only label, replay/F/P and all four browser profiles. Codex is appropriate for isolated implementation + real browser testing; coordinator prepares precise durable handoff, will verify returned candidate before publication/integration. Do not claim code implemented until candidate exists. No S23.
