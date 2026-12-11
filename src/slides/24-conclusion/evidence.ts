// Saved offline evaluation; independently recalculated from the committed V4 confusion matrix.
// No retraining, external-network validation or live application execution is implied.
export const conclusionEvidence = {
  source: "amrelref3iy/SentinalAI",
  commit: "9d825580ac4653cfb84d9c61ed8dffd2db54b848",
  matrix: "models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv",
  rows: 419996,
  correct: 419629,
  classes: 27,
  accuracy: 0.9991261821541157,
  macroF1: 0.8869046615127296,
  macroRecall: 0.8767658221777986,
  protocol: "fixed stratified random held-out test; group-aware inner validation only",
} as const;
