import type { CSSProperties } from "react";
import { projectResults, plannedModels, metricKeys, verifiedComparison, leaders, percent, type MetricKey } from "../../shared/data/projectResults";
const at = (seconds: number) => ({ "--mc-at": `${seconds}s` }) as CSSProperties;
const headings: Record<MetricKey, string> = { accuracy: "Accuracy", precisionMacro: "Macro Precision", recallMacro: "Macro Recall", f1Macro: "Macro F1" };
export function ModelComparisonSlide({active}: {active: boolean}) {
  const results = verifiedComparison(projectResults);
  const dataset = results ? projectResults.dataset : null;
  const integrated = results ? projectResults.integratedModel : null;
  return <section className="mc-slide" aria-labelledby="mc-heading" data-playing={active} data-verified={!!results}>
    <div className="deck-title reveal" style={{ "--at":"0.15s" } as CSSProperties}>
      <div className="eyebrow"><em /> MODEL EVALUATION</div>
      <h2 id="mc-heading">Model Comparison</h2>
      <p className="deck-subtitle">Beyond Accuracy</p>
    </div>
    <div className="slide-figure reveal" style={{ "--at":"0.3s" } as CSSProperties}><span>FIG. 15</span></div>
    <div className="mc-content">
      <div className="mc-context mc-stage" style={at(.6)}>
        <span>{dataset ? `Same held-out test set · ${dataset.testRows.toLocaleString("en-US")} flows · ${dataset.classCount} classes` : "Evaluation set pending verification"}</span>
        <span className="mc-status">{results ? "Verified results" : "DRAFT · RESULTS PENDING"}</span>
      </div>
      <table className="mc-table" aria-label="Comparison of planned classifiers using accuracy and macro metrics">
        <colgroup><col className="mc-model-col"/>{metricKeys.map(k=><col key={k}/>)}</colgroup>
        <thead><tr className="mc-stage" style={at(1)}><th scope="col">Model</th>{metricKeys.map(k=><th scope="col" key={k}>{headings[k]}</th>)}</tr></thead>
        <tbody>{plannedModels.map(({id,label},i)=><tr key={id} data-model={id}>
          <th scope="row" className="mc-stage" style={at(1.35+i*.35)}><span className="mc-node" aria-hidden="true"/>{label}{integrated===id&&<small>Integrated model</small>}</th>
          {metricKeys.map((k,j)=>{
            const best = leaders(results,k).includes(id);
            return <td key={k} className="mc-stage" style={at(2.45+j*.55)} data-best={best} data-pending={!results}>
              <span>{results ? percent(results[id][k]) : "Pending"}</span>{best&&<small>Best</small>}
            </td>;
          })}
        </tr>)}</tbody>
      </table>
      <div className="mc-insight mc-stage" style={at(4.65)}>
        <span>Macro metrics weight each class equally.</span>
        <strong>High accuracy alone can hide rare-class errors.</strong>
      </div>
    </div>
  </section>;
}
