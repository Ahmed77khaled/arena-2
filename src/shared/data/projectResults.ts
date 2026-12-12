/** D-52: rebuilt ML evidence only. Historical notebook values must not populate this file. */
export const metricKeys = ["accuracy", "precisionMacro", "recallMacro", "f1Macro"] as const;
export type MetricKey = typeof metricKeys[number];
export const plannedModels = [
  { id: "dt", label: "Decision Tree" },
  { id: "rf", label: "Random Forest" },
  { id: "xgb", label: "XGBoost" },
] as const;
export type ModelId = typeof plannedModels[number]["id"];
export type ModelMetrics = Record<MetricKey, number>;
export type ConfusionEvidence = {
  modelId: ModelId;
  testSplitSha256: string;
  labels: string[];
  counts: number[][]; // rows = actual, columns = predicted
};
export const importanceMethods = ["gain", "impurity", "split_count"] as const;
export type ImportanceMethod = typeof importanceMethods[number];
export type FeatureImportanceEvidence = {
  modelId: ModelId;
  modelSha256: string;
  runId: string;
  method: ImportanceMethod;
  scores: { feature: string; score: number }[];
};
/** Evidence from an independently checked runtime compatibility report, not a load operation. */
export type IntegrationEvidence = {
  modelId: ModelId;
  runId: string;
  artifactSha256: string;
  runtimeArtifactSha256: string;
  trainingContractSha256: string;
  runtimeContractSha256: string;
  trainingClassMapSha256: string;
  runtimeClassMapSha256: string;
  validationReportSha256: string;
  featureCount: number;
  classCount: number;
  reloadTestPassed: boolean;
};
export type ResultsManifest = {
  schemaVersion: 1;
  status: "pending" | "verified";
  provenance: {
    repository: string; commit: string; runId: string;
    datasetSha256: string; testSplitSha256: string;
  } | null;
  dataset: {
    rawRows: number; cleanedRows: number; featureCount: number;
    classCount: number; trainRows: number; testRows: number;
  } | null;
  comparison: Record<ModelId, ModelMetrics> | null;
  integratedModel: ModelId | null;
  confusionMatrix?: ConfusionEvidence | null;
  featureImportance?: FeatureImportanceEvidence | null;
  integration?: IntegrationEvidence | null;
};
export const projectResults: ResultsManifest = {
  schemaVersion: 1,
  status: "pending",
  provenance: null,
  dataset: null,
  comparison: null,
  integratedModel: null,
  confusionMatrix: null,
  featureImportance: null,
  integration: null,
};
// Fail closed: partial, unverified, malformed, or incomparable results are never displayed.
export function verifiedComparison(m: ResultsManifest): Record<ModelId, ModelMetrics> | null {
  const p = m.provenance, d = m.dataset, c = m.comparison;
  if (m.schemaVersion !== 1 || m.status !== "verified" || !p || !d || !c) return null;
  if (!p.repository.trim() || !p.runId.trim() || !/^[a-f0-9]{40}$/i.test(p.commit) ||
      !/^[a-f0-9]{64}$/i.test(p.datasetSha256) || !/^[a-f0-9]{64}$/i.test(p.testSplitSha256)) return null;
  if (![d.rawRows,d.cleanedRows,d.featureCount,d.classCount,d.trainRows,d.testRows].every(v=>Number.isSafeInteger(v) && v>0) ||
      d.cleanedRows > d.rawRows || d.trainRows + d.testRows !== d.cleanedRows) return null;
  for (const {id} of plannedModels) {
    if (!c[id] || !metricKeys.every(k=>Number.isFinite(c[id][k]) && c[id][k]>=0 && c[id][k]<=1)) return null;
  }
  return c;
}
export const percent = (v: number) => (v * 100).toFixed(2) + "%";
// Mark all leaders at the displayed precision, avoiding contradictory visible ties.
export function leaders(c: Record<ModelId, ModelMetrics> | null, k: MetricKey): ModelId[] {
  if (!c) return [];
  const values = plannedModels.map(({id})=>Number.parseFloat(percent(c[id][k])));
  const max = Math.max(...values);
  return plannedModels.filter((_,i)=>values[i]===max).map(m=>m.id);
}

