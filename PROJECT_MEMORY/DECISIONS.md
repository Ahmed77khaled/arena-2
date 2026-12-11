# Decisions and design rules

The status of each decision matters. A meeting idea is not permission to implement it.

| ID | Decision | Status |
|---|---|---|
| D-01 | Work on ChatGPT first, then Arena Refined for shared approved changes; preserve independent designs. | Established |
| D-02 | User owns final comparison/selection; assistant tracks and executes scoped work. No main merge without explicit approval. | Established |
| D-03 | 16:9 Cyber Academic visual language, navy/cyan, persistent quiet network, SVG/CSS motion; visual-first, little text, projector-legible and scientific accuracy. | Established |
| D-04 | Manual start of opening on forward/tap; wait for audience and speak after title/shield reveal. Preserve F fullscreen, user-controlled forward navigation, existing supervision handoff and current P display modes. | Implemented in stages; rehearsal open |
| D-05 | Team membership and presenting status separate; use only approved portraits; maintain original identity and consistent treatment. | Established |
| D-06 | S05 and S06: prevent redundant explanation using connected architecture/morph. Later implementation retains both slide numbers. Do not revive original proposed deletion/merge without explicit approval. | Phase A implementation |
| D-07 | S08 links appear with next cards, preserve duplicate-count timing. A presenter-triggered drop was discussed earlier but not confirmed in current implementation. | Current code / earlier proposal separate |
| D-08 | S09 84 feature inputs, excluded columns, target distinct; preserve donut and class handoff. S11 80% training to models, 20% testing independently to evaluation. | Phase B implemented |
| D-09 | S05/S06 gentler pacing (~9→10 logical seconds example), align 26 on S04, S09 mobile footer clearance. | Implemented, browser recheck open |
| D-10 | S12 & S13 diagram-first; Advantages left, Limitations right; keep instructional flow, illustrative prediction disclaimers and transition questions. | Approved direction, execute one task at a time |
| D-11 | Do not confuse Random Forest with boosting: XGBoost sequentially improves predictions; don't claim retraining the same voting forest. | Scientific guardrail |
| D-12 | Review first 13, aim for ≥90% user satisfaction, backup both versions, then continue S14–24. Final hardware/projector review later. | Approved roadmap |
| D-13 | Dark Reader caused a misleading palette display; do not treat it as evidence for changing colors. | Meeting clarification |
| D-14 | Save public-safe technical session record, decision changes and real SHAs after every meaningful step, including no-code discussions. | New continuity requirement |
| D-15 | Do not add speculative visual effects, controls, dependency changes, or choose between variants without scope approval. Existing display modes are not removed silently. | Established |

| D-16 | S12: separate Decision Nodes heading and Yes/No explanation, lower side panels, remove definition/baseline role, centre tree; retain node sizes, illustrative example and closing question. | Implemented C12-04; visual approval pending |

| D-17 | C12-05 mobile landscape only: correct closing question clearance without changing desktop design, content or animation. | Implemented; 8/8 browser cases passed |

| D-18 | C13-01: enlarge each variant's own forest graphic; retain vote semantics, timing, text and handoff. | Implemented; 8/8 browser cases passed |

| D-19 | C13-02: concise side teaching copy, retaining bootstrap, random feature selection, majority-vote illustration and comparison headings; retain a concise X-IDS role, remove redundant definition/stability prose where appropriate. Keep timing and layout unchanged. | Historical; superseded by D-25 for static copy |

| D-20 | C13-03: Advantages left, Limitations right; preserve teaching content and vote geometry while improving clearance. | Implemented; browser QA 8/8 |

| D-21 | C13-04: reveal final class and count together after all five tally segments finish; preserve layout, variant identity, question and reduced-motion final state. | Implemented; temporal QA 8/8 |

| D-22 | C13-05: use a concise question about sequential learning reducing prediction errors to introduce boosting; preserve closing timing and layout; no S14 implementation. | Implemented; browser QA 8/8 |

| D-23 | Phase D starts with read-only visual audit of all 13 slides in both variants, using frozen deployment evidence; review one scope at a time, no personal approval or S14/main changes inferred. | Authorized; D1 in progress |

| D-24 | D1-F01: correct S11 mobile summary clearance and Arena SVG/card alignment; preserve scientific content, desktop and timing. | Implemented; browser QA 6/6 |

| D-25 | Remove the four user-listed static S13 teaching sections and their descriptions in both variants. Retain separate comparison cards, diagram, voting, disclaimer, handoff, and distinct Arena narration. | Implemented; browser QA 8/8 |

| D-26 | D1-F02: improve S10 landscape mobile chart labels, counts and footnote clearance without changing values, logarithmic scale or desktop. | Implemented; browser QA 8/8 |

| D-27 | Defer notebook-dependent D2 verification; original PPTX is documentation, not proof of training code. User prioritizes removing shared top-left wordmark and rebalancing S13 after static text removal. Keep opening identity, remaining copy and animation; both variants separate. | Implemented; browser QA 8/8 |

| D-28 | Continue D2 using supplied presentation as documentation; correct roster and terminology, replace contradictory label-merging card with reported cleaned-data outcome. Defer notebook-dependent claims and preserve all animation/geometry. | Implemented; browser QA 6/6 |

| D-29 | Use short display names while preserving canonical roster; compact S05/S09 takeaways, one-second S05/S06 handoff, reposition S12/S13 comparison cards as requested. | Implemented; final browser QA 6/6 and handoff timing passed |

