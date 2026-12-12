import type { CSSProperties } from "react";
import {projectResults, verifiedImportance, rankedImportance, plannedModels, percent, type ImportanceMethod} from "../../shared/data/projectResults";
import {historicalV4Importance} from "../../shared/data/savedV4Importance";
const at=(s:number)=>({"--fi-at":s+"s"}) as CSSProperties;
const methods:Record<ImportanceMethod,string>={gain:"Gain",impurity:"Impurity decrease",split_count:"Split count"};
const rowAt=(i:number)=>2+i*.45;
function ImportanceFlow({count}:{count:number}){
  return <svg className="fi-flow" viewBox="0 0 360 320" preserveAspectRatio="none" role="img" aria-label="Illustrative trained model to global model analysis and ranked feature slots; paths do not encode scores">
    <g className="fi-stage fi-source" style={at(.6)}>
      <path d="M15 137 L43 160 L15 183 M15 160 H43" className="fi-wire"/>
      <circle cx="15" cy="137" r="4"/><circle cx="15" cy="160" r="4"/><circle cx="15" cy="183" r="4"/><circle cx="43" cy="160" r="6"/>
      <path d="M43 160 H100" className="fi-wire fi-input"/>
      <circle cx="43" cy="160" r="4" className="fi-packet"/>
      <text x="48" y="116" textAnchor="middle" className="fi-flow-label"><tspan x="48">TRAINED</tspan><tspan x="48" dy="17">MODEL</tspan></text>
    </g>
    <g className="fi-stage" style={at(1)}>
      <rect x="100" y="126" width="139" height="68" rx="9" className="fi-node"/>
      <text x="169.5" y="153" textAnchor="middle" className="fi-node-label">MODEL</text>
      <text x="169.5" y="173" textAnchor="middle" className="fi-node-label">ANALYSIS</text>
      <circle cx="239" cy="160" r="4"/>
    </g>
    <g className="fi-stage" style={at(1.55)}>
      <path d="M243 160 H273" className="fi-wire fi-draw" pathLength="1"/>
      <circle cx="273" cy="160" r="5"/>
    </g>
    {Array.from({length:count},(_,i)=>{
      const y=(i+.5)*320/count;
      return <g key={i} className="fi-stage fi-branch" style={at(rowAt(i))}>
        <path d={`M273 160 C307 160 289 ${y} 326 ${y} H354`} className="fi-wire fi-draw" pathLength="1"/>
        <circle cx="354" cy={y} r="4"/>
      </g>
    })}
    <text x="169.5" y="218" textAnchor="middle" className="fi-stage fi-schematic" style={at(1.55)}>ILLUSTRATIVE FLOW</text>
  </svg>
}
export function FeatureImportanceSlide({active}:{active:boolean}){
  const rebuilt=verifiedImportance(projectResults);
  const historical=projectResults.status==="pending"?historicalV4Importance():null;
  const evidence=rebuilt??historical;
  const rows=evidence?rankedImportance(evidence):[];
  const model=evidence?plannedModels.find(m=>m.id===evidence.modelId)?.label:null;
  const slots=evidence?rows:[null,null,null,null];
  return <section className="fi-slide" aria-labelledby="fi-heading" data-playing={active} data-verified={!!rebuilt} data-historical={!!historical}>
    <div className="deck-title reveal" style={{"--at":"0.15s"} as CSSProperties}><div className="eyebrow"><em/> MODEL INTERPRETATION</div><h2 id="fi-heading">Feature Importance</h2><p className="deck-subtitle">Which Inputs Matter Most?</p></div>
    <div className="slide-figure reveal" style={{"--at":"0.3s"} as CSSProperties}><span>FIG. 17</span></div>
    <div className="fi-body">
      <div className="fi-context fi-stage" style={at(.6)}><strong>{historical?"XGBoost V4 · saved model":model??"Model & method pending"}</strong><span className="fi-status">{historical?"HISTORICAL V4":rebuilt?"VERIFIED IMPORTANCE":"DRAFT · DATA PENDING"}</span></div>
      <div className="fi-chart-label fi-stage" style={at(.9)}>{evidence?`Top ${rows.length} · ${evidence.method==="gain"?"Average split gain":methods[evidence.method]} · share across all ${evidence.scores.length} inputs`:"Global feature ranking · awaiting verified scores"}</div>
      <div className="fi-main">
        <ImportanceFlow count={slots.length}/>
        <div className="fi-chart">
          <div className="fi-rows" role="list" aria-label={evidence?"Top feature importance shares":"Four empty ranking slots; no results yet"} style={{"--fi-count":slots.length} as CSSProperties}>
            {slots.map((row,i)=><div role="listitem" key={row?.feature??i} className="fi-row fi-stage" style={at(rowAt(i))} data-pending={!row}>
              <div className="fi-row-title"><span className="fi-rank">{String(i+1).padStart(2,"0")}</span><strong>{row?.feature??"Feature pending"}</strong><span className="fi-score">{row?percent(row.share):"Pending"}</span></div>
              <div className="fi-track" aria-hidden="true">{row&&<div className="fi-bar" style={{"--fi-share":(row.share*100)+"%"} as CSSProperties}/>}</div>
            </div>)}
          </div>
        </div>
      </div>
      <div className="fi-axis fi-stage" style={at(3.65)}>{evidence?<><span>0%</span><span>100% of total</span></>:<span>Scores and bar lengths pending verification.</span>}</div>
      <div className="fi-take fi-stage" style={at(4.05)}><strong>Global model importance</strong><span>Not a causal explanation or an explanation of a single prediction.</span></div>
    </div>
  </section>
}