/** Missing/mismatched evidence stays pending; counts are never inferred. */
export function verifiedConfusion(m: ResultsManifest): ConfusionEvidence | null {
  const c = verifiedComparison(m), e = m.confusionMatrix, d = m.dataset;
  if (!c || !e || !d || !m.provenance || e.testSplitSha256 !== m.provenance.testSplitSha256 ||
      !plannedModels.some(x=>x.id===e.modelId) || !Array.isArray(e.labels) || !Array.isArray(e.counts)) return null;
  const n = e.labels.length;
  if (n !== d.classCount || n < 2 || n > 100 || e.counts.length !== n ||
      Array.from(e.labels).some(s=>typeof s!=="string" || !s.trim()) || new Set(e.labels.map(s=>s.trim())).size!==n) return null;
  let total=0, correct=0;
  for(let i=0;i<n;i++){
    const row=e.counts[i];
    if(!Array.isArray(row)||row.length!==n||Array.from(row).some(v=>!Number.isSafeInteger(v)||v<0))return null;
    total+=row.reduce((a,b)=>a+b,0);correct+=row[i];
  }
  if(!Number.isSafeInteger(total)||total!==d.testRows)return null;
  // All declared classes enter the macro averages; zero-denominator contributions are zero.
  // A zero-support class still has undefined displayed recall (see classRecalls).
  let precision=0,recall=0,f1=0;
  for(let i=0;i<n;i++){
    const tp=e.counts[i][i],support=e.counts[i].reduce((a,b)=>a+b,0);
    const predicted=e.counts.reduce((a,row)=>a+row[i],0);
    precision+=predicted?tp/predicted:0;
    recall+=support?tp/support:0;
    f1+=support+predicted?2*tp/(support+predicted):0;
  }
  const derived:ModelMetrics={accuracy:correct/total,precisionMacro:precision/n,recallMacro:recall/n,f1Macro:f1/n};
  if(!metricKeys.every(k=>Math.abs(derived[k]-c[e.modelId][k])<=0.00000051))return null;
  return e;
}
export function classRecalls(e: Pick<ConfusionEvidence, "labels" | "counts">) {
  return e.labels.map((label,i)=>{
    const support=e.counts[i].reduce((a,b)=>a+b,0);
    return {label,support,recall:support>0?e.counts[i][i]/support:null};
  });
}
export function largestErrors(e: Pick<ConfusionEvidence, "labels" | "counts">) {
  return e.counts.flatMap((row,i)=>row.map((count,j)=>({actual:e.labels[i],predicted:e.labels[j],count,i,j})))
    .filter(x=>x.i!==x.j&&x.count>0).sort((a,b)=>b.count-a.count||a.i-b.i||a.j-b.j).slice(0,3);
}

/** Nonnegative global importance only; do not mix or infer scores from other methods. */
export function verifiedImportance(m: ResultsManifest): FeatureImportanceEvidence | null {
  const c=verifiedComparison(m), e=m.featureImportance, p=m.provenance, d=m.dataset;
  if(!c || !e || !p || !d || e.runId!==p.runId ||
     !plannedModels.some(x=>x.id===e.modelId) || !/^[a-f0-9]{64}$/i.test(e.modelSha256) ||
     !importanceMethods.includes(e.method) || !Array.isArray(e.scores) || e.scores.length!==d.featureCount) return null;
  if(e.scores.some(s=>!s || typeof s.feature!=="string" || !s.feature.trim() || !Number.isFinite(s.score) || s.score<0))return null;
  if(new Set(e.scores.map(s=>s.feature.trim())).size!==e.scores.length)return null;
  const sum=e.scores.reduce((a,s)=>a+s.score,0);
  return Number.isFinite(sum)&&sum>0?e:null;
}
export function rankedImportance(e: FeatureImportanceEvidence) {
  const sum=e.scores.reduce((a,s)=>a+s.score,0);
  return e.scores.map((s,index)=>({...s,index,share:s.score/sum}))
    .sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,4);
}

/** Display reported, reconciled compatibility only; no claim that this frontend executed a model. */
export function verifiedIntegration(m: ResultsManifest): IntegrationEvidence | null {
  const c=verifiedComparison(m), e=m.integration, p=m.provenance, d=m.dataset;
  if(!c || !e || !p || !d || e.modelId!==m.integratedModel ||
    !plannedModels.some(x=>x.id===e.modelId) || e.runId!==p.runId ||
    e.featureCount!==d.featureCount || e.classCount!==d.classCount ||
    e.reloadTestPassed!==true) return null;
  const hashes=[e.artifactSha256,e.runtimeArtifactSha256,e.trainingContractSha256,e.runtimeContractSha256,e.trainingClassMapSha256,e.runtimeClassMapSha256,e.validationReportSha256];
  if(!hashes.every(x=>typeof x==="string" && /^[a-f0-9]{64}$/i.test(x)))return null;
  if(e.artifactSha256.toLowerCase()!==e.runtimeArtifactSha256.toLowerCase() ||
     e.trainingContractSha256.toLowerCase()!==e.runtimeContractSha256.toLowerCase() ||
     e.trainingClassMapSha256.toLowerCase()!==e.runtimeClassMapSha256.toLowerCase())return null;
  return e;
}
