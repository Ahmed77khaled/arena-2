import type { CSSProperties } from "react";
import { useCountUp } from "../../shared/hooks/useCountUp";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;
const pctY = (y: number) => `${((y / 810) * 100).toFixed(4)}%`;

/* Exact groups from the original PowerPoint's embedded chart — sum = 84. */
const GROUPS: { name: string; n: number }[] = [
  { name: "Ports & protocol", n: 3 },
  { name: "IAT", n: 14 },
  { name: "TCP flags", n: 14 },
  { name: "Bulk", n: 6 },
  { name: "Rates /s", n: 4 },
  { name: "Active/idle", n: 8 },
  { name: "Volume", n: 8 },
  { name: "Packet length", n: 16 },
  { name: "Other", n: 11 },
];

/* Six excluded columns + the separate Label target. */
const EXCLUDED = ["id", "Flow ID", "Src IP", "Dst IP", "Timestamp", "Attempted Category"];

/* Donut geometry (1440×810 frame). */
const CX = 980;
const CY = 430;
const R = 165;
const LABEL_R = 212;
const GAP_DEG = 0.7;

const COLORS = [
  "#9df3ff", "#74e6fb", "#4bdcf5", "#3ec6ee", "#3fa9e8",
  "#558ef0", "#6f7ff2", "#8f7af3", "#b48cff",
];

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (deg: number, r: number) => ({
  x: CX + r * Math.sin(rad(deg)),
  y: CY - r * Math.cos(rad(deg)),
});

/* Nine arcs, proportionally sized, clockwise from top. */
let cum = 0;
const SEGS = GROUPS.map((g, i) => {
  const a1 = (cum / 84) * 360 + GAP_DEG;
  cum += g.n;
  const a2 = (cum / 84) * 360 - GAP_DEG;
  const p1 = pt(a1, R);
  const p2 = pt(a2, R);
  const mid = (a1 + a2) / 2;
  const anchor = pt(mid, LABEL_R);
  const sin = Math.sin(rad(mid));
  return {
    ...g,
    i,
    d: `M${p1.x.toFixed(2)} ${p1.y.toFixed(2)}A${R} ${R} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    side: sin > 0.15 ? "right" : sin < -0.15 ? "left" : "mid",
    lx: anchor.x,
    ly: anchor.y,
    color: COLORS[i],
  };
});

function Count({
  active,
  target,
  delay,
  duration,
}: {
  active: boolean;
  target: number;
  delay: number;
  duration: number;
}) {
  const ref = useCountUp(active, target, 0, delay, duration);
  return <span ref={ref}>{String(target)}</span>;
}

export function FeaturesSlide({ active }: { active: boolean }) {
  return (
    <section className="fx-slide" aria-labelledby="fx-heading">
      <div className="deck-title reveal" style={at(.15)}>
        <div className="eyebrow"><em /> MODEL INPUTS</div>
        <h2 id="fx-heading">Features (X) and Target (y)</h2>
      </div>
      <div className="slide-figure reveal" style={at(.3)}><span>FIG. 09</span> &nbsp;/&nbsp; FEATURE SPACE</div>
      <div className="fx-split-head reveal" style={at(.45)}>
        <strong>91</strong> COLUMNS AFTER CLEANING
        <span>84 + 6 + 1</span>
      </div>
      <div className="fx-panel-x fx-panel reveal" style={at(.7)}>
        <strong className="fx-panel-number"><Count active={active} target={84} delay={700} duration={700}/></strong>
        <div><h3>Numeric features (X)</h3><p>Traffic clues: packet size, speed and behaviour.</p></div>
        <span className="fx-x-to-chart" aria-hidden="true">→</span>
      </div>
      <div className="fx-panel-excluded fx-panel reveal" style={at(1.05)}>
        <div className="fx-panel-ex-heading"><strong><Count active={active} target={6} delay={1050} duration={700}/></strong><h3>Excluded columns</h3></div>
        <ul aria-label="Excluded columns">{EXCLUDED.map((name)=><li key={name}>{name}</li>)}</ul>
        <p>Learn behaviour, not device identities.</p>
      </div>
      <div className="fx-panel-target fx-panel reveal" style={at(1.5)}>
        <strong className="fx-panel-number"><Count active={active} target={1} delay={1500} duration={700}/></strong>
        <div><h3>Target (y) · Label</h3><p>One class per flow</p></div>
        {/* The shared 27-class node is parked at (610,575), outside the feature chart. */}
      </div>
      <div className="fx-group-heading reveal" style={at(.95)}>84 NUMERIC FEATURES · 9 GROUPS</div>
      <svg className="fx-viz" viewBox="0 0 1440 810" aria-hidden="true">
        {SEGS.map(s=><path key={s.name} className="fx-seg" d={s.d} pathLength={1} stroke={s.color} style={{"--sd":`${1.5+s.i*.16}s`} as CSSProperties}/>)}
      </svg>
      <div className="fx-center" style={{left:pctX(CX),top:pctY(CY)}}>
        <span className="reveal" style={at(1.6)}><strong><Count active={active} target={84} delay={1500} duration={900}/></strong><span>FEATURES</span></span>
      </div>
      <div className="fx-legend" aria-label="Feature groups">
        {SEGS.map(s=><span key={s.name} className="fx-gpos"><span className="reveal" style={at(1.5+s.i*.16)}>
          <i className="fx-legend-swatch" aria-hidden="true" style={{"--fx-swatch":s.color} as CSSProperties}/>
          <span>{s.name}</span><b><Count active={active} target={s.n} delay={1500+s.i*160} duration={700}/></b>
        </span></span>)}
      </div>
      <p className="fx-policy reveal" style={at(3.05)}>All 84 prepared numeric inputs are used — no model-based feature selection. Excluding identifiers and label-related metadata helps reduce leakage risk.</p>
    </section>
  );
}
