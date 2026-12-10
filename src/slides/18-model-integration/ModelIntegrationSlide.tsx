import type { CSSProperties } from "react";
import {projectResults, verifiedIntegration, plannedModels} from "../../shared/data/projectResults";
const at=(s:number)=>({"--mi-at":s+"s"}) as CSSProperties;
const checks=[{label:"Model artifact",hint:"Artifact identity"},{label:"Input contract",hint:"Feature order & preprocessing"},{label:"Class mapping",hint:"Output label mapping"}] as const;
function PackageIcon(){
  return <svg viewBox="0 0 240 150" className="mi-package-icon" aria-hidden="true">
    <path className="mi-outline" d="M74 26 120 10 166 26 210 51 210 105 120 140 30 105 30 51Z"/>
    <path className="mi-outline" d="m30 51 90 35 90-35M120 86v54M74 26l91 35v26"/>
    <path className="mi-accent" d="M51 65v29l46 18V83ZM143 95l45-17v15l-45 17Z"/>
    <circle className="mi-port" cx="65" cy="87" r="3"/><circle className="mi-port" cx="78" cy="92" r="3"/>
  </svg>;
}
export function ModelIntegrationSlide({active}:{active:boolean}){
  const evidence=verifiedIntegration(projectResults);
  const model=evidence?plannedModels.find(m=>m.id===evidence.modelId)?.label:null;
  return <section className="mi-slide" aria-labelledby="mi-heading" data-playing={active} data-verified={!!evidence}>
    <div className="deck-title reveal" style={{"--at":"0.15s"} as CSSProperties}><div className="eyebrow"><em/> SYSTEM IMPLEMENTATION</div><h2 id="mi-heading">Model Integration</h2><p className="deck-subtitle">From Training to Application Runtime</p></div>
    <div className="slide-figure reveal" style={{"--at":"0.3s"} as CSSProperties}><span>FIG. 18</span></div>
    <div className="mi-body">
      <div className="mi-context mi-stage" style={at(.45)}><span>SCHEMATIC · MODEL HANDOFF</span><span className="mi-status">{evidence?"VERIFIED COMPATIBILITY":"DRAFT · EVIDENCE PENDING"}</span></div>
      <div className="mi-main">
        <div className="mi-domain mi-training mi-stage" style={at(.6)}>
          <span className="mi-kicker">TRAINING ENVIRONMENT</span>
          <svg className="mi-domain-icon" viewBox="0 0 120 76" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18h24l20 20 22-20h24M15 58h24l20-20 22 20h24"/><circle cx="15" cy="18" r="7"/><circle cx="15" cy="58" r="7"/><circle cx="60" cy="38" r="10"/><circle cx="105" cy="18" r="7"/><circle cx="105" cy="58" r="7"/></g></svg>
          <h3>Trained Model</h3><p>{model??"Model selection pending"}</p>
        </div>
        <div className="mi-link mi-stage" style={at(1)} aria-hidden="true"><span className="mi-link-label">EXPORT</span><span className="mi-rail"/><span className="mi-packet"/></div>
        <div className="mi-package mi-stage" style={at(1.35)}>
          <span className="mi-kicker">MODEL PACKAGE</span><PackageIcon/><h3>Artifact + Metadata</h3><p>{evidence?"Compatibility report verified":"Format & metadata pending"}</p>
        </div>
        <div className="mi-link mi-runtime-link mi-stage" style={at(3.15)} aria-hidden="true"><span className="mi-link-label">LOAD</span><span className="mi-rail"/><span className="mi-packet"/></div>
        <div className="mi-domain mi-runtime mi-stage" style={at(3.2)}>
          <span className="mi-kicker">APPLICATION RUNTIME</span>
          <svg className="mi-domain-icon" viewBox="0 0 120 76" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="18" y="8" width="84" height="60" rx="7"/><path d="M18 29h84M18 48h84M31 19h35M31 39h35M31 58h35"/><circle cx="87" cy="19" r="2"/><circle cx="87" cy="39" r="2"/><circle cx="87" cy="58" r="2"/></g></svg>
          <h3>Model Runtime</h3><p>{evidence?"Reload check verified":"Loading verification pending"}</p>
        </div>
      </div>
      <div className="mi-checks" role="list" aria-label="Compatibility evidence checkpoints">
        {checks.map((check,i)=><div role="listitem" className="mi-check mi-stage" key={check.label} style={at(2+i*.36)}><span className="mi-check-node" aria-hidden="true"/><div><strong>{check.label}</strong><small>{check.hint}</small></div><span className="mi-check-status">{evidence?"Matched":"Pending"}</span></div>)}
      </div>
      <div className="mi-take mi-stage" style={at(4.1)}><strong>Training → Runtime</strong><span>Next: How the API serves predictions.</span></div>
    </div>
  </section>
}
