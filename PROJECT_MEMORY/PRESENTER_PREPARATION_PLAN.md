# Presentation preparation — evidence-first plan (2026-12-11)
User explicitly fixed presenter order: Abdul Rahman Nasr Aboelhamayel, Ahmed Khaled Elfalah, Amr Yasser Elrefaiy, Amr Hossam Elmowafy. Aya Ahmed Mosleh remains a full fifth team member, not a presenter. User calls latest repo "Essential AI"; exact last supplied link in project records is amrelref3iy/SentinalAI (README application X-IDS), main rechecked at 9d825580ac4653cfb84d9c61ed8dffd2db54b848. Do not substitute another repo or mix historical metrics. If user meant a different repo, reopen that exact URL before final approval. Presentation content baseline: f3dd9d78e5294d456d8e76fb0f13819ee1ca3d94 (live Last Signal, 22 numbered scenes plus unnumbered closing). S20/S21 remain planned, not implemented. No training rerun or real dashboard test established.

## Proposed sequential speaker allocation (user-approved order; ranges proposed)
| Presenter | Academic slides | Narrative |
|---|---|---|
| Abdul Rahman Nasr | 01–06 | Opening, academic supervision bridge, team, introduction, problem, objectives, system architecture |
| Ahmed Khaled Elfalah | 07–11 | Dataset, preprocessing, X/y, imbalance, ML approach (data-to-model handoff) |
| Amr Yasser Elrefaiy | 12–17 | Decision Tree, Random Forest, XGBoost V4, model comparison, confusion matrix, feature importance |
| Amr Hossam Elmowafy | 18–24 + unnumbered Thank You | Model integration, API, dashboard, demonstration, limitations, future work, conclusion/Q&A invitation |

Allocation is by coherent narrative, not identical slide counts. S01/S02 and S24/closing are brief, S21 demo needs a rehearsed time budget. S11 connects Ahmed's data preparation to Amr's models; S17 stays with evaluation. Confirm ranges with team before final speaking scripts. Keep all four in Q&A; answer within actual expertise. Team member/author contributions must not be confused with who speaks. No fixed total presentation duration supplied; provisional time targets only after animation/demo rehearsal.

## Evidence gate before any final script
1. Freeze repository commit and slide revision; enumerate visible text, figures, labels, visual implications and narration claims per slide (including transitional supervision).
2. Map each claim to exact source path/cell/table and record status: VERIFIED (source-supported), CORRECT (needs wording/data correction), PENDING (missing evidence), or ILLUSTRATION (not an observed result). Distinguish saved metrics from independently rerun experiments.
3. Review scientific methodology and caveats; record discrepancies, corrected numbers with denominator, proposed copy, and source citations. No hidden substitutions.
4. Apply approved content corrections in presentation draft only, keep old variants, verify actual rendered text and layout, and freeze exact audited revision.
5. Then create each speaker's slide-by-slide pack: simple spoken Egyptian Arabic with consistent English technical terms (proposed default; delivery language/time to confirm), key English phrases, evidence-backed study explanation, cues synchronized to existing animation, handoff sentence, essential claims, likely examiner questions and defensible answers. No unsupported deployment/performance claims, no memorization before approval. Record approved script version and evidence mapping.
6. Complete and rehearse each speaker in order; check duplication, timings, transition sentences and full-deck QA. Runtime evidence for S20/S21 and actual feature-importance output S17 are required gates. Q&A notes distinguish what we know from what remains open.

## Shared scientific anchors
Source README, feature_metadata.json, V4 config/metadata, notebooks, model/evaluation CSVs and implementation files. X-IDS is an academic CSV-based network-flow classifier, not live packet monitoring/prevention/cloud. 27 labels (BENIGN plus 26 attack-related including attempted variants), API receives 88 input fields, V4 uses 84 numeric model inputs. Final XGBoost is V4 Group-Aware only; DT/RF are baselines, older XGBoost variants internal only. Fixed held-out test 419,996 flows. V4 saved benchmark accuracy 99.9126%, macro F1 88.6905%, macro recall 87.6766%; internal group-aware validation does not imply outer group-disjoint test or external validation. Do not claim all classes detected. No saved V4 importance results yet; no source-code-only runtime proof. 
First pass for Abdul Rahman S01–06 in PRESENTER_01_EVIDENCE_AUDIT.md. No final script written, no scientific slide copy changed in this step.
