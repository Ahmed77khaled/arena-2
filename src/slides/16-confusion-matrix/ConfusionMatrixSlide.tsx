import type { CSSProperties } from "react";
import { projectResults, verifiedConfusion, classRecalls, largestErrors, plannedModels, percent } from "../../shared/data/projectResults";
import { savedV4Confusion } from "../../shared/data/savedEvaluation";
const at=(s:number)=>({"--cm-at":s+"s"}) as CSSProperties;
const id=(i:number)=>String(i+1);
// Cell timing only: the saved counts, colors and row-relative intensity remain unchanged.
const cellAt=(s:number)=>({"--cm-cell-at":s+"s"}) as CSSProperties;
export function ConfusionMatrixSlide({active}:{active:boolean}) {
  const rebuilt=verifiedConfusion(projectResults);
  const evidence=rebuilt??savedV4Confusion;
  const model=rebuilt?plannedModels.find(x=>x.id===rebuilt.modelId)?.label:"XGBoost V4";
  const recalls=evidence?classRecalls(evidence):[];
  const errors=evidence?largestErrors(evidence):[];
  const example=errors[0];
  const lowest=recalls.map((r,i)=>({...r,i})).filter(x=>x.recall!==null).sort((a,b)=>a.recall!-b.recall!||a.support-b.support).slice(0,2);
  const n=evidence?.labels.length??0;
  const total=evidence?.counts.reduce((sum,row)=>sum+row.reduce((a,b)=>a+b,0),0)??0;
  const correct=evidence?.counts.reduce((sum,row,i)=>sum+(row[i]??0),0)??0;
  const count=(v:number)=>v.toLocaleString("en-US");
  const cell=n?320/n:0;
  const tickStep=Math.max(1,Math.ceil(n/8));
  const ticks=(i:number)=>i===0||i===n-1||i%tickStep===0||i===example?.i||i===example?.j;
  return <section className="cm-slide" aria-labelledby="cm-heading" data-playing={active} data-verified={!!rebuilt} data-saved={!rebuilt}>
    <div className="deck-title reveal" style={{"--at":"0.15s"} as CSSProperties}><div className="eyebrow"><em/> MODEL EVALUATION</div><h2 id="cm-heading">Confusion Matrix</h2><p className="deck-subtitle">Where Predictions Go Wrong</p></div>
    <div className="slide-figure reveal" style={{"--at":"0.3s"} as CSSProperties}><span>FIG. 16</span></div>
    <div className="cm-body">
      <div className="cm-matrix">
        <div className="cm-top cm-stage" style={at(.6)}><strong>{model??"Evaluation model pending"}</strong><span className="cm-badge">{rebuilt?"VERIFIED REBUILT COUNTS":"SAVED V4 · 419,996 FLOWS"}</span></div>
        <div className="cm-plot cm-stage" style={at(.8)}>
          <span className="cm-axis-x cm-stage" style={at(1.05)}>PREDICTED CLASS →</span><span className="cm-axis-y cm-stage" style={at(1.05)}>ACTUAL CLASS →</span>
          {evidence?<svg className="cm-grid" viewBox="-22 -22 344 344" role="img" aria-label={`Confusion matrix for ${model}; rows actual, columns predicted, ${n} classes. Cell opacity is its fraction of the actual class. Numbered class key: ${evidence.labels.map((label,i)=>id(i)+": "+label).join("; ")}`}>
            <rect width="320" height="320" fill="#0d2436" stroke="#41677c"/>
            <g className="cm-stage cm-index" style={at(1.05)}>
              {evidence.labels.map((label,i)=>ticks(i)&&<g key={i}><title>{id(i)} · {label}</title><text x={(i+.5)*cell} y="-5" textAnchor="middle" className={i===example?.j?"cm-index-focus":undefined}>{id(i)}</text><text x="-5" y={(i+.5)*cell} textAnchor="end" dominantBaseline="central" className={i===example?.i?"cm-index-focus":undefined}>{id(i)}</text></g>)}
            </g>
            {evidence.counts.flatMap((row,i)=>row.map((count,j)=><rect key={"grid:"+i+":"+j} x={j*cell} y={i*cell} width={cell} height={cell} fill="none" stroke="#28475c" strokeWidth={Math.min(.55,cell*.09)}/>))}
            <g className="cm-stage cm-diagonal" style={at(1.65)}>
              {evidence.counts.map((row,i)=><rect key={i} className="cm-cell" style={cellAt(1.65+.48*i/Math.max(1,n-1))} x={i*cell} y={i*cell} width={cell} height={cell} fill="#57dbcf" fillOpacity={recalls[i].support?row[i]/recalls[i].support:0}><title>{evidence.labels[i]} → {evidence.labels[i]}: {row[i]}</title></rect>)}
            </g>
            <g className="cm-stage cm-offdiag" style={at(2.35)}>
              {evidence.counts.flatMap((row,i)=>row.map((count,j)=>i!==j&&count>0?<rect key={i+":"+j} className="cm-cell" style={cellAt(2.35+.25*(i*n+j)/Math.max(1,n*n-1))} x={j*cell} y={i*cell} width={cell} height={cell} fill="#f1ab79" fillOpacity={count/recalls[i].support}><title>{evidence.labels[i]} → {evidence.labels[j]}: {count}</title></rect>:null))}
            </g>
            {example&&<rect className="cm-stage cm-error-focus" style={at(2.65)} x={example.j*cell+.6} y={example.i*cell+.6} width={Math.max(0,cell-1.2)} height={Math.max(0,cell-1.2)} fill="none" stroke="#ffd3a6" strokeWidth="1.8"><title>{example.actual} → {example.predicted}: {example.count}</title></rect>}
          </svg>:<div className="cm-empty" role="img" aria-label="Matrix pending. Dashed diagonal is a reading guide, not data. No class counts or predictions are shown."><span className="cm-cross cm-stage" style={at(1.65)} aria-hidden="true"/><strong>Matrix pending</strong><small>Awaiting verified test predictions</small><small className="cm-guide-note cm-stage" style={at(1.65)}>Diagonal guide · no data</small></div>}
        </div>
        <div className="cm-legend"><span className="cm-stage" style={at(1.65)}><i/> Correct (diagonal)</span><span className="cm-stage" style={at(2.35)}><i/> Error (off-diagonal)</span></div>
        {evidence&&<p className="cm-scale cm-stage" style={at(2.35)}>Opacity: 0–100% of actual row · same class IDs on both axes</p>}
      </div>
      <aside className="cm-analysis">
        {evidence&&<div className="cm-verdict cm-stage" style={at(1.65)} aria-label="Exact prediction totals"><div><small>CORRECT PREDICTIONS</small><strong>{count(correct)}</strong></div><div className="cm-verdict-error cm-stage" style={at(2.35)}><small>WRONG CLASS</small><strong>{count(total-correct)}</strong></div></div>}
        <div className="cm-card cm-stage" style={at(1.65)}><h3>Read row → column</h3><p>Actual class → Predicted class</p><p className="cm-example cm-stage" style={at(2.65)}>{!evidence?"Error example pending":example?`Example: #${id(example.i)} → #${id(example.j)} · ${count(example.count)} flows`:"No wrong-class example in this test set."}</p></div>
        <div className="cm-card cm-stage" style={at(3.25)}><h3>Largest confusions <small>by count</small></h3>{!evidence?<p className="cm-pending">Pending verified counts</p>:errors.length?<div className="cm-rows">{errors.map(e=><div key={e.i+":"+e.j}><span><b>#{id(e.i)} → #{id(e.j)}</b><span className="cm-pair"><span>{e.actual}</span><em>→</em><span>{e.predicted}</span></span></span><strong>{count(e.count)}</strong></div>)}</div>:<p>No off-diagonal errors in this test set.</p>}</div>
        <div className="cm-card cm-stage" style={at(4)}><h3>Low recall &amp; class support</h3>{!evidence?<p className="cm-pending">Pending per-class results</p>:lowest.length?<div className="cm-rows">{lowest.map(e=><div key={e.label}><span><b>#{id(e.i)}</b> · {e.label} · n={e.support.toLocaleString("en-US")}</span><strong>{percent(e.recall!)}</strong></div>)}</div>:<p>No supported classes.</p>}</div>
        <div className="cm-take cm-stage" style={at(4.85)}>Look beyond overall accuracy. <strong>Check which classes are missed.</strong></div>
      </aside>
    </div>
  </section>;
}