| D-30 | D3: audit natural playback of first 13 slides on frozen versions, including reduced motion and teaching clocks; correct only confirmed defects, retain user-led navigation and distinct designs. | Implemented audit; corrected retry passed 6/6 |

| D-31 | D4: audit forward/backward navigation, transition timing, keyboard/button/touch controls, display mode and fullscreen on frozen versions; correct confirmed defects only. | Implemented audit; passed 6/6, 744/744 assertions |

| D-32 | D5: measure frozen preview asset/load cost, RAF cadence, long tasks and repeated-navigation memory stability; investigate evidence before optimizing, preserve approved designs and motion. | Projector 6/6 passed; Cinematic 4/4 measured with ten desktop warning pairs. Neither tested optimization reliably improves cadence; preserve sources, physical hardware check open |

| D-33 | At the frozen S01–S13 checkpoint, complete Desktop and Mobile checks in both display modes, then make an independent restorable backup for each variant and stop for user acceptance. | D6 independent archives verified and clean rebuild passed. Real hardware, personal approval and S14 are separate. |

## Open decisions

- S01 final corner text and any additional wow effect: do not assume approved.
- S12 C12-01 through C12-04 implemented; visual approval remains open. C12-05 automated review passed; C13-01 browser QA passed; C13-02 browser QA passed; C13-03 browser QA passed; C13-04 temporal QA passed; C13-05 browser QA passed; D1 visual audit started.
- S13 exact side-text reduction and vote glow: decide in its own approved task.
- Browser QA failure diagnosis, final projector results and backup checkpoint: verify rather than guess.
- Final version selection: user only.

Historical meeting discussion and user preferences were summarized, not copied verbatim. Later source changes take precedence for actual implementation; user approval takes precedence for intended scope.

| D-34 | Do not port or merge the three isolated QA branches: no proven presentation optimization. Preserve test evidence. Prioritize continuous memory updates and targeted slide checks over repeated long-term archive work; full review after S24. | User requests Phase E continuation; S14 concept pending agreement. |

| D-35 | ChatGPT implements its own variant; Arena agent independently implements Arena Refined from the user-forwarded prompt. Shared scientific scope and separate designs. | S14 approved; ChatGPT deployed; Arena pending. |

| D-36 | Replace boxed S14 pipeline in ChatGPT with open sequential training trees, loss-gradient bridges and a separate animated inference score rail. Preserve toy-score disclaimer and existing shared behavior. Send revised independent creative brief to Arena. | Implemented, deployed, 6/6 browser QA; user accepts current ChatGPT appearance with room for aesthetic improvement. Arena pending. |

| D-37 | Maintain a permanent restart prompt linked from the live Project Memory README. Any new chat must verify current refs/tests, preserve independent variants, update GitHub and Notion after meaningful steps, and report concisely with minimal links. | User requested a stable prompt for any new chat; saved in CONTINUE_PROMPT.md. |

| D-38 | S14 From Error to Detection: imperfect training baseline, loss-gradient analysis, sequential tree construction, model-ready transition into new-flow inference, animated raw-score contributions and final detection. Combine previous Arena QA/layout corrections with the new story brief in one revision. Minimize static copy; retain variant identity and factual disclaimer. | User approved both improvements together; ChatGPT implementation committed, QA pending; Arena delegated. |

| D-39 | Simplify S14 for nontechnical audience: three short story beats, fewer static words, larger visual emphasis, concise advantages/limitations and deployed role. Preserve separate training/prediction, illustrative score arithmetic and disclaimer; detailed explanation belongs to presenter/accessibility text. Avoid unverified performance claims. | User approved; ChatGPT committed, verification pending; apply to Arena combined revision. |

| D-40 | S14 approved visual concept: synchronize prediction contributions with illumination of each already-trained tree and visible energy path, centered score rail, small left/right comparisons, centered DETECTED / PORTSCAN. Keep distinct training and inference and illustrative disclaimer; use editable SVG/CSS, not reference raster. | ChatGPT committed, verification pending; Arena independent revision brief. |

| D-41 | Use Codex selectively for local execution, debugging, build and browser QA when it materially improves workflow. ChatGPT supplies a task-specific prompt, suitable current model/effort, precise branch/scope and acceptance checks; reviews handoff and updates memory. Arena remains independent. | User requested; first scoped S14 mobile QA handoff. |

| D-42 | Mandatory documentation gate: record approved scope before execution, record and verify actual results after each meaningful step, sync Notion, and stop further changes if documentation fails. Applies to all agents and includes decisions, prompts, failed attempts and pending tasks. | User explicitly requires continuous recording; permanent continuation protocol updated. |

| D-43 | Two-stage presenter preparation approved: scientific notes and defense questions now; final scripts, timing, assignment and rehearsal after all slides and final variant approval. Prioritize actual notebook evidence over presentation claims. | Approved; obtain training notebook and separate preprocessing notebook if applicable; no source edits. |

| D-44 | Review-first dashboard handoff approved. Preserve original X-IDS logo/theme; update old design against actual ML source, separate existing behavior from proposed enhancements, deliver a portable implementation reference and prompt for external colleague. Do not implement dashboard or modify ML/presentation source. | Approved; design documentation only. |

