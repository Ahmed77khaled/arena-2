import type { CSSProperties } from "react";
import { projectResults, verifiedConfusion, classRecalls, largestErrors, plannedModels, percent } from "../../shared/data/projectResults";
const at=(s:number)=>({"--cm-at":s+"s"}) as CSSProperties;
export function ConfusionMatrixSlide({active}:{active:boolean}) {
  const evidence=verifiedConfusion(projectResults);
  const model=evidence?plannedModels.find(x=>x.id===evidence.modelId)?.label:null;
  const recalls=evidence?classRecalls(evidence):[];
  const errors=evidence?largestErrors(evidence):[];
  const lowest=recalls.filter(x=>x.recall!==null).sort((a,b)=>a.recall!-b.recall!||a.support-b.support).slice(0,2);
  const n=evidence?.labels.length??0;
  const cell=n?320/n:0;
  return <section className="cm-slide" aria-labelledby="cm-heading" data-playing={active} data-verified={!!evidence}>
    <div className="deck-title reveal" style={{"--at":"0.15s"} as CSSProperties}><div className="eyebrow"><em/> MODEL EVALUATION</div><h2 id="cm-heading">Confusion Matrix</h2><p className="deck-subtitle">Where Predictions Go Wrong</p></div>
    <div className="slide-figure reveal" style={{"--at":"0.3s"} as CSSProperties}><span>FIG. 16</span></div>
    <div className="cm-body">
      <div className="cm-matrix cm-stage" style={at(.7)}>
        <div className="cm-top"><strong>{model??"Evaluation model pending"}</strong><span className="cm-badge">{evidence?"VERIFIED COUNTS":"DRAFT · DATA PENDING"}</span></div>
        <div className="cm-plot">
          <span className="cm-axis-x">PREDICTED CLASS →</span><span className="cm-axis-y">ACTUAL CLASS →</span>
          {evidence?<svg className="cm-grid" viewBox="0 0 320 320" role="img" aria-label={`Confusion matrix for ${model}; rows actual, columns predicted, ${n} classes. Color shows fraction of each actual class.`}>
            {evidence.counts.flatMap((row,i)=>row.map((count,j)=>{
              const ratio=recalls[i].support?count/recalls[i].support:0;
              return <rect key={i+":"+j} x={j*cell} y={i*cell} width={cell} height={cell} fill={i===j?"#57dbcf":"#f1ab79"} fillOpacity={count? .18+.82*ratio:0} stroke="#28475c" strokeWidth={Math.min(.55,cell*.09)}><title>{evidence.labels[i]} → {evidence.labels[j]}: {count}</title></rect>;
            }))}
          </svg>:<div className="cm-empty" role="img" aria-label="Confusion matrix not available. No class counts or predictions are shown."><span className="cm-cross" aria-hidden="true"/><strong>Matrix pending</strong><small>Awaiting verified test predictions</small></div>}
        </div>
        <div className="cm-legend"><span><i/> Correct class (diagonal)</span><span><i/> Misclassified (off-diagonal)</span></div>
        {evidence&&<p className="cm-scale">Row-normalized intensity · exact counts in cell labels</p>}
      </div>
      <aside className="cm-analysis">
        <div className="cm-card cm-stage" style={at(1.45)}><h3>Correct vs. incorrect</h3><p>Diagonal cells = correct predictions.<br/>Off-diagonal cells = classification errors.</p></div>
        <div className="cm-card cm-stage" style={at(2.15)}><h3>Largest confusions</h3>{!evidence?<p className="cm-pending">Pending verified counts</p>:errors.length? <div className="cm-rows">{errors.map(e=><div key={e.i+":"+e.j}><span>{e.actual} → {e.predicted}</span><strong>{e.count.toLocaleString("en-US")}</strong></div>)}</div>:<p>No off-diagonal errors in this test set.</p>}</div>
        <div className="cm-card cm-stage" style={at(2.85)}><h3>Low recall & class support</h3>{!evidence?<p className="cm-pending">Pending per-class results</p>:lowest.length?<div className="cm-rows">{lowest.map(e=><div key={e.label}><span>{e.label} · n={e.support}</span><strong>{percent(e.recall!)}</strong></div>)}</div>:<p>No supported classes.</p>}</div>
        <div className="cm-take cm-stage" style={at(3.5)}>Look beyond overall accuracy.<br/><strong>Check which classes are missed.</strong></div>
      </aside>
    </div>
  </section>;
}
