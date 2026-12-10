import type { CSSProperties } from "react";
import {projectResults, verifiedImportance, rankedImportance, plannedModels, percent, type ImportanceMethod} from "../../shared/data/projectResults";
const at=(s:number)=>({"--fi-at":s+"s"}) as CSSProperties;
const methods:Record<ImportanceMethod,string>={gain:"Gain",impurity:"Impurity decrease",split_count:"Split count"};
export function FeatureImportanceSlide({active}:{active:boolean}){
  const evidence=verifiedImportance(projectResults);
  const rows=evidence?rankedImportance(evidence):[];
  const model=evidence?plannedModels.find(m=>m.id===evidence.modelId)?.label:null;
  return <section className="fi-slide" aria-labelledby="fi-heading" data-playing={active} data-verified={!!evidence}>
    <div className="deck-title reveal" style={{"--at":"0.15s"} as CSSProperties}><div className="eyebrow"><em/> MODEL INTERPRETATION</div><h2 id="fi-heading">Feature Importance</h2><p className="deck-subtitle">Which Inputs Matter Most?</p></div>
    <div className="slide-figure reveal" style={{"--at":"0.3s"} as CSSProperties}><span>FIG. 17</span></div>
    <div className="fi-body">
      <div className="fi-chart">
        <div className="fi-context fi-stage" style={at(.6)}><strong>{model??"Model & method pending"}</strong><span className="fi-status">{evidence?"VERIFIED IMPORTANCE":"DRAFT · DATA PENDING"}</span></div>
        <div className="fi-chart-label fi-stage" style={at(.9)}>{evidence?`Top ${rows.length} features · ${methods[evidence.method]} · share of total importance`:"Top feature ranking · awaiting verified scores"}</div>
        <div className="fi-rows" role="list" aria-label={evidence?"Top feature importance shares":"Four empty ranking slots; no results yet"}>
          {(evidence?rows:[null,null,null,null]).map((row,i)=><div role="listitem" key={row?.feature??i} className="fi-row fi-stage" style={at(1.15+i*.55)} data-pending={!row}>
            <div className="fi-row-title"><span className="fi-rank">{String(i+1).padStart(2,"0")}</span><strong>{row?.feature??"Feature pending"}</strong><span className="fi-score">{row?percent(row.share):"Pending"}</span></div>
            <div className="fi-track" aria-hidden="true">{row&&<div className="fi-bar" style={{"--fi-share":(row.share*100)+"%"} as CSSProperties}/>}</div>
          </div>)}
        </div>
        <div className="fi-axis fi-stage" style={at(3.35)}>{evidence?<><span>0%</span><span>100% of total</span></>:<span>Ranking and bar lengths will appear after verification.</span>}</div>
      </div>
      <div className="fi-notes">
        <div className="fi-note fi-stage" style={at(1.7)}><span className="fi-kicker">WHAT IT SHOWS</span><h3>Global model importance</h3><p>Ranks the features by the selected model's importance method.</p></div>
        <div className="fi-note fi-stage" style={at(2.6)}><span className="fi-kicker">WHAT IT DOES NOT SHOW</span><h3>Not a causal explanation</h3><p>Importance alone cannot explain a single prediction or prove causality.</p></div>
        <div className="fi-take fi-stage" style={at(3.7)}>Use the ranking to interpret the model, not to claim why an attack happened.</div>
      </div>
    </div>
  </section>
}
