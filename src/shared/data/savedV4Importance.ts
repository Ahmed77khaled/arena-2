/** D-65: historical saved V4 only; not rebuilt evaluation evidence. */
import type { FeatureImportanceEvidence } from "./projectResults";
export const savedV4Provenance = {
  "repository": "amrelref3iy/SentinalAI",
  "commit": "9d825580ac4653cfb84d9c61ed8dffd2db54b848",
  "modelBlob": "e7438f4130e2ba64a55d1011656f2feb7b265350",
  "modelSha256": "42a90ff2a9dae9896f99ca238bc944b1cfd906026e23c22aab953b7098c13a6f",
  "archiveSha256": "a286ce8153da6ba56569ff88671937bf7cd91fe1a92cd718270b9c12781e88d4",
  "jsonSha256": "28b3bcdf171debbfbd0a81de6894356f0a57299e3fb7012d6652cca3bcc3eb11",
  "method": "gain",
  "featureCount": 84,
  "approval": "D-65"
} as const;
// Raw average split gain, in pinned model input order; four unused features are zero.
export const savedV4Scores = [
  {
    "feature": "Src Port",
    "score": 25.747596740722656
  },
  {
    "feature": "Dst Port",
    "score": 225.8233642578125
  },
  {
    "feature": "Protocol",
    "score": 7.52644681930542
  },
  {
    "feature": "Flow Duration",
    "score": 569.139892578125
  },
  {
    "feature": "Total Fwd Packet",
    "score": 585.916015625
  },
  {
    "feature": "Total Bwd packets",
    "score": 258.6505432128906
  },
  {
    "feature": "Total Length of Fwd Packet",
    "score": 789.4625854492188
  },
  {
    "feature": "Total Length of Bwd Packet",
    "score": 555.217529296875
  },
  {
    "feature": "Fwd Packet Length Max",
    "score": 107.0011978149414
  },
  {
    "feature": "Fwd Packet Length Min",
    "score": 52.671634674072266
  },
  {
    "feature": "Fwd Packet Length Mean",
    "score": 20.084026336669922
  },
  {
    "feature": "Fwd Packet Length Std",
    "score": 87.59248352050781
  },
  {
    "feature": "Bwd Packet Length Max",
    "score": 2784.63720703125
  },
  {
    "feature": "Bwd Packet Length Min",
    "score": 7.579280376434326
  },
  {
    "feature": "Bwd Packet Length Mean",
    "score": 253.55718994140625
  },
  {
    "feature": "Bwd Packet Length Std",
    "score": 322.27734375
  },
  {
    "feature": "Flow Bytes/s",
    "score": 42.12514114379883
  },
  {
    "feature": "Flow Packets/s",
    "score": 131.2717742919922
  },
  {
    "feature": "Flow IAT Mean",
    "score": 722.4274291992188
  },
  {
    "feature": "Flow IAT Std",
    "score": 47.274818420410156
  },
  {
    "feature": "Flow IAT Max",
    "score": 661.3441162109375
  },
  {
    "feature": "Flow IAT Min",
    "score": 110.63904571533203
  },
  {
    "feature": "Fwd IAT Total",
    "score": 150.81112670898438
  },
  {
    "feature": "Fwd IAT Mean",
    "score": 21.320329666137695
  },
  {
    "feature": "Fwd IAT Std",
    "score": 32.00273895263672
  },
  {
    "feature": "Fwd IAT Max",
    "score": 9.997220039367676
  },
  {
    "feature": "Fwd IAT Min",
    "score": 68.16058349609375
  },
  {
    "feature": "Bwd IAT Total",
    "score": 42.94861602783203
  },
  {
    "feature": "Bwd IAT Mean",
    "score": 329.0310974121094
  },
  {
    "feature": "Bwd IAT Std",
    "score": 936.387939453125
  },
  {
    "feature": "Bwd IAT Max",
    "score": 394.64556884765625
  },
  {
    "feature": "Bwd IAT Min",
    "score": 114.76606750488281
  },
  {
    "feature": "Fwd PSH Flags",
    "score": 905.7924194335938
  },
  {
    "feature": "Bwd PSH Flags",
    "score": 1240.060302734375
  },
  {
    "feature": "Fwd URG Flags",
    "score": 20.8804988861084
  },
  {
    "feature": "Bwd URG Flags",
    "score": 0
  },
  {
    "feature": "Fwd RST Flags",
    "score": 220.0733184814453
  },
  {
    "feature": "Bwd RST Flags",
    "score": 363.063232421875
  },
  {
    "feature": "Fwd Header Length",
    "score": 134.82652282714844
  },
  {
    "feature": "Bwd Header Length",
    "score": 64.09638214111328
  },
  {
    "feature": "Fwd Packets/s",
    "score": 642.5311279296875
  },
  {
    "feature": "Bwd Packets/s",
    "score": 287.3195495605469
  },
  {
    "feature": "Packet Length Min",
    "score": 2669.32421875
  },
  {
    "feature": "Packet Length Max",
    "score": 397.28717041015625
  },
  {
    "feature": "Packet Length Mean",
    "score": 63.811546325683594
  },
  {
    "feature": "Packet Length Std",
    "score": 2022.8944091796875
  },
  {
    "feature": "Packet Length Variance",
    "score": 2907.64794921875
  },
  {
    "feature": "FIN Flag Count",
    "score": 278.91717529296875
  },
  {
    "feature": "SYN Flag Count",
    "score": 803.0152587890625
  },
  {
    "feature": "RST Flag Count",
    "score": 6122.5625
  },
  {
    "feature": "PSH Flag Count",
    "score": 634.9718017578125
  },
  {
    "feature": "ACK Flag Count",
    "score": 92.02552032470703
  },
  {
    "feature": "URG Flag Count",
    "score": 27.507118225097656
  },
  {
    "feature": "CWR Flag Count",
    "score": 0
  },
  {
    "feature": "ECE Flag Count",
    "score": 0
  },
  {
    "feature": "Down/Up Ratio",
    "score": 87.59292602539062
  },
  {
    "feature": "Average Packet Size",
    "score": 91.08429718017578
  },
  {
    "feature": "Fwd Segment Size Avg",
    "score": 128.6970977783203
  },
  {
    "feature": "Bwd Segment Size Avg",
    "score": 33.411407470703125
  },
  {
    "feature": "Fwd Bytes/Bulk Avg",
    "score": 7.475371837615967
  },
  {
    "feature": "Fwd Packet/Bulk Avg",
    "score": 23.37499237060547
  },
  {
    "feature": "Fwd Bulk Rate Avg",
    "score": 13.885529518127441
  },
  {
    "feature": "Bwd Bytes/Bulk Avg",
    "score": 10.813633918762207
  },
  {
    "feature": "Bwd Packet/Bulk Avg",
    "score": 0.9345119595527649
  },
  {
    "feature": "Bwd Bulk Rate Avg",
    "score": 979.2423706054688
  },
  {
    "feature": "Subflow Fwd Packets",
    "score": 5.502128601074219
  },
  {
    "feature": "Subflow Fwd Bytes",
    "score": 105.56990814208984
  },
  {
    "feature": "Subflow Bwd Packets",
    "score": 0
  },
  {
    "feature": "Subflow Bwd Bytes",
    "score": 39.28262710571289
  },
  {
    "feature": "FWD Init Win Bytes",
    "score": 83.23291015625
  },
  {
    "feature": "Bwd Init Win Bytes",
    "score": 208.61395263671875
  },
  {
    "feature": "Fwd Act Data Pkts",
    "score": 161.9362030029297
  },
  {
    "feature": "Fwd Seg Size Min",
    "score": 600.3792724609375
  },
  {
    "feature": "Active Mean",
    "score": 90.99858093261719
  },
  {
    "feature": "Active Std",
    "score": 10.634283065795898
  },
  {
    "feature": "Active Max",
    "score": 5.087098598480225
  },
  {
    "feature": "Active Min",
    "score": 128.37107849121094
  },
  {
    "feature": "Idle Mean",
    "score": 18.272733688354492
  },
  {
    "feature": "Idle Std",
    "score": 11.066089630126953
  },
  {
    "feature": "Idle Max",
    "score": 52.884979248046875
  },
  {
    "feature": "Idle Min",
    "score": 50.8297004699707
  },
  {
    "feature": "ICMP Code",
    "score": 16.444007873535156
  },
  {
    "feature": "ICMP Type",
    "score": 4.940927028656006
  },
  {
    "feature": "Total TCP Flow Time",
    "score": 87.3874282836914
  }
];
export const savedV4DisplayApproved: boolean = true;
export function historicalV4Importance(approved:boolean=savedV4DisplayApproved, scores=savedV4Scores): FeatureImportanceEvidence | null {
  if(!approved || scores.length!==savedV4Provenance.featureCount || scores.some((s,i)=>!s || s.feature!==savedV4Scores[i].feature || !Number.isFinite(s.score) || s.score<0 || s.score!==savedV4Scores[i].score)) return null;
  const sum=scores.reduce((a,s)=>a+s.score,0);
  if(Math.abs(sum-33424.59202128649)>1e-8 || scores.filter(s=>s.score===0).length!==4) return null;
  // Local evidence identifier, not a rebuilt training run ID.
  return {modelId:"xgb",modelSha256:savedV4Provenance.modelSha256,runId:"historical-saved-v4-"+savedV4Provenance.commit,method:"gain",scores};
}