| D-45 | Scientific audit of S01–14 before presenter notes, against actual pinned notebook and backend; classify supported, clarification, correction, and evidence gaps. Propose changes for approval, no automatic slide edits. | Approved; E1 read-only comparison begins. |

| D-46 | E4 batch A scientific corrections approved: S08/09/11/13, preserve visuals and timing, test before integration. | User authorized start; batch B later. |

| D-47 | Active development focus: user raised the option of discontinuing parallel Arena work and delegated the choice of focus. Freeze Arena Refined as a reversible, non-destructive archival/reference variant; ChatGPT is the only active presentation development track. No more Arena correction prompts, code, QA or deployments unless user explicitly reopens that track. Keep its canonical, candidate, preview and evidence intact; no merge, deletion, production main change or final presentation acceptance inferred. This supersedes dual-variant execution/acceptance dependencies only for active work; S15 still needs user authorization. | Active reversible freeze; no final selection or Main authorization inferred. |

| D-48 | S09 chart/heading/policy, S11 equal wire widths, S12 branch clearance; ChatGPT only. | User approved; scoped QA before integration. |

| D-49 | S12 same-level cards; S09 tiny left shift with shared center; S05 fit-content takeaway. | User requested; isolated candidate and QA before integration. |

| D-50 | Laptop/desktop presentation is the priority. Defer inherited mobile touch-footer collision as documented non-blocking limitation; prioritize desktop/projector QA and preserve approved layout/timing. | User explicitly directed; no mobile fix requested, hardware QA remains open. |

| D-51 | Codex uses unique isolated task branches and agent-managed online evidence: separate evidence branch, downloadable GitHub Actions artifacts, durable sanitized archive if permitted; user does not relay files. Preserve privacy and report retention/access blockers. | User explicitly requested; next desktop integration prompt prepared. |

| D-52 | Data-driven design-first after ML rebuild; old results historical only; draft S15–24 with pending values, central data source, reconcile all S01–24 claims on new repo receipt, final release evidence gate. | User explicitly approved design work; final evidence and publication pending. |

| D-53 | For every slide: present 2–3 visual/animation scenarios, compare whole-deck continuity, discuss and recommend, obtain explicit concept approval before implementation/Codex, then QA and live review. | User explicitly reasserted; S17 exploration not design-approved. D-52 remains in force. |

| D-54 | Continuous story, non-ML audience comprehension, one plain-language takeaway per slide, purposeful motion and whole-deck narrative review; preserve D-52/D-53. | User explicitly articulated; applies to remaining slides and final review. |

| D-55 | Apply D-54 to all S01–S24; minimal meaningful text, visual explanation, purposeful attractive motion, academic clarity for mixed expertise, support oral delivery. Consult user and obtain explicit approval before any new change or implementation delegation. | Explicitly required by user; documentation only. Existing approved S18 task sent by user; no new changes authorized. |


## S18 hinge refinement — explicit approval

2026-12-10 — User explicitly approves S18-only package motion refinement: visibly closed hold ~1 real second, ~1.5 real seconds hinge-style 3D opening rather than scale collapse, then sequential three contents after complete opening. Preserve visual layout, copy, scientific pending status, reduced-motion accessibility, S01–17, Main, Arena and canonical. Implement on isolated branch from 006bf352; test normal/reduced, replay/fullscreen, actual rendered natural closed/intermediate/open sequence and timing before preview update. No S19 or dashboard changes. User visual acceptance remains open.


## S19 hybrid A+C — explicit approval

2026-12-10 — User explicitly approves S19 hybrid A+C API Integration (request/inference/response journey). Implement on isolated ChatGPT source from independently QA-passed S18 hinge 8fd833648a06aa7c4a7467376e62469dfc7c0748. S18 publication run 48633330143 remains in progress; user has authorized S19 work but S18 live/visual acceptance is not inferred. Storyboard: application sends schematic network input along request rail to FastAPI conceptual gateway, validate/prepare according to input contract, pass to already trained model, return predicted label through response rail to application, single takeaway. Use abstract input/prediction tokens, explicit schematic and implementation evidence pending, no actual endpoint/schema/class/latency claims or backend calls. Preserve S01–18 components, shared motion, accessibility, navigation and all protected refs; registration/tests may update slide count. Draft QA only; no S20 or publication without reviewing S18 and S19 evidence. D-52/53/54/55 apply.


## S19 isolated preview and S20 portal approval

2026-12-10 — User explicitly approves both: publish exact S19 verified repair 977a702dea222f2b221b103e75ff5e26de3fb15e to isolated arena-2-draft-preview only, then develop S20 Cyber Portal concept with full attention, sequential gates. S19 first: preserve protected refs, pin candidate, repeat strict build/static/browser gates and verify exact live marker/rendered natural and reduced states; user visual acceptance separate. S20 approved choreography: distinct digital portal (not S18 hinged box), automatic logo/energy/frame reveal and actual dashboard enlargement, nominal 0–7s storyboard, intentional Launch Live Demo one-click/keyboard exception; no automatic external redirect, no duplicate dashboard or CSV Upload, verified fallback video proposed, return path to S22. Actual dashboard URL and interface evidence pending; final reveal asset and launch behavior cannot be verified until supplied. No fake UI/metrics or S21 implementation inferred. Do not begin S20 source changes before S19 publication verification and visual review. Production source main, frozen Arena, canonical and old preview remain untouched.


## 2026-12-10 — S19 live verification and cinematic dashboard handoff

