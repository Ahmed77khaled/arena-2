import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { Mark } from "../../shared/visuals/Mark";

const at = (s: number) => ({ "--fs-at": `${s * MOTION_RATE}s` }) as CSSProperties;

export function ConclusionSlide({active}: {active: boolean}) {
  return <section className="fs-slide" data-playing={active} aria-labelledby="fs-title">
    <div className="fs-heading fs-stage" style={at(0)}>
      <span>RESEARCH / CONCLUSION</span>
      <h2 id="fs-title">Conclusion</h2>
    </div>
    <div className="fs-meta fs-stage" style={at(.2)}>ACADEMIC PROTOTYPE</div>
    <div className="fs-story" aria-label="Illustrative classification of uploaded network-flow data into predicted labels">
      <svg className="fs-routes" viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true">
        <path className="fs-route" pathLength="1" d="M186 85 H420" style={at(1.5)}/>
        <path className="fs-route fs-out" pathLength="1" d="M580 85 H795" style={at(3.5)}/>
        <path className="fs-arrow fs-stage" d="m407 77 13 8-13 8" style={at(2.3)}/>
        <path className="fs-arrow fs-stage" d="m782 77 13 8-13 8" style={at(4.2)}/>
        <circle className="fs-signal fs-in" cx="186" cy="85" r="5"/>
        <circle className="fs-signal fs-return" cx="580" cy="85" r="5"/>
      </svg>
      <div className="fs-node fs-stage" style={at(1)}>
        <svg viewBox="0 0 160 105" aria-hidden="true" className="fs-flow">
          <g fill="#102c40" stroke="#78ddec" strokeWidth="1.7">
            <rect x="18" y="12" width="124" height="22" rx="4"/><rect x="18" y="42" width="124" height="22" rx="4"/><rect x="18" y="72" width="124" height="22" rx="4"/>
          </g>
          <g stroke="#a1efff" strokeWidth="2" fill="none"><path d="M31 23h17m10 0h22m10 0h37M31 53h17m10 0h22m10 0h37M31 83h17m10 0h22m10 0h37"/></g>
        </svg>
        <h3>Flow data</h3><p>Uploaded CSV records</p>
      </div>
      <div className="fs-node fs-core fs-stage" style={at(2.5)}>
        <svg viewBox="0 0 160 105" aria-hidden="true">
          <circle cx="80" cy="52" r="49" className="fs-orbit"/>
          <path d="M80 10 116 25v24c0 22-14 39-36 49-22-10-36-27-36-49V25Z" className="fs-shield"/>
          <path d="M60 37 80 51 100 37M80 51 61 68m19-17 19 17" className="fs-graph"/>
          <g fill="#a1efff"><circle cx="60" cy="37" r="4"/><circle cx="100" cy="37" r="4"/><circle cx="80" cy="51" r="6"/><circle cx="61" cy="68" r="4"/><circle cx="99" cy="68" r="4"/></g>
        </svg>
        <h3>ML classification</h3><p>XGBoost V4 Group-Aware</p>
      </div>
      <div className="fs-node fs-stage" style={at(4.2)}>
        <div className="fs-label-visual" aria-hidden="true">
          <span><i/>BENIGN</span><span><i/>Attack class</span>
        </div>
        <h3>Predicted labels</h3><p>Possible outputs</p>
      </div>
    </div>
    <div className="fs-final fs-stage" style={at(5.5)}>
      <div className="fs-brand"><Mark/><span>X-<b>IDS</b></span></div>
      <h3>From network flows to attack predictions.</h3>
      <p>Real-world validation remains essential.</p>
    </div>
    <div className="fs-discussion fs-stage" style={at(6.5)}>Questions &amp; Discussion</div>
  </section>;
}
