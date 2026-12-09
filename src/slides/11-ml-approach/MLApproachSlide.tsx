import type { CSSProperties } from "react";
import { useCountUp } from "../../shared/hooks/useCountUp";
import { ModelSymbol, ModelKind } from "../../shared/visuals/ModelSymbol";
const at=(s:number)=>({"--at":`${s}s`}) as CSSProperties;
const comma=(n:number)=>Math.round(n).toLocaleString("en-US");
const models: {kind:ModelKind; title:string; sub:string; color:string}[]=[
 {kind:"dt",title:"Decision Tree",sub:"Scaled inputs · balanced weights",color:"#8aebff"},
 {kind:"rf",title:"Random Forest",sub:"Unscaled · balanced subsamples",color:"#9cb4ff"},
 {kind:"xgb",title:"XGBoost",sub:"Unscaled · encoded labels",color:"#d2baff"},
];
const pos=(x:number,y:number,w:number,h:number)=>({left:`${x/14.4}%`,top:`${y/8.1}%`,width:`${w/14.4}%`,height:`${h/8.1}%`});
/* Ports match the card edges. Training and held-out testing do not intersect.
   The test branch terminates at evaluation, never at a model card. */
const WIRES=[
 {d:"M337 425H365V348H385",kind:"train",at:1.25,arrow:true},
 {d:"M365 425V590H385",kind:"test",at:1.45,arrow:true},
 {d:"M625 348H660V313M660 348V509",kind:"train",at:2.15,arrow:false},
 ...[313,411,509].map((y,i)=>({d:`M660 ${y}H709`,kind:"train",at:2.45+i*.25,arrow:true})),
 ...[313,411,509].map((y,i)=>({d:`M1000 ${y}H1055`,kind:"prediction",at:3.4+i*.25,arrow:false})),
 {d:"M1055 313V509M1055 425H1114",kind:"prediction",at:4.1,arrow:true},
 {d:"M625 590H1242V506",kind:"test",at:4.25,arrow:true},
];
export function MLApproachSlide({active}:{active:boolean}){
 const flows=useCountUp(active,2084722,0,700,1000,comma);
 const train=useCountUp(active,1667777,0,1650,900,comma);
 const test=useCountUp(active,416945,0,1850,900,comma);
 return <section className="ml-slide" aria-labelledby="ml-heading">
   <div className="deck-title reveal" style={at(.15)}>
     <div className="eyebrow"><em/> MODELING STRATEGY</div>
     <h2 id="ml-heading">Machine Learning Approach</h2>
     <p className="deck-subtitle">Learn on 80% of the data. Test on the other 20%.</p>
   </div>
   <div className="slide-figure reveal" style={at(.3)}><span>FIG. 11</span>&nbsp;/&nbsp; SUPERVISED LEARNING PIPELINE</div>
   <div className="ml-stage-heading reveal" style={{...at(.45),left:"5%"}}>01 · PREPARE &amp; SPLIT</div>
   <div className="ml-stage-heading reveal" style={{...at(2.15),left:"49.65%"}}>02 · TRAIN MODELS</div>
   <div className="ml-stage-heading reveal" style={{...at(3.9),left:"77.78%"}}>03 · EVALUATE</div>
   <svg className="ml-flow ml-b-flow" viewBox="0 0 1440 810" aria-hidden="true">
     <defs>{(["train","test","prediction"] as const).map(k=><marker key={k} id={`ml-b-arrow-${k}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L6 3L0 6" fill="none" stroke={k==="test"?"#c5a7ff":k==="train"?"#8aebff":"#9cb4ff"} strokeWidth="1.6"/></marker>)}</defs>
     {WIRES.map((w,i)=><path key={i} className="ml-b-wire" data-kind={w.kind} d={w.d} pathLength={1} style={at(w.at)} markerEnd={w.arrow?`url(#ml-b-arrow-${w.kind})`:undefined}/>)}
   </svg>
   <div className="ml-b-box ml-b-dataset reveal" style={{...pos(72,340,265,170),...at(.55)}}>
     <h3>Cleaned dataset</h3><strong ref={flows}>2,084,722</strong><p>FLOWS</p>
     <div className="ml-b-features"><b>84</b> numeric inputs<br/><span>27 classes</span></div>
   </div>
   <div className="ml-b-box ml-b-split reveal" data-kind="train" style={{...pos(390,300,235,96),...at(1.55)}}>
     <h3>80% TRAIN</h3><strong ref={train}>1,667,777</strong><p>Learn patterns</p>
   </div>
   <div className="ml-b-split-info reveal" style={{...pos(390,420,235,105),...at(1.9)}}>
     <strong>Stratified split</strong><span>random_state = 42</span><span>stratify = y</span>
   </div>
   <div className="ml-b-box ml-b-split reveal" data-kind="test" style={{...pos(390,550,235,80),...at(1.75)}}>
     <h3>20% TEST</h3><strong ref={test}>416,945</strong><p>Held out from training</p>
   </div>
   {models.map((m,i)=><div key={m.kind} className="ml-b-box ml-b-model reveal" style={{...pos(715,272+i*98,285,82),...at(2.65+i*.25),"--model-color":m.color} as CSSProperties}>
     <span className="ml-b-symbol" style={{"--md":`${2.8+i*.25}s`} as CSSProperties}><ModelSymbol kind={m.kind}/></span>
     <span><strong>{m.title}</strong><small>{m.sub}</small></span>
   </div>)}
   <div className="ml-b-box ml-b-eval reveal" style={{...pos(1120,350,245,150),...at(4.5)}}>
     <h3>Evaluation</h3><strong>Compare models</strong><p>Predictions vs. true test labels</p>
   </div>
   <div className="ml-b-test-label reveal" style={{...at(4.3),left:"50.5%",top:"74.4%"}}>SAME HELD-OUT TEST SET</div>
   <div className="ml-summary-band">
     <div className="ml-summary-copy"><p className="ml-take reveal" style={at(4.9)}>Same Stratified Split. Shared Test Set.</p><p className="ml-baseline reveal" style={at(5.05)}>Start with one balanced Decision Tree, then compare it with Random Forest and XGBoost.</p></div>
     <div className="ml-question reveal" style={at(5.3)}>How does a machine make a decision?</div>
   </div>
 </section>;
}