2026-12-10 — S19 isolated preview successfully published and verified. Run 48646679778: build-and-qa, deploy-draft-only, verify-live, archive-evidence all SUCCESS. Hosting main 2668d1f41338cff8985dbb532cc90f00182d2e2d; exact application 977a702dea222f2b221b103e75ff5e26de3fb15e. Static 104/104 and 113/113, 12/12 pre-deploy Chromium profiles, 7/7 live profiles across regression (1), S18 (2), S19 (4). Live marker independently read from downloaded artifact 16456178520: lastSlide 19, rebuiltResults pending, exact source SHA. ZIP 9977012 bytes, SHA256 3f727149158298e9c670c84ccb1b6f7393038d9383c98ac27abb377ad43c854d, CRC clean, 39 entries. S19 summary confirms 4/4, zero errors/overflow; minimum clearance 28.53125 CSS px; normal takeaway 5257.8–5258.5ms, reduced 0.7–0.9ms. Reviewed contact sheet of all 14 live S19 images; no obvious collision at that scale. QA artifact 16455768158, 26788214 bytes, SHA256 5061d1f925e37cbc516aa3ab80fbcb8c694e01357875620891940c45b44f096e, CI logs/metadata verified, not independently downloaded this turn. Durable prerelease evidence-s19-api-977a702dea22-48646679778-1 verified two uploaded asset digests; evidence commit 5edd88677561a39539012e4152f3fe9cd905c09e. Physical projector and user's S18/S19 visual acceptance remain pending. Known S17 Windows baseline issue remains; no new application or hosting edits this turn. Protected production main, canonical, Arena and old preview refs reconfirmed unchanged.

2026-12-10 — User approves completed handoff prompt for teammate's separate real dashboard, not a slide site. User supplied existing Sentinel AI localhost screenshot showing sidebar, session overview, 4 KPIs, donut and attack category bars. Screenshot is old UI/reference only; shown counts 1100/100/1000/90.9% are not verified rebuilt results. Current remote amrelref3iy/Network-Intrusion-Detection main remains b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2, whose App.jsx differs from screenshot; teammate must inspect local current workspace and preserve newer functionality. User explicitly requests existing application redesign using standalone Cinematic Academic Design System MD, no presentation website/repo access, preserve actual CSV→FastAPI→trained model→GUI, existing React/Vite/JS/Axios/Recharts/Lucide, no backend/model changes. CSV upload is part of actual dashboard but not S20 presentation story. Standalone design system produced earlier, local MD 19059 bytes SHA256 3ce11b176b5e3bbd2e62a0d1a50358d08f2b9a492be9dfd92892ac8a13f05214 and ZIP 1415040 bytes SHA256 50fb1aa1747d278253fd3faf92a808176d1c47091e410e9061292e2ad254274b, 12 files CRC clean; zip contains MD, CSS/JSON tokens, PowerPoint/frontend prompts, start guide, five local visual references and reference README. Archive stays conversation file; standalone specification stored as text in Project Memory (check Git blob against local). Durable dashboard brief below preserves prior detailed Codex prompt requirements, not verbatim transcript. User forwards prompt + MD + old screenshot; execution not confirmed, no dashboard repo edits or runtime verification by coordinator. Screenshot is not published to public project memory. New ML evidence and final dashboard URL, screenshots, actual inference demonstration still pending. S20 Cyber Portal approved; no S20 source implementation until S19 user review and actual dashboard evidence. S21–24 separate reviews.


## S19 personal review and deferred S18 polish

2026-12-10 — User personally reviewed S19 and said it is good: accept current S19 visual design at exact source 977a702dea222f2b221b103e75ff5e26de3fb15e, live run 48646679778. S18 needs some improvement later per user; record deferred visual refinement, not acceptance and not an instruction to edit now. Specific S18 changes have not been chosen; revisit after the remaining chapter or at a separately agreed review checkpoint. Preserve current S18 and S19 source. User asks ordered remaining roadmap. S20 Cyber Portal concept already explicitly approved, S19 visual gate now satisfied, but actual redesigned dashboard UI and accessible local/hosted URL remain pending. S21 actual demo depends on verified model/API/sample and fallback recording; concept not separately approved. Recommend use time while teammate prepares UI to discuss S22 Limitations, then S23 Future Work, then S24 Conclusion, in sequence only if user agrees to defer S20/21; implementation order not changed automatically. After remaining slide design review, address S18 deferred visual polish and other known defects (including S17 Windows), reconcile all claims with rebuilt ML evidence under D-52, whole-deck QA and physical projector, speaker scripts/roles/Q&A and rehearsal, user-authorized final release. Scientific notes can proceed as an existing approved parallel read-only workstream, historical evidence clearly marked. No code, hosting, dashboard, production, Arena or canonical changes; no new slide concept approval inferred. Refs confirmed at check.


## Revised remaining-slide execution order and S22 discussion

