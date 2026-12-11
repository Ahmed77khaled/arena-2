import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { outline, facPts, tris } from "../../shared/data/geometry";
import { conclusionEvidence as evidence } from "./evidence";
import { ClosingScene } from "./ClosingScene";

const at = (seconds: number) => ({ "--cv-at": `${seconds * MOTION_RATE}s` }) as CSSProperties;
const pct = (v: number) => (100 * v).toFixed(2) + "%";
const polar = (radius: number, angle: number) => [radius * Math.cos(angle * Math.PI / 180), radius * Math.sin(angle * Math.PI / 180)];
const point = (radius: number, angle: number) => polar(radius, angle).map(v=>v.toFixed(3)).join(" ");
const arc = (r:number, a:number, b:number) => `M${point(r,a)} A${r} ${r} 0 ${b-a>180?1:0} 1 ${point(r,b)}`;
const segment = (i:number) => {
  const a = -90 + i*360/evidence.classes + 1.45, b = -90 + (i+1)*360/evidence.classes - 1.45;
  return `M${point(151,a)} A151 151 0 0 1 ${point(151,b)} L${point(133,b)} A133 133 0 0 0 ${point(133,a)} Z`;
};
const angles = [-158,-137,-116,-94,-68,-35,-12,16,41,65,93,117,143,166];
const routes = angles.map((a,i)=>{
  const [x,y]=polar(1,a),[mx,my]=polar(1,a+(i%2?18:-18)),[bx,by]=polar(200,a-8),[ex,ey]=polar(104,a);
  return {d:`M${(x*780).toFixed(2)} ${(y*222).toFixed(2)} Q${(mx*380).toFixed(2)} ${(my*230).toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)} T${ex.toFixed(2)} ${ey.toFixed(2)}`,x,y};
});

function CoreShield(){
  return <g className="cv-shield" transform="scale(.65)">
    <path d={outline} fill="none" stroke="#158ddd" strokeWidth="12" opacity=".30"/>
    {[9,5].map((x,i)=><path key={x} d={outline} transform={`translate(${x} ${x*.28})`} fill="#093451" stroke={i?"#3896c4":"#0a507e"} strokeWidth="2"/>)}
    <path d={outline} fill="url(#cv-metal)" stroke="#a9faff" strokeWidth="1.4"/>
    <path d={outline} transform="scale(.954)" fill="#073456" stroke="#043154" strokeWidth="2"/>
    <path d={outline} transform="scale(.921)" fill="url(#cv-glass)" stroke="#68d5ff" strokeWidth="1.9"/>
    {tris.map((t,i)=><polygon key={i} points={t.map(j=>facPts[j].map(v=>v*.91).join(",")).join(" ")} fill={i%4===0?"#47baff":"#022746"} fillOpacity={i%4===0?.17:.23} stroke="#57c8ff" strokeOpacity=".4" strokeWidth=".8"/>)}
    {facPts.map(([x,y],i)=><circle key={i} cx={x*.91} cy={y*.91} r={i<12?1.3:2} fill="#7be9ff"/>)}
    <path transform="translate(0 -3)" d="M-69 -59H-33L60 60H23ZM34 -59H69L18 5L0 -18ZM-23 14L-5 37L-23 60H-60Z" fill="url(#cv-x)"/>
  </g>;
}

export function ConclusionSlide({active,closing=false}: {active:boolean;closing?:boolean}) {
  return <section className="cv-slide" data-playing={active} data-closing={closing} aria-labelledby={closing?"cv-ending-title":"cv-title"}>
    <div className="cv-vignette" aria-hidden="true"/>
    <div className="cv-core" role="img" aria-label={closing?"X-IDS opening shield":"Opening shield geometry surrounded by 27 equally sized cyan segments representing traffic classes and a separate open amber arc representing future real-world validation. This is an illustration, not a performance gauge."}>
      <svg className="cv-emblem" viewBox="-850 -225 1700 450" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="cv-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b3ffff"/><stop offset=".16" stopColor="#57dcff"/><stop offset=".32" stopColor="#0e73ad"/><stop offset=".53" stopColor="#58daff"/><stop offset=".8" stopColor="#166dbe"/><stop offset="1" stopColor="#6beaff"/></linearGradient>
          <linearGradient id="cv-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#14689a"/><stop offset=".5" stopColor="#083655"/><stop offset="1" stopColor="#061d38"/></linearGradient>
          <linearGradient id="cv-x" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#e3ffff"/><stop offset=".4" stopColor="#86f5ff"/><stop offset="1" stopColor="#1bb7ff"/></linearGradient>
          <radialGradient id="cv-halo"><stop stopColor="#34baff" stopOpacity=".20"/><stop offset="1" stopColor="#34baff" stopOpacity="0"/></radialGradient>
        </defs>
        <g className="cv-retire"><g className="cv-filaments">
          {routes.map(({d},i)=><path key={i} className="cv-trail" d={d} pathLength="1" style={at(.3+i*.055)}/>)}
          {routes.map(({d},i)=><path key={i} className="cv-pulse" d={d} pathLength="1" style={at(.4+i*.055)}/>)}
        </g>
        <circle className="cv-halo" r="181" fill="url(#cv-halo)"/></g>
        <g className="cv-shield-shell"><CoreShield/></g>
        <g className="cv-retire"><circle className="cv-ring-guide" r="142" fill="none"/>
        <g className="cv-class-ring" data-class-count={evidence.classes}>
          {Array.from({length:evidence.classes},(_,i)=><path key={i} data-class-segment={i} d={segment(i)} className="cv-segment" style={at(3.15+i*.047)}/>)}
        </g>
        <path className="cv-boundary" d={arc(174,-126,175)} pathLength="1"/>
        <circle className="cv-boundary-dot" cx={polar(174,175)[0]} cy={polar(174,175)[1]} r="3"/></g>
      </svg>
    </div>
    <div className="cv-academic" aria-hidden={closing} inert={closing}>
    <div className="cv-kicker cv-stage" style={at(0)}><i/> CONCLUSION / 24</div>
    <div className="cv-meta cv-stage" style={at(0)}>RESEARCH PROTOTYPE</div>
    <div className="cv-wing cv-classes cv-stage" style={at(4.5)}>
      <span className="cv-overline">CLASSIFICATION</span>
      <strong>{evidence.classes}</strong><h3>Traffic classes</h3><p>XGBoost V4 Group-Aware</p>
    </div>
    <div className="cv-wing cv-evidence cv-stage" style={at(5.15)}>
      <span className="cv-overline">HELD-OUT BENCHMARK</span>
      <div className="cv-stat"><strong>{pct(evidence.accuracy)}</strong><span>Accuracy</span></div>
      <div className="cv-stat cv-macro"><strong>{pct(evidence.macroF1)}</strong><span>Macro F1</span></div>
      <p>419,996 test flows</p>
    </div>
    <div className="cv-final cv-stage" style={at(6.1)}>
      <h2 id="cv-title">X-<b>IDS</b></h2>
      <p>From research to an IDS prototype.</p>
    </div>
    <div className="cv-close cv-stage" style={at(7.1)}><span className="cv-open-arc" aria-hidden="true"/> Real-world validation remains essential.</div>
    </div>
    <ClosingScene visible={closing}/>
  </section>;
}
