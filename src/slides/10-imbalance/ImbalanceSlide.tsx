import type { CSSProperties } from "react";
import { useCountUp } from "../../shared/hooks/useCountUp";
import { IM_PX_DEC, IM_ROW_TOP, IM_ROW_H, IM_ROWS, IM_X0, IM_X1 } from "../../shared/components/FeatureFlow";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;
const pctY = (y: number) => `${((y / 810) * 100).toFixed(4)}%`;
const comma = (n: number) => Math.round(n).toLocaleString("en-US");

/* Ten selected classes exactly as plotted in the original PowerPoint
   (logarithmic axis) — not the complete list of 27 classes. */
const CLASSES: { name: string; n: number; kind: "benign" | "attack" | "rare" }[] = [
  { name: "BENIGN", n: 314_095, kind: "benign" },
  { name: "Portscan", n: 31_812, kind: "attack" },
  { name: "DoS Hulk", n: 31_694, kind: "attack" },
  { name: "DDoS", n: 19_029, kind: "attack" },
  { name: "Infiltration - Portscan", n: 13_724, kind: "attack" },
  { name: "DoS GoldenEye", n: 1_513, kind: "attack" },
  { name: "Botnet - Attempted", n: 813, kind: "attack" },
  { name: "FTP-Patator", n: 794, kind: "attack" },
  { name: "Heartbleed", n: 2, kind: "rare" },
  { name: "SQLi - Attempted", n: 1, kind: "rare" },
];

/* Logarithmic bar length: domain 10^-1 → 10^6 (never zero, never linear). */
const barW = (n: number) => (Math.log10(n) - Math.log10(0.1)) * IM_PX_DEC;

const TICKS = ["0.1", "1", "10", "100", "1K", "10K", "100K", "1M"];

function Count({
  active,
  target,
  delay,
  duration,
  decimals = 0,
  format,
}: {
  active: boolean;
  target: number;
  delay: number;
  duration: number;
  decimals?: number;
  format?: (n: number) => string;
}) {
  const ref = useCountUp(active, target, decimals, delay, duration, format);
  return <span ref={ref}>{format ? format(target) : target.toFixed(decimals)}</span>;
}

export function ImbalanceSlide({ active }: { active: boolean }) {
  return (
    <section className="im-slide" aria-labelledby="im-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> CLASS DISTRIBUTION
        </div>
        <h2 id="im-heading">Target Classes and Imbalance</h2>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 10</span> &nbsp;/&nbsp; LOG-SCALE TEST COUNTS
      </div>

      <svg className="im-viz" viewBox="0 0 1440 810" aria-hidden="true">
        {/* Log gridlines + decade ticks (positive values only). */}
        {TICKS.map((t, k) => {
          const x = IM_X0 + k * IM_PX_DEC;
          return (
            <g key={t}>
              <line
                className="reveal im-grid"
                x1={x}
                y1={IM_ROW_TOP}
                x2={x}
                y2={IM_ROWS[9] + IM_ROW_H / 2}
                style={at(0.8 + k * 0.04)}
              />
              <text
                className="reveal im-tick"
                x={x}
                y={662}
                textAnchor="middle"
                style={at(0.95 + k * 0.04)}
              >
                {t}
              </text>
            </g>
          );
        })}
        <line
          className="reveal im-axis"
          x1={IM_X0}
          y1={646}
          x2={IM_X1}
          y2={646}
          style={at(0.9)}
        />

        {/* Highlight blooms sit behind their bars. */}
        {CLASSES.map((c, i) =>
          c.kind === "attack" ? null : (
            <rect
              key={`hl-${c.name}`}
              className={`im-hl im-hl-${c.kind}`}
              x={IM_X0 - 3}
              y={IM_ROWS[i] - 13}
              width={barW(c.n) + 6}
              height={26}
              rx={6}
              style={{ "--hd": `${c.kind === "benign" ? 2.4 : 3.3}s`, "--im-projector-y": `${IM_ROWS[i] - 15}px` } as CSSProperties}
            />
          ),
        )}

        {/* Bars grow sequentially along the log axis. */}
        {CLASSES.map((c, i) => (
          <rect
            key={c.name}
            className={`im-bar im-bar-${c.kind}`}
            x={IM_X0}
            y={IM_ROWS[i] - 10}
            width={barW(c.n)}
            height={20}
            rx={3}
            style={{ "--rd": `${1.2 + i * 0.2}s`, "--im-projector-y": `${IM_ROWS[i] - 13}px` } as CSSProperties}
          />
        ))}

        {/* Row labels — long names right-aligned in their own column. */}
        {CLASSES.map((c, i) => (
          <text
            key={`lb-${c.name}`}
            className={`reveal im-rowlb im-rowlb-${c.kind}`}
            x={760}
            y={IM_ROWS[i] + 4}
            textAnchor="end"
            style={at(1.2 + i * 0.2)}
          >
            {c.name}
          </text>
        ))}
      </svg>

      {/* Left statistics panel. */}
      <div className="im-stat reveal" style={{ ...at(0.6), top: pctY(236) }}>
        <span className="im-stat-label">BENIGN SHARE</span>
        <strong className="im-stat-value">
          <Count active={active} target={75.3} delay={700} duration={1200} decimals={1} />
          <i>%</i>
        </strong>
        <span className="im-stat-sub">of test flows are BENIGN</span>
      </div>

      <div className="im-stat reveal" style={{ ...at(1.0), top: pctY(368) }}>
        <span className="im-stat-label">RARE CLASSES</span>
        <strong className="im-stat-value sm">
          <Count active={active} target={10} delay={1100} duration={800} />
          <i> / 27</i>
        </strong>
        <span className="im-stat-sub">
          classes have fewer than 20 test samples
        </span>
      </div>

      <p className="im-take reveal" style={at(1.5)}>
        High accuracy can hide missed rare attacks.
      </p>

      <p className="im-note reveal" style={at(1.9)}>
        So we also check macro-averaged evaluation metrics: every class gets equal weight.
      </p>

      {/* Per-row counts, anchored just past each bar's log-scaled end. */}
      <span className="im-count-heading reveal" style={at(0.95)}>TEST FLOWS</span>
      {CLASSES.map((c, i) => (
        <span
          key={`ct-${c.name}`}
          className={`reveal im-count im-count-${c.kind}`}
          style={{
            ...at(1.2 + i * 0.2),
            left: `var(--im-count-left, ${pctX(IM_X0 + barW(c.n) + 10)})`,
            top: pctY(IM_ROWS[i] - 7),
          }}
        >
          <Count
            active={active}
            target={c.n}
            delay={1200 + i * 200}
            duration={800}
            format={comma}
          />
        </span>
      ))}

      <p className="im-cnote reveal" style={at(4.1)}>
        10 example classes shown, not the full set of 27. Each axis step is ×10.
      </p>
    </section>
  );
}
