import type { CSSProperties, ReactNode } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { Mark } from "../../shared/visuals/Mark";

const at = (realSeconds: number) => ({ "--lim-at": `${realSeconds * MOTION_RATE}s` }) as CSSProperties;

function NetworkDiagram() {
  return (
    <svg className="lim-diagram" viewBox="0 0 260 92" aria-hidden="true">
      <path className="lim-divider" d="M130 10v72" />
      <g className="lim-neutral">
        <path d="M57 46 21 24M57 46 93 24M57 46 21 68M57 46 93 68" />
        <circle cx="57" cy="46" r="7" />
        <circle cx="21" cy="24" r="4.5" /><circle cx="93" cy="24" r="4.5" />
        <circle cx="21" cy="68" r="4.5" /><circle cx="93" cy="68" r="4.5" />
      </g>
      <g className="lim-caution">
        <path d="M157 39 184 18h34l26 23-22 30h-38zM184 18l38 53M157 39l87 2" />
        <circle cx="157" cy="39" r="4.5" /><circle cx="184" cy="18" r="4.5" />
        <circle cx="218" cy="18" r="4.5" /><circle cx="244" cy="41" r="4.5" />
        <circle cx="222" cy="71" r="4.5" /><circle cx="184" cy="71" r="4.5" />
      </g>
    </svg>
  );
}

function RareExamplesDiagram() {
  return (
    <svg className="lim-diagram" viewBox="0 0 260 92" aria-hidden="true">
      <path className="lim-divider" d="M158 10v72" />
      <g className="lim-example-marks">
        <circle cx="37" cy="26" r="6" /><circle cx="66" cy="26" r="6" />
        <circle cx="95" cy="26" r="6" /><circle cx="124" cy="26" r="6" />
        <circle cx="37" cy="56" r="6" /><circle cx="66" cy="56" r="6" />
        <circle cx="95" cy="56" r="6" /><circle cx="124" cy="56" r="6" />
      </g>
      <g className="lim-caution">
        <rect x="181" y="20" width="62" height="47" rx="11" className="lim-rare-group" />
        <circle cx="200" cy="44" r="6" /><circle cx="224" cy="44" r="6" />
      </g>
    </svg>
  );
}

function FeatureRows() {
  return (
    <div className="lim-feature-rows">
      <div>
        <svg className="lim-complete" viewBox="0 0 104 28" aria-hidden="true">
          <rect x="2" y="3" width="29" height="22" rx="4" />
          <rect x="37.5" y="3" width="29" height="22" rx="4" />
          <rect x="73" y="3" width="29" height="22" rx="4" />
          <path d="M11 14h11m24 0h12m23 0h12" />
        </svg>
        <span>Complete</span>
      </div>
      <div>
        <svg className="lim-incomplete" viewBox="0 0 104 28" aria-hidden="true">
          <rect x="2" y="3" width="29" height="22" rx="4" />
          <rect className="lim-empty-feature" x="37.5" y="3" width="29" height="22" rx="4" />
          <rect x="73" y="3" width="29" height="22" rx="4" />
          <path d="M11 14h11m59 0h12" />
        </svg>
        <span>Incomplete</span>
      </div>
    </div>
  );
}

function Vignette({ name, second, title, caption, children }: {
  name: string;
  second: number;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className={`lim-vignette lim-${name} lim-stage`} data-beat={name} style={at(second)}>
      {children}
      <div className="lim-vignette-copy">
        <h3>{title}</h3>
        <p>{caption}</p>
      </div>
    </div>
  );
}

export function LimitationsSlide({ active }: { active: boolean }) {
  return (
    <section className="lim-slide" aria-labelledby="lim-title" data-playing={active}>
      <div className="deck-title lim-title">
        <div className="eyebrow"><em /> MODEL EVALUATION / CONCEPTUAL ILLUSTRATION</div>
        <h2 id="lim-title">Limitations</h2>
      </div>
      <div className="lim-meta">
        <span className="lim-figure">FIG. 22</span>
        <span className="lim-pending">Illustrative limitations · Rebuilt evidence pending</span>
      </div>

      <div className="lim-evidence-map">
        <div className="lim-shield lim-stage" data-beat="shield" style={at(0)}>
          <svg viewBox="0 0 148 140" aria-hidden="true">
            <path className="lim-shield-outline" d="M74 8 128 29v34c0 29-21 53-54 69-33-16-54-40-54-69V29Z" />
            <path className="lim-shield-inner" d="M74 22 115 38v25c0 20-14 40-41 54-27-14-41-34-41-54V38Z" />
          </svg>
          <div className="lim-shield-wordmark"><Mark /><span>X-IDS</span></div>
        </div>
        <div className="lim-boundary lim-stage" data-beat="boundary" style={at(1)}>
          <svg viewBox="0 0 360 228" aria-hidden="true">
            <rect x="9" y="9" width="342" height="210" rx="104" />
          </svg>
          <span>Evidence boundary</span>
        </div>
        <Vignette name="networks" second={2} title="Unseen Networks" caption="Performance may vary.">
          <NetworkDiagram />
        </Vignette>
        <Vignette name="rare" second={3} title="Rare Attacks" caption="Limited examples can reduce reliability.">
          <RareExamplesDiagram />
        </Vignette>
        <Vignette name="input" second={4} title="Input Quality" caption="Valid features are required.">
          <FeatureRows />
        </Vignette>
      </div>

      <div className="lim-takeaway lim-stage" data-beat="takeaway" style={at(5)}>
        <p>A prediction is not a guarantee.</p>
      </div>
    </section>
  );
}
