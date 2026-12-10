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
};
export const projectResults: ResultsManifest = {
  schemaVersion: 1,
  status: "pending",
  provenance: null,
  dataset: null,
  comparison: null,
  integratedModel: null,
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