2026-12-10 — User explicitly approves revised work order S22 → S23 → S24 → S20 → S21 → deferred S18 polish, step-by-step and document each gate. This is execution/discussion order only; final slide order remains S01–S24. S19 visual acceptance unchanged, live source 977a702dea222f2b221b103e75ff5e26de3fb15e, hosting 2668d1f41338cff8985dbb532cc90f00182d2e2d and run 48646679778 all four jobs successful; protected refs unchanged, historical ML main b1f4bb0 unchanged, updated dashboard and rebuilt results still pending. Start S22 limitations scenario discussion only per D-53/D-55. Proposed qualitative topics: generalization to unfamiliar networks, sparse attack-class evidence, valid input requirements (historical API contract to be reverified). No unverified new-model claims or historical metrics. Recommend B+C: one visual boundary-of-evidence shield with three short explanatory vignettes progressively revealed, no implied automatic unknown-attack rejection or operational defense, then one takeaway. Concept-specific approval still required. Noncontiguous development must not relabel S22 as S20 or modify accepted navigation/live preview; propose isolated review with final numbering and a separate integration decision before publication. No source or hosting change, no S23 design yet.


## S22 hybrid B+C approved

2026-12-10 — User explicitly approves S22 hybrid B+C and asks to begin, offering Codex assistance for quality. Approved storyboard: central X-IDS shield/evidence boundary, three progressively revealed simple illustrations (unseen networks, rare attack examples, input quality), restrained amber caveats, concise plain-English captions, stable final takeaway 'A prediction is not a guarantee.' Provisional 0–6 real seconds; reduced motion static complete. Rebuilt scientific evidence pending; qualitative cautions only, no quantitative data or claims of actual protection, rejection, or current external validation. Implementation order remains S22 first, S23 after review. Technical choice: standalone S22 review entry/harness, no changes to current deck.ts, scene.tsx, existing slide CSS, accepted navigation, live hosting, protected refs, or model manifest. Use actual shared design styles and network background, separate route/build entry, true 22/24 counter, review-only label, replay/F/P and all four browser profiles. Codex is appropriate for isolated implementation + real browser testing; coordinator prepares precise durable handoff, will verify returned candidate before publication/integration. Do not claim code implemented until candidate exists. No S23.


## S22 integration authorization

2026-12-11 — User provisionally accepts S22 current visual design as sufficient, explicitly authorizes integration and publication with the other slides, requests full review before S23 planning. Do not redesign S22 without separate approval. Technical implementation decision: append one actual S22 entry to the 19-slide navigable draft, retain logical 22/24 header/footer/progress via a sparse slot mapping, leave S20/21 planned (unimplemented and skipped by navigation), do not create deceptive placeholder slides. S19 Next will now go to S22, Previous returns to S19, End goes to S22; later insert S20/21 in final order. Only the isolated draft-preview hosting repo may be published, not source production main, Arena, canonical or old preview. Preserve standalone S22 component and artwork, adapt only deck integration/styles where necessary, regress unchanged earlier content and strict tests, new integration browser checks for exact numbering/progress/navigation, natural/reduced visibility, replay/fullscreen, footer/no overflow and rendered pixels. No S23 until integration publication/live QA reviewed. S18 deferred improvement, S17 Windows baseline issue, physical projector and rebuilt scientific evidence remain open.


## D-56 research-first design

2026-12-11 — D-56: user requests research-first scenario design for each slide: research the best ways to communicate its specific information BEFORE producing scenarios. Apply to remaining slides and future review of S01–24; no automatic redesign or implementation authorization. Preserve D-52/53/54/55, approved designs and S22 gate. General methodology sources reviewed: MIT EECS Communication Lab, Penn State Assertion-Evidence, Mayer multimedia learning. No S23-specific research/design yet; S22 run 48672009117 still in progress at check. No source/hosting changes.

Read [RESEARCH_FIRST_DESIGN_PROTOCOL.md](RESEARCH_FIRST_DESIGN_PROTOCOL.md).

## S24 hybrid A+B approval and SentinalAI source handoff

2026-12-11 — User approves S24 A+B Full Circle / The Final Signal and authorizes implementation, requests complete documentation, supplies amrelref3iy/SentinalAI as the new source. Preserve S23 provisional acceptance/refinement deferred, no approval to merge or release the final deck. Build isolated S24 candidate based on exact S23 snapshot; no change to older slide artwork or shared components. The new project source confirms the model identifier XGBoost V4 Group-Aware, uploaded CSV flow classification, and real-world validation caveat; use those in the conclusion without performance figures. The four context fields are raw API inputs, not V4 features. All earlier scientific slide changes require reconciliation with pinned source and separate design gates. No branding change inferred from repository name. See SENTINALAI_SOURCE_INTAKE.md. Full-deck creative review remains planned; dashboard source is available but runtime and actual demonstration unverified.

## XGBoost V4 is the final XGBoost model for the presentation

2026-12-11 — User clarifies that XGBoost V4 Group-Aware is the project's primary/final XGBoost model, the same default implemented in SentinalAI backend at pinned source 9d825580ac4653cfb84d9c61ed8dffd2db54b848. Original XGBoost, V2 and V3 are internal experiments only; do not present them as separate final models, a version series, or a required development-history slide. Retain their evidence in project memory for provenance, not audience-facing content. When comparing the three model families, use Decision Tree and Random Forest as historical/baseline comparators from the same new saved evaluation context, and XGBoost V4 as the selected model, subject to scientific reconciliation and slide-specific design approval. Do not imply V4 guarantees detection, is externally validated, or is superior to every possible algorithm. S24 already names V4 and needs no change for this instruction. User explicitly requests finishing S24 visual QA and publishing a separate interactive review, not final acceptance or merging source. No previous slide edits authorized by this request.

## S24 alternate / Evidence Finale — 2026-12-11

