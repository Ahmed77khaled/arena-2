# Current state — 2026-12-09

## Source-of-truth snapshot

| Ref | Verified SHA |
|---|---|
| Main | `e3efc1913f73d83e19ec174ec329634b2df2e7b9` |
| ChatGPT refined | `d7c9e2383550d91520301249d03f6c5738743e9b` |
| Arena refined | `bce88e6f9ab718a9dbc98eb502fe62083567765d` |
| Preview main | `1464b05ce970b99893ea38f4ddafd3df84211e66` |

These are a snapshot, not a promise of latest state forever. C12-05 mobile correction deploy 48271440912 succeeded with 51/51 tests each; the following C12-04 and QA notes are historical. Re-fetch before editing. Latest verified deploy: [48266402463](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48266402463), completed success; 50/50 code tests in each current variant. Historic browser QA: [48255151011](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48255151011) Phase B failure, [48256933484](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48256933484) pacing/alignment failure. Cause not confirmed; do not infer a product bug from workflow failure alone. Phase A browser QA [48251919599](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48251919599) succeeded. C12-01 through C12-04 have not been visually checked on browser/projector.

## Presentation scope

React + TypeScript/Vite; cinematic 16:9, dark navy/cyan persistent network and SVG/CSS animation, browser presentation. User-directed navigation; animations self-run. Existing P-key persistent visual modes and synchronized 1.5x logical clock were introduced in later projector commits; keep these unless user requests a change. Do not assume old wall-clock timing: verify motionTiming.ts. Opening manually begins, and the subsequent supervision V3 bridge was added later; inspect latest navigation logic before modifying.

| Slide | State / known focus |
|---|---|
| S01 Opening | Waiting/manual start, chrome removed, identity/typography/phase text refined; later supervision bridge. Actual rehearsal and projector acceptance open. |
| S02 Our Team | Four approved portraits and scan effect committed; crop updates, topic labels and projector refinement; five members, four presenters. Check current assets/labels if touched; consent/visual confirmation not inferred. |
| S03 Introduction | Directional soft scan, one bidirectional cycle/fade, calmer motion; preserve storytelling. |
| S04 Problem Statement | Calmer motion; last micro-polish aligned attack count 26. Earlier browser QA failure unresolved. |
| S05 Project Objectives | Five cards, gentler pacing; remains separate slide with morph to S06. No deletion or renumbering. |
| S06 System Architecture | Phase A connected pipeline / noncrossing paths; morph; slower pacing. |
| S07 Dataset Overview | Preserve source data and transition. |
| S08 Data Preprocessing | Progressive connectors timed with next cards; duplicate countdown slowdown/final reveal; preserve current timing. Earlier manual-trigger idea not assumed implemented. |
| S09 Features (X) and Target (y) | Phase B separated 84 features, six excluded columns and target (27 classes); donut preserved; phone footer clearance. |
| S10 Target Classes and Imbalance | Projector readability; no palette changes based solely on Dark Reader. |
| S11 Machine Learning Approach | Phase B independent 80% training / 20% held-out testing routes, evaluation and model areas. |
| S12 Decision Tree | C12-01 widened diagram; C12-02 enlarged nodes and labels; C12-03 split comparison columns; C12-04 implemented and deployed; visual review pending, C12-05 pending. |
| S13 Random Forest | C13-01 canopy enlargement committed; independent variants retained. |
| S14–S24 | Planned, do not start until first 13 reviewed and user approves. S14 intended XGBoost. |

## Execution queue

