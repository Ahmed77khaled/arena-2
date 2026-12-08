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

/* Six excluded identifiers + the separate Label target. */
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

/* 91 column ticks: 84 numeric + 6 excluded + 1 target — they stream in
   from the left and separate into the three lanes. */
const LANE_CY = [246, 290, 334];
type Tick = { x: number; cy: number; fill: string; td: number; dx: number; dy: number };
const TICKS: Tick[] = [];
for (let i = 0; i < 84; i++) {
  const x = 100 + i * 3;
  TICKS.push({ x, cy: LANE_CY[0], fill: "#4bdcf5", td: 0.5 + i * 0.006, dx: -40 - x, dy: 290 - LANE_CY[0] });
}
for (let j = 0; j < 6; j++) {
  const x = 100 + j * 9;
  TICKS.push({ x, cy: LANE_CY[1], fill: "#5d7686", td: 0.5 + (84 + j) * 0.006, dx: -40 - x, dy: 290 - LANE_CY[1] });
}
TICKS.push({ x: 100, cy: LANE_CY[2], fill: "#b48cff", td: 0.5 + 90 * 0.006, dx: -140, dy: 0 });

/* Inputs converging from lane 1 into the donut. */
const FLY_PATH = "M360 248Q620 300 800 400";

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
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> MODEL INPUTS
        </div>
        <h2 id="fx-heading">Features (X) and Target (y)</h2>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 09</span> &nbsp;/&nbsp; FEATURE SPACE
      </div>

      <svg className="fx-viz" viewBox="0 0 1440 810" aria-hidden="true">
        {TICKS.map((t, i) => (
          <rect
            key={i}
            className="fx-tick"
            x={t.x}
            y={t.cy - 7}
            width={2}
            height={14}
            rx={1}
            fill={t.fill}
            style={
              {
                "--dx": `${t.dx}px`,
                "--dy": `${t.dy}px`,
                "--td": `${t.td}s`,
              } as CSSProperties
            }
          />
        ))}
        {[0, 1, 2].map((k) => (
          <circle
            key={k}
            className="fx-fly"
            r="4"
            fill="#8ef0ff"
            style={
              {
                offsetPath: `path("${FLY_PATH}")`,
                "--fd": `${1.8 + k * 0.25}s`,
              } as CSSProperties
            }
          />
        ))}
        {SEGS.map((s) => (
          <path
            key={s.name}
            className="fx-seg"
            d={s.d}
            pathLength={1}
            stroke={s.color}
            style={{ "--sd": `${1.5 + s.i * 0.16}s` } as CSSProperties}
          />
        ))}
      </svg>

      {/* Three-lane separation: 84 numeric / 6 excluded / 1 Label target. */}
      <span
        className="fx-lane fx-lane-x"
        style={{ ...at(0.95), left: pctX(362), top: pctY(LANE_CY[0] - 9) }}
      >
        <b>
          <Count active={active} target={84} delay={950} duration={700} />
        </b>{" "}
        NUMERIC INPUTS (X)
      </span>
      <span
        className="fx-lane fx-lane-mute"
        style={{ ...at(1.05), left: pctX(158), top: pctY(LANE_CY[1] - 9) }}
      >
        <b>
          <Count active={active} target={6} delay={1050} duration={700} />
        </b>{" "}
        EXCLUDED IDENTIFIERS
      </span>
      <span
        className="fx-lane fx-lane-y"
        style={{ ...at(1.15), left: pctX(114), top: pctY(LANE_CY[2] - 9) }}
      >
        <b>
          <Count active={active} target={1} delay={1150} duration={700} />
        </b>{" "}
        TARGET · Label
      </span>

      <div className="fx-ex-head reveal" style={at(1.35)}>
        EXCLUDED COLUMNS
      </div>
      <ul className="fx-ex" aria-label="Excluded identifier columns">
        {EXCLUDED.map((name, i) => (
          <li
            key={name}
            className="fx-chip reveal"
            style={{
              ...at(1.45 + i * 0.07),
              left: pctX(i % 2 === 0 ? 98 : 318),
              top: pctY(392 + Math.floor(i / 2) * 38),
            }}
          >
            {name}
          </li>
        ))}
      </ul>

      <p className="fx-note reveal" style={at(2.0)}>
        Learn traffic behaviour, not device identities.
      </p>

      <p className="fx-take reveal" style={at(2.35)}>
        Features = clues, such as packet size and traffic speed.
      </p>

      <p className="fx-constraint reveal" style={at(2.7)}>
        No model-based feature selection was applied. All 84 prepared numeric inputs are used. Removing identifiers helps prevent data leakage.
      </p>

      {/* Donut centre + the nine proportional group labels. */}
      <div
        className="fx-center"
        style={{ left: pctX(CX), top: pctY(CY) }}
      >
        <span className="reveal" style={at(1.6)}>
          <strong>
            <Count active={active} target={84} delay={1500} duration={900} />
          </strong>
          <span>FEATURES</span>
        </span>
      </div>

      <div className="fx-legend" aria-label="Feature groups">
      {SEGS.map((s) => (
        <span
          key={s.name}
          className="fx-gpos"
          data-side={s.side}
          style={
            s.side === "left"
              ? { right: pctX(1440 - (s.lx - 6)), top: pctY(s.ly - 7) }
              : s.side === "right"
                ? { left: pctX(s.lx + 6), top: pctY(s.ly - 7) }
                : { left: pctX(s.lx - 75), top: pctY(s.ly - 7) }
          }
        >
          <span className="reveal" style={at(1.5 + s.i * 0.16)}>
            <i className="fx-legend-swatch" aria-hidden="true" style={{ "--fx-swatch": s.color } as CSSProperties} />
            <span>{s.name}</span>{" "}
            <b>
              <Count
                active={active}
                target={s.n}
                delay={1500 + s.i * 160}
                duration={700}
              />
            </b>
          </span>
        </span>
      ))}
      </div>
    </section>
  );
}