User wants a stronger second conclusion after reviewing A. A live run 48785758804 prepare/deploy/verify all succeeded, source 550192e1b713cebda745670793c7e71f9ceaed42 preserved. B is independently implemented at 744b87bd9dd1dfec1be290b3db5fd02b58c69688 on chatgpt/s24-evidence-finale. See [S24_EVIDENCE_FINALE.md](S24_EVIDENCE_FINALE.md) for research, 3 options, comparison, recomputation of V4 saved matrix (419629/419996 correct, 99.91% accuracy, 88.69% macro F1), storyboard, scope. B uses V4 only, actual saved offline findings and real-world validation caveat, not process recap. CI 48786783979 pending. No source merge or final visual approval. No earlier slide edits.

## S24 D approved / A excluded from comparison — 2026-12-11

User selected best of their three Flow videos as inspiration and explicitly approved a real editable D implementation. Final competition B/C/D, A archived only. No final visual choice/merge; Thank You remains separate planned closing scene. D source 28167ae4af8efdf9c7cf5fdc4a3f55bd55f2516d on chatgpt/s24-convergence-core from C. Actual source uses opening shield geometry, finite curved convergence, exactly 27 class segments, open amber validation arc, verified V4 benchmark (99.91% accuracy, 88.69% macro F1, 419,996 flows), main takeaway; no Q&A/Thank You duplication. Five-file scoped diff. Build and static suites passed, browser run 48795565782 pending at check. [Design/implementation record](S24_CONVERGENCE_TO_CORE.md). No changes to earlier slides, protected source, SentinalAI or earlier previews.

## D selected; S24 refinement and Last Signal closing — 2026-12-11

User strongly approved D design direction, requests larger logo and shared-element move into Thank You, delegates final design. Implemented isolated candidate d15700bdd5d864160a200aa0f771df1481117dd3 on chatgpt/s24d-last-signal. S24 scientific content unchanged; shield +14%, wordmark +10–11%. New unnumbered manual closing, same SVG shield travels toward S01 right-side pose, academic wings/rings retire, Thank You / Questions & Discussion appears. End still targets S24; right arrow advances into closing; return supported. Source QA 48798464009 pending. See S24D_LAST_SIGNAL_CLOSING.md for research, options, exact change and tests. Preserve original D/B/C reviews; A excluded. No final release or protected source changes.


## Presenter 01 priority — 2026-12-11 19:10 Africa/Cairo
User confirms S01–06 Abdul Rahman first, ten-gate preparation workflow, no next speaker until first complete. D-55 exact correction approval, evidence and rendered QA before script, Main/Arena protections remain. Later speaker ranges provisional.


## 2026-12-11 — S24 original-shield continuity and S01 focused review
User approves scoped S24 refinement: replace simplified local CoreShield with the actual original tilted/extruded S01 shield, continuing the same mounted object into Thank You. Preserve S24 rings, evidence, title, existing Thank You text and opening source; no changes to Main, Arena, or current live review. Source inspection confirms local CoreShield shares outline but has two extrusion layers, separate gradients and no original pose; closing currently crossfades to original. Proposed implementation: reuse existing mounted OpeningShieldSequence at settled clock 10s, position/scale into conclusion ring, fade original pedestal on S24 only, move same world element to original pose on manual closing, preserve reduced-motion and reverse. Isolated branch chatgpt/s24-original-shield-continuity from 8da7684eec96d821be4b29be6087ca67b237ff4a. Visual geometry and actual DOM/paint identity must pass before preview publication. No release authorization.
S01 focused scientific review in PRESENTER_01_S01_REVIEW.md. Source and latest SentinalAI unchanged; academic credit discrepancy unresolved, retain title/credits and visual opening until confirmation. Next S01 content approval, not final script. User requests step-by-step records and comparison against actual SentinalAI (same repo previously called Essential AI).


## 2026-12-11 — S01 name approved, S02 names approved, S03 review
User explicitly confirms supervisor display spelling Dr. Lamiaa Elmenshawy; opening already correct, change only the supervision bridge spelling and corresponding test, retain existing portrait filename, titles, timing and year. S02 displayed names approved; no team changes. Academic year/institute/TA credits not independently confirmed; leave unchanged. S03 next: actual IntroSlide.tsx reviewed, SentinalAI main rechecked at 9d825580ac4653cfb84d9c61ed8dffd2db54b848; feature_metadata.json numeric features include Flow Duration, Flow Bytes/s, Flow Packets/s, packet lengths. Proposed concise replacement for first body: “Network flows summarize traffic patterns such as duration, rate and packet size.” Other two teaching points supported conceptually; graphic marked conceptual, scan not live inference; labels are model categories, not verified incidents. No S03 change before approval.
S24 candidate 96de8dfdfaf5a18d8fce7df3a43bc5e35603d95b run 48835420855 completed FAILURE: build passed, 117/117 required, 126/126 expanded, browser stopped at pedestalOpacity<.01. SMIL opacity override is a hypothesis, not measured root cause. No publication. Name correction will be isolated from failed S24 on chatgpt/presenter01-supervisor-name, based on last verified Full Circle 8da7684eec96d821be4b29be6087ca67b237ff4a. No Main/Arena or existing preview changes. Preserve prior S24 branch and tests for separate repair.


