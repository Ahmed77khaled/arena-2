import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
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

export function ConclusionSlide({active,closing=false}: {active:boolean;closing?:boolean}) {
  return <section className="cv-slide" data-playing={active} data-closing={closing} aria-labelledby={closing?"cv-ending-title":"cv-title"}>
    <div className="cv-vignette" aria-hidden="true"/>
    <div className="cv-core" role="img" aria-label={closing?"X-IDS opening shield":"Original opening shield surrounded by 27 equally sized cyan segments representing traffic classes and a separate open amber arc representing future real-world validation. This is an illustration, not a performance gauge."}>
      <svg className="cv-emblem" viewBox="-850 -225 1700 450" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="cv-halo"><stop stopColor="#34baff" stopOpacity=".20"/><stop offset="1" stopColor="#34baff" stopOpacity="0"/></radialGradient>
        </defs>
        <g className="cv-retire"><g className="cv-filaments">
          {routes.map(({d},i)=><path key={i} className="cv-trail" d={d} pathLength="1" style={at(.3+i*.055)}/>)}
          {routes.map(({d},i)=><path key={i} className="cv-pulse" d={d} pathLength="1" style={at(.4+i*.055)}/>)}
        </g>
        <circle className="cv-halo" r="181" fill="url(#cv-halo)"/></g>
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
