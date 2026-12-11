import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { Mark } from "../../shared/visuals/Mark";
import { conclusionEvidence } from "./evidence";

const at = (s: number) => ({ "--ef-at": `${s * MOTION_RATE}s` }) as CSSProperties;
const pct = (v: number) => (100*v).toFixed(2)+"%";

export function ConclusionSlide({active}: {active: boolean}) {
  return <section className="ef-slide" data-playing={active} aria-labelledby="ef-title">
    <div className="ef-kicker ef-stage" style={at(0)}><i/> CONCLUSION / 24</div>
    <div className="ef-meta ef-stage" style={at(.3)}>X-IDS · RESEARCH PROTOTYPE</div>
    <svg className="ef-trace" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
      <g className="ef-quiet" fill="none">
        <path d="M0 100H120L210 185H315L410 235H665M0 220H135L210 185M0 340H120L210 255L315 185M315 185L410 135H665"/>
        <circle cx="210" cy="185" r="5"/><circle cx="315" cy="185" r="5"/><circle cx="410" cy="235" r="4"/>
      </g>
      <path className="ef-line" pathLength="1" d="M0 220H135L210 185H315L410 235H675V405" />
    </svg>
    <div className="ef-story">
      <div className="ef-brand ef-stage" style={at(.6)}><Mark/><span>X-<b>IDS</b></span><small>NETWORK INTRUSION<br/>DETECTION SYSTEM</small></div>
      <h2 id="ef-title" className="ef-headline ef-stage" style={at(1.3)}>Detection is more<br/>than <em>accuracy.</em></h2>
      <p className="ef-context ef-stage" style={at(2.1)}>XGBoost V4 Group-Aware<br/><span>27 traffic classes · CSV-based IDS prototype</span></p>
    </div>
    <div className="ef-evidence" aria-label="Saved evaluation on the fixed held-out CIC-IDS2017 test set">
      <div className="ef-evidence-label ef-stage" style={at(2.5)}>HELD-OUT BENCHMARK <span>419,996 flows</span></div>
      <div className="ef-metric ef-stage" style={at(3)}><strong>{pct(conclusionEvidence.accuracy)}</strong><div>Accuracy<small>Overall correct classifications</small></div></div>
      <div className="ef-metric ef-macro ef-stage" style={at(3.9)}><strong>{pct(conclusionEvidence.macroF1)}</strong><div>Macro F1<small>Equal weight across classes</small></div></div>
      <div className="ef-boundary ef-stage" style={at(4.7)}><i/> Rare attacks remain challenging.<br/><span>Real-world validation remains essential.</span></div>
    </div>
    <div className="ef-close ef-stage" style={at(5.5)}><span>Questions &amp; Discussion</span><small>Strong benchmark evidence is not proof of real-world reliability.</small></div>
  </section>;
}