## 2026-12-11 — S03 exact wording approved; S24 preview requested
User approves exact S03 replacement “Network flows summarize traffic patterns such as duration, rate and packet size.” Keep all other copy, timing and layout unchanged. User asks for original-shield preview link; prior S24 candidate failed pedestal opacity check, repair and rendered QA required before any new publication. S01 name candidate c1c3b54bec780d87a7d4945efd2eb96a93efec70: run 48836545900 build + 116/116 required tests passed, Chromium dependency install failed due external Microsoft apt repository HTTP 403; no rendered result. Next isolated source changes: approved S03 atop S01 candidate and scoped S24 pedestal repair on separate branch; may combine only verified changes for review, no Main/Arena edits. Existing Full Circle link remains old implementation; do not describe it as new S24 shield.


## 2026-12-11 — S05 approved, S06 focused evidence audit and isolated S04/S05 implementation scope
User authorizes the S05 exact Analyze/Prepare replacements and asks to start and document, with live review URL. S04 exact corrections already approved. To avoid interfering with Codex's ongoing publication handoff, apply S04/S05 only on new independent continuation chatgpt/presenter01-s04-s05 from combined commit 3c9987a4e3a5c38a30dd9dfcee67e84f47ed21af; do not alter combined review branch, host, Main, or Arena. Preview current public marker inaccessible; latest hosting run still old Full Circle 48832061796. New review not verified live.
S06 read actual ArchitectureSlide.tsx and pinned SentinalAI README.md, model_service.py and frontend/src/App.jsx at 9d825580ac4653cfb84d9c61ed8dffd2db54b848. The nine-card diagram is development-to-deployment lifecycle, not request direction. Proposed exact edits: “Enhanced CIC-IDS2017” → “CIC-IDS2017 flow dataset”; “Saved Model + Encoder” → “Saved Inference Artifacts”; lane 03 → “03 · APPLICATION / INFERENCE”; figure “SYSTEM PIPELINE” → “SYSTEM LIFECYCLE”. Keep layout and animation. Runtime explanation: React CSV upload → POST /predict to FastAPI (88 fields/flow) → saved preprocessing, 84 ordered numeric inputs → XGBoost V4 → decoded label and confidence → React dashboard. No retraining per upload, live capture or IPS. Optional runtime caption subject to separate visual approval. No S06 edit pending exact approval.


## 2026-12-11 — user accepts original shield review; extend identity to S22/S23 and enlarge S24 ring
User visually accepts original-shield-review ("عاجبنى جدا") and explicitly requests same shield in Limitations (S22) and Future Work (S23), and a slightly larger circle around it in Conclusion (S24). This is a scoped follow-up, not release approval. Existing live review and all previous previews remain protected. Read exact S22/S23/S24 TSX/CSS, World.tsx, scene.tsx, shield pose, relevant QA. S22 and S23 currently contain simplified shield silhouettes with Mark. Reuse the single persistent original mounted S01 shield through S22→S23→S24→Thank You, position it inside existing evidence boundaries; retain X-IDS/current-system labels, all research/pending qualifiers, diagrams, directions, metrics, animation story. Keep standalone S22 fallback intact. Proposed implementation choice within requested "slightly": increase S24 segmented ring outer radius 151→166 (~10%), inner radius 133→148, guide 142→157, amber arc 174→189, halo 181→196, keep 27 equal segments and open amber arc, center/shield size fixed. Verify actual render, clearance and continuity, reverse, reduced motion, no duplicate visible emblem. Separate branch chatgpt/final-shield-continuity from accepted 3c9987a4e3a5c38a30dd9dfcee67e84f47ed21af; no Main/Arena, host or presenter continuation changes. S04–06 QA remains open and separate. No publication before tests and review.


## 2026-12-11 — final shield recheck failed; midpoint repair authorized
User authorizes completing rendered QA and publishing a separate review, with documentation. Run 48844818925 at 56b6e530f76dc4c5ff6728a8d84f35080cacb0ca: build, 118/118 required and 127/127 expanded pass; browser fails S22 top containment (rim top 224.40387 vs boundary top 226.54788, protrusion 2.14401px); rim bottom 371.46472 vs label top 396.64523 (25.18051px gap). Previous candidate's observed label top was 383.5781. Proposed minimal S22-only correction: lower shield by 0.5cqw (7.2px at 1440), yielding predicted top clearance 5.06px and conservative label gap 4.91px based on earlier measurement. Keep scale, all assertions, S23/S24 and closing unchanged. Full browser recheck mandatory; no publication until green. Evidence artifact 16556090543 (metadata verified, screenshot bytes not inspected). Main e3efc191, Arena 11ffeb51, preview 350f174d, accepted draft host 2a0f1a52 and presenter branch a79ef518 independently unchanged. D-47 freezes Arena. S20/S21 still absent per current tests; presenter QA separate.


## 2026-12-11 — Presenter 01 content lock and academic credits approved
User replies "انا موافق ع دول" to the screenshot acceptance and listed academic-credit confirmation gate; record as acceptance of the S01–06 review candidate and the listed credits: Academic Year 2025–2026; Higher Institute for Engineering and Technology at Manzala; Eng. Aml Yasser — Teaching Assistant. Dr. Lamiaa Elmenshawy spelling previously confirmed. These are user-confirmed administrative credits, not external institutional verification. Freeze S01–06 content and design for speaker preparation at exact 20200818fbdfd6bfa37799f91c8ade1a61644bb2, successful run 48848001770, 129/129 regression, six-profile S04–06 render and screenshot review recorded. Scientific source remains SentinalAI 9d825580ac4653cfb84d9c61ed8dffd2db54b848. This is a presenter content freeze, not final whole-deck release or merge approval. S01 opening and unnumbered supervision bridge precede S02. Start S01 speaking pack only: spoken Egyptian Arabic with English technical terms as proposed default; cue to actual animation, concise acknowledgment, study explanation and defensive Q&A. Total presentation time and final delivery language not explicitly confirmed; proposed speech duration subject to rehearsal, no animation timing change. No later presenter, no source/hosting changes. Codex hosting run 48848460713 in_progress/pending at check; leave independent. 


