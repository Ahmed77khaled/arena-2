/** D-80: saved SentinalAI evaluation, not a rebuilt run. No independent row-level split hash. */
import type { ModelId, ModelMetrics } from "./projectResults";
export const savedEvaluationSource = {
  repository: "amrelref3iy/SentinalAI", commit: "9d825580ac4653cfb84d9c61ed8dffd2db54b848",
  files: {
  "models/evaluation/model_comparison.csv": "9b62c11d432fad9ec3178817ff5bb8c02054d9af",
  "models/evaluation/xgboost_v4_group_aware_final_comparison.csv": "a871bbe6512bd8139e4de503f65e3294c355e4a7",
  "models/evaluation/xgboost_v4_group_aware_cm_xgboost_v4.csv": "b1043f08e4520482f3d3fc197180ae6b90604931",
  "models/evaluation/classification_reports.json": "4835ffd335148ee62e1cf2a1c0055ffa1d25efa3",
  "models/evaluation/xgboost_v4_group_aware_classification_reports.json": "b9d4602f100a9e3c294880aaab7c7c28fd7e2bbb"
},
  testRows: 419996, classCount: 27, correct: 419629,
  features: { dt: 88, rf: 88, xgb: 84 },
  splitIdentityIndependentlyVerified: false,
} as const;
export const savedComparison: Record<ModelId, ModelMetrics> = {
  "dt": {
    "accuracy": 0.7720573529271707,
    "precisionMacro": 0.5413928232712077,
    "recallMacro": 0.29146484530968814,
    "f1Macro": 0.20187826918038798
  },
  "rf": {
    "accuracy": 0.9989928475509291,
    "precisionMacro": 0.8253079581400413,
    "recallMacro": 0.8168021381554098,
    "f1Macro": 0.8149602284858333
  },
  "xgb": {
    "accuracy": 0.9991261821541157,
    "precisionMacro": 0.9098164897553739,
    "recallMacro": 0.8767658221777986,
    "f1Macro": 0.8869046615127296
  }
};
export const savedV4Confusion = {
  modelId: "xgb" as const,
  labels: ["BENIGN","Botnet","Botnet - Attempted","DDoS","DoS GoldenEye","DoS GoldenEye - Attempted","DoS Hulk","DoS Hulk - Attempted","DoS Slowhttptest","DoS Slowhttptest - Attempted","DoS Slowloris","DoS Slowloris - Attempted","FTP-Patator","FTP-Patator - Attempted","Heartbleed","Infiltration","Infiltration - Attempted","Infiltration - Portscan","Portscan","SSH-Patator","SSH-Patator - Attempted","Web Attack - Brute Force","Web Attack - Brute Force - Attempted","Web Attack - SQL Injection","Web Attack - SQL Injection - Attempted","Web Attack - XSS","Web Attack - XSS - Attempted"],
  counts: [
    [316501,0,0,0,1,0,0,0,0,7,0,1,0,0,0,0,0,2,2,0,0,0,0,0,0,0,0],
    [0,147,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,813,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,19029,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,1513,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,15,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,31693,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [2,0,0,0,0,0,0,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0],
    [1,0,0,0,0,0,0,0,347,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,0,0,0,0,0,0,0,0,672,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0],
    [1,0,0,0,0,0,0,0,0,0,770,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [2,0,0,0,0,0,0,0,0,0,0,367,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,794,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0],
    [7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,0,0,0,0,0,0,0,0,0,0],
    [12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14242,100,0,0,0,0,0,0,0,0],
    [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,142,31668,0,0,0,1,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,592,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,0,0,0,0,0],
    [3,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,225,0,0,0,29],
    [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0],
    [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,36,0,0,0,92]
  ],
};
