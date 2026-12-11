# S24 alternate — Evidence Finale (B)
2026-12-11. User reviewed first conclusion, finds it unsatisfactory, explicitly requests a better separate second version today and study of the real project repository. Preserve A (Final Signal) at 550192e1b713cebda745670793c7e71f9ceaed42 and live /s24-review/; original hosting run 48785758804 prepare/deploy/verify all success. B is a candidate for comparison, not user-approved final design, no source merge.

## Research and diagnosis
Re-read S04 challenge (detect harmful traffic without flagging normal users), S05 objectives (analyze, prepare, train, detect, deliver), S24 A, pinned SentinalAI main 9d825580ac4653cfb84d9c61ed8dffd2db54b848 and saved V4 confusion matrix. A repeats architecture/pipeline and S05 takeaway; lacks actual research finding. Its footer spacing is tight. New conclusion should communicate what was achieved and what still needs validation, not explain data flow again.
- https://mitcommlab.mit.edu/meche/commkit/technical-presentation/ — conclusion should express actual main finding; methods secondary; support one message.
- https://www.nature.com/scitable/topicpage/oral-presentation-structure-13900387/ — review, conclusion, close; link evidence to the problem.
- https://biostat.pages.uzh.ch/sta472/gsp/09-presenting.html — one main message with few supporting points; keep actual conclusion on final screen.
- https://catalyst.harvard.edu/writing-communication-center/visualize-science/slides — assertion-evidence structure and visual emphasis rather than heavy prose.
- https://ecp.engineering.utoronto.ca/resources/online-handbook/oral-communication/planning-your-talk/ — brief recap of main points and memorable closure.
These inform design, not proof of creative superiority. No external animation/example copied.

## Scientific reconciliation
Read V4 matrix CSV models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv at pinned SHA. Recomputed diagonal sum 419629 / total 419996 = .9991261821541157; macro precision .9098164897553742, macro recall .8767658221777986, macro F1 .8869046615127296 using 27 class rows/columns, zero precision for no predicted positives. Exact match (within floating rounding) to saved V4 metadata/comparison. V4 is sole selected XGBoost model per user. No V1/V2/V3 content. Rare classes remain challenging (saved Infiltration 0/7 and SQL Injection Attempted 0/1 recall), group-aware internal validation only; outer held-out split stratified random. No external validation, production/live API verification or retraining. Metrics are verified arithmetic on saved artifacts, not independent reproduction. Older slides still need reconciliation. No changes to SentinalAI.

## Compared creative options
A current Final Signal: process recap and centered identity, safe but redundant. 
B Evidence Finale: editorial typography, asymmetrical hero and paired benchmark values, ending on actual finding. Selected for a second implementation because it addresses A's lack of outcome, uses newly verified scientific evidence and differs in visual grammar. 
C pure closing hero/thank-you: strong brand but weak academic conclusion; not implemented. 
B copy: "Detection is more than accuracy." X-IDS / XGBoost V4 Group-Aware / 27 traffic classes / CSV-based IDS prototype. Held-out benchmark 419,996 flows; accuracy 99.91%, macro F1 88.69%, explicit equal weighting across classes and rare-class caveat. A quiet continuous trace echoes opening network, no shield/pipeline/card grid. Auto reveal in ~6 seconds, final static Q&A. No artificial result countup, no live capture claim. User authorized alternate implementation; final visual choice remains theirs.
## Implementation
Isolated chatgpt/s24-evidence-finale, base 550192e1b713cebda745670793c7e71f9ceaed42, commit 744b87bd9dd1dfec1be290b3db5fd02b58c69688. Six changed files only (S24 component/styles/evidence, two S24 tests, branch-only QA workflow). Prior slides and shared code unchanged. QA run 48786783979 in progress at write. Browser checks tightened footer clearance >=24px desktop and >=12px phone landscape, all content within frame, stage opacity, route settle, re-entry and P toggle; must pass before separate review publication. Preserve A and all earlier live review paths. No root publication or final design approval.