| Task | Status |
|---|---|
| Phase A — Architecture & Motion (S05→S06, S08) | Implemented/deployed, browser QA passed |
| Phase B — Analytical Slides (S09, S11) | Implemented/deployed; browser QA failed, recheck open |
| Micro-polish S04/S05/S06/S09 | Implemented/deployed; browser QA failed, recheck open |
| C12-01 — enlarge tree | Implemented, 45/45 each, deployed; visual review pending |
| C12-02 — enlarge nodes and labels | Implemented, 47/47 each, deployed; visual review pending |
| C12-03 — advantages left, limitations right | Implemented, 49/49 each, deployed; visual review pending |
| C12-04 — reduce nonessential text | Implemented, 50/50 each, deployed; visual review pending |
| C12-05 — preserve/check packet & closing handoff | 8/8 browser cases passed; 51/51 code tests each; personal visual acceptance open |
| C13-01 — expand forest visual | Deployed, 52/52 code tests each; browser QA 8/8 |
| C13-02 — reduce side explanation | Deployed, 53/53 code tests each; browser QA 8/8 |
| C13-03 — align advantages/limitations layout | Corrected deployment; 54/54 code tests each; browser QA 8/8 |
| C13-04 — preserve voting and animation | Authorized; motion review starting |
| C13-05 — preserve XGBoost handoff | Pending |
| D1–D6 — visual/content/motion/navigation/performance/backup | Pending |
| First 13 approval (target ≥90% user satisfaction) | Not yet approved |
| S14–S24 | Locked pending approval |
| Whole-deck review and rehearsal | Pending |

C12-01 details: tree span 820→900 design units, height 360→370; symmetric root x=640, leaves x=190/540/740/1090 y=550, radii unchanged; related seed/callout coordinates aligned. Packet path derives from anchors, timing unchanged. Only DecisionTreeViz.tsx, DecisionTreeSlide.tsx, qa/testModelLayout.cjs changed in each working branch. Preview CI adds the two tests. No S13/S14/main changes.

C12-02 details: Root radius 26→34, decision nodes 20→26, leaves 15→18. ROOT label 18 SVG px Arial bold; four structural callouts max(9px, 1.5cqw), Arial bold. Anchors, route, timings, original wording, side panel and question retained. Updated previous geometry test to preserve anchor coordinates rather than obsolete radii; added two C12-02 static source/geometry tests. Changed only DecisionTreeViz.tsx, DecisionTreeSlide.tsx and qa/testModelLayout.cjs per working branch. Preview README triggers existing deployment CI. Latest user instruction authorized this step, not visual approval.

C12-03 details: two separate equal-width side columns at design-space x=72 and 1112, top y=220, width=256, reveal at logical 3.0s. Advantages left, Limitations right; original definition and X-IDS role retained below the right-hand list for the separately authorized C12-04 text review. Removed old right-only !important positioning from S12 projector layout; added scoped matched typography and border-box sizing. No tree geometry, route or timing changes. Files: DecisionTreeSlide.tsx, shared/styles/projector-layout-d.css, qa/testModelLayout.cjs in both variants. Added two static tests for coordinates, separation, and original text. No rendered-browser clearance claim; visual review remains open.

C12-04: user requested two-line Decision Nodes label, lowered panels, removed definition/baseline role, and centred tree. Both source heads implement this: root x=720 (all nodes +80), span 900 and radii 34/26/18 unchanged; panels y=285, adjusted overlays, illustrative result and closing question retained. Files: variant-specific DecisionTreeSlide.tsx, DecisionTreeViz.tsx, shared/styles/projector-layout-d.css, qa/testModelLayout.cjs. Logical timings retained in source; rendered clearance and packet playback not verified.

Historical browser logs show failing checks including policyClear=false (Phase B) and dataNodeContained=false / mlFooterClearance=-17 (micro-polish); exact root cause/current reproducibility still open.

