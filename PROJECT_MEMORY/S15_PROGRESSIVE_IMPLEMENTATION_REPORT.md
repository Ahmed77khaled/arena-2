# S15 approved progressive table — independent reconciliation

## 2026-12-12 — D-63 S15 approved implementation reconciled and verified

User explicitly approved A (progressive comparison table with Macro F1 emphasis) and requested continued work and documentation while S10 Codex runs. On re-reading remote memory, S10 D-61 had already published successfully; independently confirmed hosting main c4f8944f and all seven jobs of run 48880893504 successful. S10 live source 9ac5f5ed remains pinned in the publication report; original codex/stable-presentation-integration branch still f1990ae7, not the new live source. No additional Codex dispatch.

Existing S15 work discovered on isolated branches: progressive candidate 888fa064, older stable candidate f1b09955, combined S10/S15 candidate d974ced467f9a30a3566ba5b26deabc05660a569 (chatgpt/s15-s10-stable-integration). Rather than redo work, compared exact recursive Git trees (177 vs 179 blobs, both non-truncated) of the published S10 source 9ac5f5ed and combined candidate. Exactly five paths differ: S15 TSX/CSS, qa/test15.cjs, new qa/s15-progressive-browser.cjs, new .github/workflows/s15-progressive-table-qa.yml. All other blobs including S10, S04–06, shared projectResults.ts and S11 unchanged. Git compare reports diverged ancestry; this is a tree-equivalence check, NOT a claim of fast-forward ancestry. No shared ref edits.

S15 now calls verifiedIntegration(projectResults) before displaying Integrated model, with fixture checks for artifact/contract/class-map mismatch, reload failure, feature-count mismatch, different model, missing integration. Names appear before columns; metric header delays 2.30/2.90/3.50/4.10s, cells 2.46/3.06/3.66/4.26s, takeaway 4.95s. Macro F1 gets neutral column emphasis; per-metric Best markers only when verified values exist; visible ties preserved. Real manifest unchanged and pending: all 12 cells Pending, no Best or integration badge. Best marks appear with their metric cells rather than a separate post-table reveal; not tested visually with populated real data. This implementation satisfies the approved core progressive concept and badge correction; no further redesign proposed now.

Exact combined candidate CI [48882600481](https://github.com/Ahmed77khaled/arena-2/actions/runs/48882600481) completed success: Build, 120/120 required, 132/132 expanded, 4/4 desktop Chromium profiles (1440×810,1280×720, normal/reduced). Logs and independently downloaded artifact 16572594128, 907156 bytes, SHA256 824d6a2bdf54ac4d1d92531770701a61d065877183d8ef321d92734515557c71, CRC clean, nine entries; inspected all four screenshots. Minimum visible footer gap 87.84375 CSS px; measured slide content in-frame, no document overflow, no browser errors. Raw shared frame scroll dimensions exceed frame by 114×11 or 101×10 CSS px; runner intentionally scopes geometry to visible S15 elements, not a claim of zero raw frame overflow. No mobile, physical projector, full timeline replay or real populated-data browser QA in this focused run. Candidate remains isolated, not deployed. Main/Arena unchanged; S11 candidate separate and unverified. [S15 verification report](S15_PROGRESSIVE_IMPLEMENTATION_REPORT.md). Master v1.2. S16 read-only scientific review next; no new design authorization or publication inferred.

## Exact sources and evidence

- [Published S10 source](https://github.com/Ahmed77khaled/arena-2/tree/9ac5f5eddf1dad73c2492f3e1e6cd84947a0b48c)
- [Combined isolated candidate](https://github.com/Ahmed77khaled/arena-2/tree/d974ced467f9a30a3566ba5b26deabc05660a569)
- [CI](https://github.com/Ahmed77khaled/arena-2/actions/runs/48882600481)
- [Rendered artifact](https://github.com/Ahmed77khaled/arena-2/actions/runs/48882600481/artifacts/16572594128)

| Path | Published base blob | Candidate blob |
|---|---|---|
| qa/test15.cjs | d124415451b9334a0637862229b5602ccd904fee | 99c79e873a38a796fbf03aba8160d239de0b5477 |
| src/slides/15-model-comparison/ModelComparisonSlide.tsx | 0db340ee2c8ac348435dccd9d42acdb6bf353f7b | 4e8f9496aa17b2b4deaecc31fe974970d8035ae5 |
| src/slides/15-model-comparison/styles.css | 26fb7a3a39922047a2266a171fff1a5de81b1c1d | fd0c709b9909c2ee54ae240356245b51ebf1e5cf |
| .github/workflows/s15-progressive-table-qa.yml | absent | 25fdcd8ea1e4d3a69b4559acb2769b25f8813863 |
| qa/s15-progressive-browser.cjs | absent | f59c6379fe6380ae5b2f7e208571e64f005bd605 |

No new implementation in this reconciliation: prior remote implementation was verified rather than overwritten. Candidate may be reviewed for publication only after explicit authorization and release gates. No fabricated data.
