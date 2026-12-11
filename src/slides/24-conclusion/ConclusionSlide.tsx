import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { Mark } from "../../shared/visuals/Mark";

const at = (s: number) => ({ "--fv-at": `${s * MOTION_RATE}s` }) as CSSProperties;
const chapters = [
  { question: "What did we build?", answer: "An IDS prototype", detail: "CSV-based network-flow analysis", glyph: "M10 4h22l9 9v27H10z M32 4v10h9 M16 21h19 M16 28h19 M16 35h13", tone: "build" },
  { question: "What did we achieve?", answer: "27-class classification", detail: "XGBoost V4 Group-Aware", glyph: "M24 6v10 M24 16L10 28 M24 16l14 12 M10 28v10 M38 28v10 M24 16v22", tone: "achieve" },
  { question: "What comes next?", answer: "Real-world validation", detail: "Test on unseen networks", glyph: "M6 24h12l8-13 9 26 8-13h5 M24 4v4 M24 40v4", tone: "next" },
] as const;

export function ConclusionSlide({active}: {active: boolean}) {
  return <section className="fv-slide" data-playing={active} aria-labelledby="fv-title">
    <div className="fv-kicker fv-stage" style={at(0)}><i/> CONCLUSION / 24</div>
    <div className="fv-meta fv-stage" style={at(0)}>RESEARCH PROTOTYPE</div>
    <svg className="fv-network" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
      <g className="fv-network-quiet">
        <path d="M0 90L120 160 255 105 385 190M0 330L120 260 255 315 385 230M120 160V260M255 105V315M1200 90L1080 160 945 105 815 190M1200 330L1080 260 945 315 815 230M1080 160V260M945 105V315"/>
        {[ [120,160],[120,260],[255,105],[255,315],[1080,160],[1080,260],[945,105],[945,315] ].map(([x,y])=><circle key={x+":"+y} cx={x} cy={y} r="4"/>)}
      </g>
      <g className="fv-converge">
        <path pathLength="1" className="fv-route" d="M0 90L120 160 255 105 385 190 600 210"/>
        <path pathLength="1" className="fv-route" d="M0 330L120 260 255 315 385 230 600 210"/>
        <path pathLength="1" className="fv-route" d="M1200 90L1080 160 945 105 815 190 600 210"/>
        <path pathLength="1" className="fv-route" d="M1200 330L1080 260 945 315 815 230 600 210"/>
      </g>
    </svg>
    <div className="fv-hero fv-stage" style={at(5)}>
      <div className="fv-brand"><Mark/><h2 id="fv-title">X-<b>IDS</b></h2></div>
      <p className="fv-thesis">From research to an IDS prototype.</p>
      <p className="fv-qualifier">Benchmark results do not establish real-world reliability.</p>
    </div>
    <div className="fv-chapters" aria-label="Project contribution, achievement and next step">
      {chapters.map((c,i)=><article key={c.tone} className={"fv-chapter fv-stage fv-"+c.tone} style={at(.7+i*1.15)}>
        <div className="fv-glyph" aria-hidden="true"><svg viewBox="0 0 48 48"><path d={c.glyph}/></svg></div>
        <div className="fv-copy"><span className="fv-question">{c.question}</span><h3>{c.answer}</h3><p>{c.detail}</p></div>
      </article>)}
    </div>
    <div className="fv-close fv-stage" style={at(5.8)}><span/>Questions &amp; Discussion<span/></div>
  </section>;
}