## 2026-12-11 — Codex publication reconciled; four individual speaker files created
User supplies Codex publication report and requests one GitHub file per presenter, filled slide-by-slide, starting with Abdul Rahman S01–06. Independently rechecked hosting run 48848460713 SUCCESS (prepare/publish/verify), live browser log source d0afa2810445f45cc42fe69fa5fb633cdfe89e33, zero errors/failures, shield continuity and reverse navigation, and protected Main/Arena/presenter refs. Codex report at FINAL_SHIELD_PUBLICATION_REPORT.md records deployment 8479918211, preservation of 117 previous files across nine routes, all 130 live file digests, screenshots and geometry; physical projector and user visual acceptance remain open. Reconcile stale final_shield_followup state with verified publication, not production release. User did not explicitly approve shield visuals or exact S01 script wording in this message; keep both approval gates open. Created PROJECT_MEMORY/PRESENTERS/README.md and four named individual Markdown files. Abdul Rahman file includes exact existing S01 v0.1 script, study notes, cues and defense questions; S02–06 pending. Other three files are structure only; ranges provisional, no premature scripts. Existing S01 source record retained, no change to script text. User's request is for incremental individual files, not new deployment/merge. No production source, hosting, Arena or presenter branch edits. Next: explicit S01 script approval or requested wording adjustment, then S02 in the same file.


## 2026-12-11 — S01 revised script explicitly approved
User says “موافق اعتمدها خش ع اللى بعده ووثق”. Preserve the exact revised S01 opening/supervision lines shown in chat as approved v1.0 in the individual presenter file and S01 speaking pack. Approved delivery cues retained; timing/rehearsal pending. Clarify in study notes only that IDS is the abbreviation, X-IDS the project name; no separately documented X expansion. No content/source/deployment change. Advance to S02 draft only, not S03 or later presenters. Final shield visual approval remains separate.


## D-56 — Explanation-first slide preparation

## 2026-12-11 — Explanation-first workflow adopted; S01–S06 source audit reconciled
User changes preparation method: do not write one spoken script per slide. First verify each existing slide against the latest relevant presentation candidate and pinned scientific repository, then create a detailed explanation of slide content, meaning, scientific background, caveats and likely questions inside one persistent file per presenter. Spoken scripts are deferred until the team fixes final presenter/slide allocation; then generate a separate script only for the chosen segment if requested. Preserve the already user-approved S01 script as historical, not a template. S02 speaking-pack v0.1 is superseded and not approved; do not continue it as a script.
Verified slide refs: candidate 20200818fbdfd6bfa37799f91c8ade1a61644bb2 on chatgpt/presenter01-s04-s05; published shield d0afa2810445f45cc42fe69fa5fb633cdfe89e33; research 9d825580ac4653cfb84d9c61ed8dffd2db54b848. S01–S03 slide source blobs match between candidate and published shield; S04–S06 do not. Published Final Shield still contains old S04/S05/S06 wording. The QA-passed presenter candidate has corrected S04–S06 wording (run 48848001770: build, 129/129, six Chromium profiles). It is not merged or hosted. Do not claim the Final Shield live review contains those later corrections. Use the QA candidate as S01–S06 explanation baseline, while keeping integration as a separate pending approval.
Completed read-only content audit for S01–S06; details in PRESENTER_01_CONTENT_AUDIT.md. S01 explanation v0.1 added to Abdul Rahman's single presenter file. Scientific source review did not retrain model, reconstruct raw data, or validate a live API. Key caveats: X is not expanded in source (IDS alone = Intrusion Detection System); S02 role labels are topics not proof of contributions; S03 animation illustrative; S04 75.4% is BENIGN share of held-out test set, not accuracy; S05 84 numeric V4 features vs 88 API fields; S06 is a development lifecycle, not live request direction; current app is uploaded-CSV classification, not live monitoring or IPS. No production/Main/Arena or hosting changes.
Next: review S01 explanation, then prepare S02 explanation in the same file; continue sequentially through S06. No scripts unless later explicitly requested after allocation.



## 2026-12-11 — master Presentation Explanation and one stable review link authorized
User requests one large cumulative explanation file independent of presenters, S01–06 first, no per-slide scripts, scientifically verified against latest SentinalAI. Main confirmed at 9d825580ac4653cfb84d9c61ed8dffd2db54b848; re-read metadata, confusion matrix, frontend and backend; 316514/419996 BENIGN =75.36119%, 84 numeric V4 inputs / 88 API fields, 27 labels. User also authorizes consolidating corrected S04–06 with Final Shield into one living review URL. Selected existing /final-shield-review/ to minimize URL churn; currently still old source. Integration delegated to Codex with exact pinned refs and preservation requirements, no Main/Arena merge. Master explanation preparation authorized; legacy files retained. Handoff PROJECT_MEMORY/STABLE_PRESENTATION_HANDOFF.md. No source or hosting change yet.