C12-05 started with user authorization. Exact deployment artifact 16264153365 (run 48266402463) downloaded and source-commit.txt verified for both variants (c09ac18/b789fa2). Source route ROOT (720,180) → DR (995,340) → RR (1170,550), illustrative BENIGN disclaimer and closing question retained. Local Chromium navigation blocked by environment (ERR_BLOCKED_BY_ADMINISTRATOR); connected browser unavailable in this chat. Isolated QA branch qa/c12-05-decision-tree created in preview repository from 4d35325; [QA workflow commit](https://github.com/Ahmed77khaled/arena-2-preview/commit/00d197f7e3d683adce7e1c05c24c76957a94df39) tests exact artifact, layout, packet, reveal order and S12↔S13 navigation across eight planned cases. No Actions run/result confirmed yet (first lookup empty, subsequent lookup error). No visual pass or approval claimed. Presentation sources, production main and preview main untouched; C12-05 remains in progress pending actual results and user review.

C12-05 QA attempt 1 [48267888278](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48267888278) failed during browser installation: Playwright 1.51.1 does not support ubuntu26.04-x64; S12 checks skipped. Exact artifact extraction and SHA verification succeeded. Fixed only isolated QA workflow by pinning ubuntu-24.04 and installing Chromium dependencies ([6c026ec](https://github.com/Ahmed77khaled/arena-2-preview/commit/6c026ecb6bab862421125a69528a845c4ec87797)). Retry [48268091864](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48268091864) observed in progress; no result yet. No presentation modifications.

C12-05 browser run [48268091864](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48268091864) completed failure: 5/8 cases passed, 3 failed. ChatGPT 1440×810 motion passed: packet visible, 99.8113% sampled progression, exact route M720 180 L995 340 L1170 550, playbackRate 1.5, result before question, final opacity 1; handoff/back passed. Both desktop static cases per variant passed at 1440×810 projector and 1280×720 cinematic. At 844×390 ChatGPT question intersects deck bar by 3.25px; Arena result/question intersect ~8.66px horizontally and ~3.92px vertically. Arena motion timed out (18s) during navigation; no packet measurements from that case. Report and screenshots: [artifact 16265888563](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48268091864/artifacts/16265888563). No physical projector or manual screenshot review claimed. Isolated Arena motion retry [6337bc7](https://github.com/Ahmed77khaled/arena-2-preview/commit/6337bc79daee46aef69439e43f8ce3a1bc7e2811) adds transition settling, navigation target/current logging and failure capture; retains exact artifact and checks. No presentation or main edits. Mobile layout corrections require a scoped approval; no Random Forest work.

Arena-only retry run [48269263699](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48269263699) started; exact artifact verification and browser install passed, S12 QA in progress at last check. Notion checklist updated with the 5/8 results, two mobile overlaps and retry link.

Arena-only retry [48269263699](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48269263699) succeeded (1/1, all 11 assertions true; no browser errors). Packet visible, sampled progress 99.6089%, final offset 100%, exact route M720 180 L995 340 L1170 550, rate 1.5, result before question, final result/question visible, zero tested overlaps, navigation S12→S13→S12 passed. [Screenshots/report artifact 16267815162](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48269263699/artifacts/16267815162). Latest result per unique case across original and retry: 6/8 passed (all six desktop cases), 2/8 failed (mobile overlaps). The original Arena navigation timeout did not reproduce with settled transitions; no presentation code changed, so do not claim a product fix. Notion updated. Remaining: scoped approval for mobile-only clearance correction, retest those cases, user visual acceptance and physical projector check. S13 polish remains unauthorized.

2026-12-09 user approved C12-05 mobile-only correction. ChatGPT parent c09ac186552c93931eb0dfda7b8c61d1cb0a00a4 → CSS 7ec9fd3aae8b0fd4257d6bbe1baf61d05bbcffa8 → static test 598bab6afc48bb6e7363e0c0010db0fe1f5d4759. Scoped max-width 950px landscape S12 question: left 30%, width 36%, top 78.5%, border-box, Arial 1.95cqw/1.15, reduced padding; retains desktop geometry, result, packet and timings. No rendered validation yet. Arena implementation next, then preview and QA. Main untouched.

Arena parent b789fa20fc30ae5aae19ce00c1c432d635c79bf9 → CSS 41066355ff373e4b8357f2e250aa10202e6cb3ea → static regression test 279cc3842bb47b819bd3cd9becd0203fba5cd884. Same mobile-only CSS and test as ChatGPT; desktop rules, result, tree and timings untouched. Both source corrections committed; deployment and rendered QA pending.

Preview repository main (not presentation main) 4d353259910ecbd5dbb53011aafdb50c2eb73164 → 4340e4a16cd76d3e5e6737e7db77e7fd647c247e README trigger; deploy [48271440912](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48271440912) in progress. Old 50/50 counts refer to prior C12-04 build only. New browser QA must verify new exact SHAs.

Isolated QA branch 6337bc7 → [0ff1f54](https://github.com/Ahmed77khaled/arena-2-preview/commit/0ff1f5498df83446ac1d7acf409403ebf545cd5f): exact new deployment run 48271440912 and new SHA checks; repeat all eight cases with settled navigation. [Regression run 48271588832](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48271588832) queued at last check. Prior 6/8 results remain historical; no new browser pass claimed.

Deploy [48271440912](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48271440912) completed success (build 148190033293, deploy 148190435877). Verified build log exact ChatGPT 598bab6 and Arena 279cc38; 51/51 static/code tests each, 0 failed. Pages artifact 16267437695. Browser regression run 48271588832 in progress; not yet visually verified.

C12-05 final regression [48271588832](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48271588832) succeeded 8/8, no errors or tested overlaps, both mobile cases question/footer clearance 4.42px and question/result horizontal clearance 19.08px; both motion cases reach final offset 100%, rate 1.5, result before question and S12↔S13 navigation passed. Artifact 16268415559. Exact deployed source 598bab6/279cc38, 51/51 code tests each. User authorized beginning C13-01 (expand forest visual only); S12 automated gate passed, personal visual/projector acceptance not inferred. No S13 text, vote timing, other slides or main changes authorized.

C13-01 implemented in both independent sources. ChatGPT parent 598bab6 → 63a78b11edfbb89a13ff99adbecf7216c3329868 (RandomForestViz.tsx) → c3dfad22538f52b84861c3e244d85900f685544f (qa/testModelLayout.cjs). Each tree outer leaf span 104→140 (+34.6%), height 96→104, radii 10/8/6→12/10/8, vote-link moved below leaves; original centres, bus and vote row retained. Arena parent 279cc38 → 106a084ac036350bb9f39deb08ec6d50bb5ee760 (RandomForestViz.tsx) → 2c80f76f5d1eb661dc931d974e645d33c8048caf (qa/testModelLayout.cjs). Outer leaf span 92→128 (+39.1%), height unchanged to preserve narration and chip lanes; radii 9/6.5/5.5→12/9/7, ground y434→438, feature pips shifted 3 units, original leaf reveal offsets explicitly preserved. Both retain five column centres, 3 BENIGN/2 ATTACK illustrative votes, final question, narration/text, and timing. Static geometry regression added; rendered QA and deployment pending. No S12 or main changes.

Preview main (independent preview repository only) 4340e4a → e192c0f80be493dc999e8f077421d59ec07e3614 README trigger, deploy [48272855993](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48272855993) in progress. Source main remains e3efc19. New static and browser checks not yet confirmed.

C13-01 deploy [48272855993](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48272855993) completed success; build job 148194913020 verified exact c3dfad2/2c80f76 and 52/52 code tests per variant, 0 failures; artifact 16268123364. Isolated QA workflow reused on its existing qa/c12-05-decision-tree branch, commit [2f739b5](https://github.com/Ahmed77khaled/arena-2-preview/commit/2f739b59ce1bd4e444f71366cb78ff4d211c7661), tests exact new artifact and eight desktop/mobile cases (five trees, enlarged spans, clearance, vote registration, illustrative result and question). Run [48273106578](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48273106578) in progress at last check. No manual or physical-projector acceptance claimed.

C13-01 browser run [48273106578](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48273106578) completed 7/8: all six desktop and ChatGPT landscape cases passed; Arena landscape failed only normalized canopy span (117.756 vs expected 128). Inspection confirms existing mobile .rf-slide scale(0.92) explains the measurement (128×0.92≈117.76). Corrected test normalization using SVG getScreenCTM rather than outer frame width, retaining all assertions, no presentation edits. QA-only commit [93714f5](https://github.com/Ahmed77khaled/arena-2-preview/commit/93714f5ccdffdcf4f30dbad999c850f83a2cfc53), retry [48273973589](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48273973589) queued. Arena leaves/chips gap measured ~0.98px desktop and 0.44px mobile (before stroke); flag for clearance improvement in later layout task, not a proven overlap. User requested remaining S13 work and to begin; C13-02 text reduction is next after C13-01 verification.

C13-01 corrected browser QA [48273973589](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48273973589) passed 8/8 with all nine assertions per case, no errors. Rendered SVG-normalized spans 140 and 128, including Arena mobile. Artifact 16269545077. No source change in retry; 52/52 code tests per variant and deployed SHAs c3dfad2/2c80f76 unchanged. User authorized C13-02 side text reduction only; keep all explanatory concepts in short form, preserve comparison sections for C13-03, timings, vote/disclaimer/question and variant identity. Arena leaf/chip clearance still flagged for C13-03; no manual visual or projector approval inferred.

C13-02 source implemented. ChatGPT parent c3dfad2 → 9a8351afa375f4f443b5df162636e64677cd8371 (RandomForestSlide.tsx) → c6b5ccbf728688e81c73b9d501207d2e64cd14f5 (static test). Removed repeated definition and X-IDS role, shortened five topic descriptions. Arena parent 2c80f76 → 2be692fac2ca749b548878f04839b453ba6b445a (RandomForestSlide.tsx) → da966bb64b5318fe500e77acd56cb1408af30702 (static test). Removed duplicated stability and role notes (8→6), shortened retained notes, kept probability-averaging caveat and original reveal offsets for retained notes. Both preserve bootstrap with replacement, random subset per split, illustrative majority vote, advantages/limitations and existing closing question. Narration, geometry, CSS, vote timing/data, other slides and main unchanged. New static tests and browser validation pending.

Preview main e192c0f → 90353e9db381c3b5f19858feebe995af49e70392 README trigger; C13-02 deploy [48274730752](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48274730752) in progress. Production main untouched.

First C13-02 build [48274730752](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48274730752) failed: ChatGPT 52/53, existing qa/test09.cjs requires Role in X-IDS; deployment skipped. Arena test not reached. Restored concise role teaching point in both variants rather than weakening original guard. ChatGPT c6b5ccb → ce5461e368df298a05cf24562a51a33c93257542 → 2279ba94cb3b115d36a17cca478207e8e153f198; Arena da966bb → 3af860cc1e2b401b63b1e9475ab0f7c9fa1a0fde → d2b41bd22ed12f87c44aa063abb9ac130c2f57ac. C13-02 new test now requires role, still excludes repeated stability/definition prose. Arena retained seven notes (not six); role lit at original 7.65. No timing, geometry or main changes. Retry required.

C13-02 retry preview 90353e9 → 37409a25bfc37a1c31c5d89c113d3bf106efa554; [48275047097](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48275047097) in progress. Latest successful deployment remains C13-01 until retry success confirmed.

C13-02 corrected deployment [48275047097](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48275047097) succeeded; build 148202499689 confirms exact 2279ba9/d2b41bd, 53/53 code tests each, zero failures. Artifact 16268928495. Isolated QA commit [3550bd9](https://github.com/Ahmed77khaled/arena-2-preview/commit/3550bd909fb71b6de768c44aa40ec9a5acd59b88) repeats eight geometry/vote cases with new concise-copy assertion; [48275255027](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48275255027) in progress. C13-03 remains next, not implemented. Notion synced with first failure and correction; visual and projector acceptance pending.

C13-02 browser QA [48275255027](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48275255027) passed 8/8 (all ten checks each, no errors); result artifact 16268784262. User authorized C13-03: split Advantages left and Limitations right and improve surrounding geometry/leaf-chip clearance. Preserve copy, diagram enlargement, votes, animation/handoff. No final visual acceptance or main merge inferred.

C13-03 implemented in source (user reiterated save every step). ChatGPT parent 2279ba9 → f4251be31a5b49db76163b7627796731aa8fed33 (split panels) → 1c367b1d3942553846f49190b4e92f0bd600c4d0 (CSS) → d7c9e2383550d91520301249d03f6c5738743e9b (test). Arena parent d2b41bd → 053cece75e11700e8bf4878d947977809cd0e72a (split panels) → 62edf9019ee751c647f84c2984ae15a4ef04b232 (CSS) → 793fa867ed3a1a81147f0c1ec55f9495cf684db2 (conduit start) → 7921612dad51823453a86afbbbfb899aae019ca6 (test). Both use matched 13%-wide left/right cards at top 62%, 2% edge inset; SVG/vote overlays translated together (+80/+136 design units respectively), side teaching rail narrowed to 17%, no canopy size reduction. Arena chips lowered to 55%, reduced padding and conduit start 485→497; retained original highlight timings 7.35/7.5. ChatGPT disclaimer lowered to 77%. Copy, votes, animation timing and closing question retained. Source tests/build/browser results not yet confirmed; production main untouched.

C13-03 preview trigger parent 37409a2 → 9a0dd24d774e506719411e6cb17dac7c2eb5d9db, [deploy 48277012217](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277012217) in progress. Latest successful deployment still C13-02 until verified. Browser regression must now inspect side panels in addition to original concepts and tree/vote alignment.

C13-03 [deploy 48277012217](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277012217) succeeded; build 148209313905 exact SHAs d7c9e23/7921612 and 54/54 code tests per variant, no failures; Pages artifact 16269522866. QA-only commit [480e30d](https://github.com/Ahmed77khaled/arena-2-preview/commit/480e30dcb77f63b65299174003a26c4247fb54f3) repeats eight cases, checking preserved copy across all three panels, equal dimensions/alignment, overlaps, text fit, normalized leaf-chip gap >=8 design units and footer clearance. [Run 48277228521](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277228521) in progress. New screenshot review, browser result and projector acceptance pending; C13-04 not started.

2026-12-09 C13-03 browser QA [48277228521](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277228521) completed 4/8: all ChatGPT cases passed; all Arena cases failed only comparisonClearance (Limitations overlaps teaching rail). All other 14 checks passed each case; leaf-chip gap improved to 12.5 design units. Artifact 16269403148, desktop screenshot inspected confirming obscured role note. User authorized continuation; resolve C13-03 before C13-04. Arena parent 7921612 → bce88e6f9ab718a9dbc98eb502fe62083567765d: widen rail 17→19%, tighten its type/leading/padding only; retain all copy, card geometry, forest and animation. ChatGPT unchanged. Retry deploy/QA pending; no main changes.

Preview correction trigger 9a0dd24 → 1464b05ce970b99893ea38f4ddafd3df84211e66; [retry deploy 48277957813](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277957813) in progress; last verified live deployment is still C13-03 initial. Await new artifact before browser retry.

C13-03 rail correction deploy [48277957813](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48277957813) succeeded, exact d7c9e23/bce88e6 and 54/54 code tests per variant confirmed; artifact 16270528343. QA-only commit [1dd3697](https://github.com/Ahmed77khaled/arena-2-preview/commit/1dd3697c27f1935c9e4383122d5e5dee3906d5ac) points to new exact deployment, repeats all eight unmodified checks; [retry 48278155319](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48278155319) in progress. C13-04 motion review authorized but gated on this result, no motion source changes yet.

C13-03 final retry [48278155319](https://github.com/Ahmed77khaled/arena-2-preview/actions/runs/48278155319) passed 8/8, all 15 checks per case, no errors. Artifact 16271070918. Arena rail/card clearance 85.36px at 1440x810, 31.94px at 844x390; no comparison overlaps. Source heads d7c9e23/bce88e6, preview 1464b05, original main e3efc19 unchanged. User authorized C13-04 motion review, preserve independent designs, geometry and result semantics. Personal visual/projector acceptance remains pending.

## Outstanding / constraints

- Browser failures above; no false green claims. Inspect actual run logs/artifacts if accessible, then perform viewport tests and report exact result.
- Projector and real hardware check, accessibility/reduced motion, mobile landscape, and presenter rehearsal remain open.
- Compare/select versions belongs to the user, not the assistant.
- Notion is the human-facing checklist; this GitHub branch is the portable handoff. Keep them aligned where access is available.
