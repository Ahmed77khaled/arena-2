import type { CSSProperties } from "react";
import { projectResults, plannedModels, metricKeys, verifiedComparison, verifiedIntegration, leaders, percent, type MetricKey } from "../../shared/data/projectResults";

import { savedComparison, savedEvaluationSource } from "../../shared/data/savedEvaluation";

const at = (seconds: number) => ({ "--mc-at": `${seconds}s` }) as CSSProperties;
const headings: Record<MetricKey, string> = {
  accuracy: "Accuracy",
  precisionMacro: "Macro Precision",
  recallMacro: "Macro Recall",
  f1Macro: "Macro F1",
};

export function ModelComparisonSlide({ active }: { active: boolean }) {
  const rebuilt = verifiedComparison(projectResults);
  const results = rebuilt ?? savedComparison;
  // The integration badge is a stronger claim than model selection: require
  // matching artifacts, contracts, class maps and a successful reload check.
  const integration = rebuilt ? verifiedIntegration(projectResults) : null;
  const dataset = rebuilt ? projectResults.dataset : null;

  return (
    <section
      className="mc-slide"
      aria-labelledby="mc-heading"
      data-playing={active}
      data-verified={!!rebuilt}
      data-saved={!rebuilt}
      data-integration-verified={!!integration}
    >
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> MODEL EVALUATION</div>
        <h2 id="mc-heading">Model Comparison</h2>
        <p className="deck-subtitle">Beyond Accuracy</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 15</span></div>

      <div className="mc-content">
        <div className="mc-context mc-stage" style={at(.55)}>
          <span>
            {dataset
              ? `Same held-out test set · ${dataset.testRows.toLocaleString("en-US")} flows · ${dataset.classCount} classes`
              : `${savedEvaluationSource.testRows.toLocaleString("en-US")} test flows · ${savedEvaluationSource.classCount} classes · DT/RF 88 inputs · V4 84`}
          </span>
          <span className="mc-status">{rebuilt ? "Verified rebuilt results" : "SAVED SENTINALAI EVALUATION"}</span>
        </div>

        <table className="mc-table" aria-label="Comparison of Decision Tree, Random Forest and XGBoost using accuracy and macro-averaged metrics">
          <colgroup>
            <col className="mc-model-col" />
            {metricKeys.map(k => <col key={k} />)}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="mc-stage" style={at(.95)}>Model</th>
              {metricKeys.map((k, j) => (
                <th
                  scope="col"
                  key={k}
                  data-metric={k}
                  className={`mc-stage ${k === "f1Macro" ? "mc-f1-col" : ""}`}
                  style={at(2.3 + j * .6)}
                >
                  {headings[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plannedModels.map(({ id, label }, i) => (
              <tr key={id} data-model={id}>
                <th scope="row" className="mc-stage" style={at(1.25 + i * .27)}>
                  <span className="mc-node" aria-hidden="true" />
                  {id === "xgb" && !rebuilt ? "XGBoost V4" : label}
                  {integration?.modelId === id && <small className="mc-integrated">Integrated model</small>}
                </th>
                {metricKeys.map((k, j) => {
                  const best = leaders(results, k).includes(id);
                  return (
                    <td
                      key={k}
                      data-metric={k}
                      data-model={id}
                      data-best={best}
                      data-pending={!results}
                      className={`mc-stage ${k === "f1Macro" ? "mc-f1-col" : ""}`}
                      style={at(2.46 + j * .6)}
                    >
                      <span>{results ? percent(results[id][k]) : "Pending"}</span>
                      {best && <small className="mc-best">Best</small>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mc-insight mc-stage" style={at(4.95)}>
          <span>Macro metrics give every class equal weight.</span>
          <strong>High accuracy alone can hide rare-class errors.</strong>
        </div>
      </div>
    </section>
  );
}
