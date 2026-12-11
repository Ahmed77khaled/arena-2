# S08 — Data Preprocessing | scientific audit

## 2026-12-11 — D-59: user decision supersedes correction proposal
User explicitly keeps S08 unchanged after consulting the data teammate, who reported that duplicate and conflict removal had indeed been performed but omitted in the explanation. Adopt the displayed 2,084,722 rows and 85 columns (84 features + Label) for the slide's documented cleaning run. Historical notebook directly supports all counts and median/mode (cells 9,12,22,24,26–32 zero-based); SentinalAI Notebook 04 independently documents constant categorical imputation. The strategy of any additional team-reported run is unconfirmed. The current repository still reports the larger train/test split and does not establish that the 2,084,722-row table fed V4. Do not overwrite verified evidence or claim independent reproduction. The earlier visual correction proposal below is rejected, retained for audit history only. No slide, source, hosting or model changes; revise the scientific explanation to match the user-approved slide with evidence boundaries.

Date: 2026-12-11. User accepted Nasr S01–06 handoff and asked to continue the next slide while Codex handles publication. Scope: scientific audit and master explanation only; no source edit or deployment.

## Pinned evidence
- Presentation combined candidate f1990ae7d0e12f7fa405bc08b351804235122a6d, [S08 component](https://github.com/Ahmed77khaled/arena-2/blob/f1990ae7d0e12f7fa405bc08b351804235122a6d/src/slides/08-preprocessing/PreprocessingSlide.tsx), blob d29064c9fd71d8add22f6bf5ecec584e45930c53; timing blob 2c2d3e8db7abe2bc5b63688ed5be5e4ae6ed9a56. Source Main e3efc1913f73d83e19ec174ec329634b2df2e7b9 unchanged at preflight. Host 15b907677223103eb70212c17c9902e13beef4ca; [run 48860933943](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48860933943) observed completed success, prepare/publish/verify and exact live files + browser interaction step passed. This is CI evidence, not independent live-browser inspection in this task.
- Latest [SentinalAI main 9d825580](https://github.com/amrelref3iy/SentinalAI/tree/9d825580ac4653cfb84d9c61ed8dffd2db54b848); [Notebook 02](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/02_Data_Cleaning.ipynb) cells 8,10,12; [Notebook 04](https://github.com/amrelref3iy/SentinalAI/blob/9d825580ac4653cfb84d9c61ed8dffd2db54b848/notebooks/04_Feature_Engineering.ipynb) cells 4,6,8,10,12,14,16,18,20 (zero-based).
- Historical [original preprocessing notebook](https://github.com/amrelref3iy/Network-Intrusion-Detection/blob/b1f4bb0e7e785bdcd82f1327da3165dee4ed83b2/notebooks/notebooks/01_data_preprocessing.ipynb), cells 22,24,26–33 zero-based: old projected 85-column matrix 2,099,976 rows; 15,253 exact duplicates; one conflicting feature group; removed one Infiltration - Portscan record, retained Portscan (manual decision, not verified true label); 2,084,722 rows; 1,667,777/416,945 split. Old median/mode evidence already recorded in ML_SOURCE_EVIDENCE.md. Current S08 is consistent with that historical run, not latest SentinalAI.

## Claim-by-claim results
| Current slide | Latest evidence | Disposition |
|---|---|---|
| Five CSV / daily counts / 2,099,976 rows / 91 raw columns | Notebook 02 cells 10,12, exact | Keep |
| Fix infinity → NaN | Notebook 02 cell 8 numeric +/- infinity replaced with NaN | Keep concept; do not imply rows removed |
| Fill gaps: median · mode | Notebook 04 cell 16 train-only numeric median, categorical constant __MISSING__, ordinal encoder unknown=-1 | Change mode; clarify imputation occurs after split, not daily cleaning |
| Select & merge 5 CSV · 85 columns | Notebook 04 cell 4 combined 2,099,976 ×91; cell 8 separates Label and excludes id/Attempted Category → 88 features (84 numeric+4 context) | Change 85, merge before feature preparation |
| Remove copies −15,253 | Notebook 02 per-file full-row duplicate check removed 0; Notebook 04 combined output retained 2,099,976, no equivalent global projected dedup step demonstrated | Remove historical countdown; do not claim no cross-file duplicates |
| Fix conflict −1 | Historical notebook only; current notebook does not demonstrate conflict resolution | Remove as latest operation |
| Cleaned data 2,084,722 | Notebook 02 saved clean files 2,099,976 ×91; Notebook 04 combined and target-validated same; train 1,679,980 and test 419,996 | Replace with 2,099,976 |
| Animated decrement / equation | Historical arithmetic correct but wrong for current pipeline | Replace with accurate count story |

Remaining missing cells per file: Friday 0, Monday 6, Thursday 2, Tuesday 0, Wednesday 2 (10 cells, not necessarily 10 records). Notebook 04 cell 10: Flow Packets/s 5, Flow Bytes/s 5. Numeric median fit on train only and test transform; categorical constant marker, OrdinalEncoder unknown=-1; saved processed train/test have 0 NaN and 0 inf. No constant/all-missing features removed in saved run. V4 config feature order 84 numeric, 88 API inputs; refit 500,000. Backend model_service.py preprocess_v4 uses saved adapter's legacy numeric imputer and categorical transforms, then selects saved feature order; no binary artifact deserialization performed. No claim of full leakage elimination.

## Recommended corrected S08 (proposal, not implemented)
Retain existing six-card structure and five CSV chips, avoid reenacting historical removals. Order:
1. NORMALIZE COLUMNS — trim · unify spaces
2. CHECK DUPLICATES — 0 removed per file
3. FIX INFINITY — ±∞ → NaN
4. VALIDATE LABELS — retain labeled rows
5. MERGE 5 CSV — 2,099,976 × 91
6. CLEANED DATA — 2,099,976 rows · 10 missing cells
Footer: "2,099,976 → 2,099,976 rows · 0 duplicates removed per file"; explain missing value handling in next feature-preparation section (train-only median; categorical constant marker). If sixth card describes merge output, explicitly state 10 missing cells from per-file reports; do not say finished model-ready data. Preserve design language, review animation changes separately. User approval needed before source edits; no Codex task issued.

Limits: saved notebooks/code/metadata read, no raw CSV rerun, no retraining, no new visual QA for S08. S08 explanation should be scientific corrected reference with clear warning current slide still shows historical workflow. Do not hand it to presenter as visually matched until correction and QA.
