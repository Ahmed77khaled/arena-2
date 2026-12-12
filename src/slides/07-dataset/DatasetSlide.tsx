import type { CSSProperties } from "react";
import { useCountUp } from "../../shared/hooks/useCountUp";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const comma = (n: number) => Math.round(n).toLocaleString("en-US");

/* Chart geometry, shared with DataFlow (1440×810 frame). */
const BASE = 648;
const BAR_CX = [640, 800, 960, 1120, 1280];
const RECORDS = [371_624, 322_078, 496_641, 362_076, 547_557];
const MAX_H = 330;
const HEIGHTS = RECORDS.map((r) => (r / 547_557) * MAX_H);
const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

const pctY = (y: number) => `${((y / 810) * 100).toFixed(4)}%`;
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;

function Count({
  active,
  target,
  delay,
  duration,
  format,
}: {
  active: boolean;
  target: number;
  delay: number;
  duration: number;
  format?: (n: number) => string;
}) {
  const ref = useCountUp(active, target, 0, delay, duration, format);
  return <span ref={ref}>{format ? format(target) : String(target)}</span>;
}

export function DatasetSlide({ active }: { active: boolean }) {
  return (
    <section className="ds-slide" aria-labelledby="ds-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> DATA FOUNDATION
        </div>
        <h2 id="ds-heading">Dataset Overview</h2>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 07</span> &nbsp;/&nbsp; FIVE-DAY CAPTURE
      </div>

      <div className="ds-stats">
        <div className="ds-stat reveal" style={at(0.5)}>
          <span className="ds-stat-label">TOTAL NETWORK FLOWS</span>
          <strong className="ds-stat-value">
            <Count active={active} target={2_099_976} delay={700} duration={1600} format={comma} />
          </strong>
          <span className="ds-stat-sub">Traffic records from the CIC-IDS2017 flow dataset.</span>
        </div>
        <div className="ds-stat-row">
          <div className="ds-stat reveal" style={at(0.65)}>
            <span className="ds-stat-label">TOTAL COLUMNS</span>
            <strong className="ds-stat-value sm">
              <Count active={active} target={91} delay={950} duration={900} />
            </strong>
            <span className="ds-stat-sub">measurements and labels</span>
          </div>
          <div className="ds-stat reveal" style={at(0.8)}>
            <span className="ds-stat-label">DATASET FILES</span>
            <strong className="ds-stat-value sm">
              <Count active={active} target={5} delay={1150} duration={700} />
            </strong>
            <span className="ds-stat-sub">Five days of traffic (CSV)</span>
          </div>
        </div>
      </div>

      {DAYS.map((day, i) => (
        <span key={day}>
          <span
            className="ds-count reveal"
            style={{
              ...at(1.45 + i * 0.28),
              top: pctY(BASE - HEIGHTS[i] - 34),
              left: `calc(${pctX(BAR_CX[i])} - 4.1667%)`,
            }}
          >
            <Count
              active={active}
              target={RECORDS[i]}
              delay={1450 + i * 280}
              duration={900}
              format={comma}
            />
          </span>
          <span
            className="ds-day reveal"
            style={{
              ...at(0.7 + i * 0.28),
              top: pctY(658),
              left: `calc(${pctX(BAR_CX[i])} - 4.1667%)`,
            }}
          >
            {day}
          </span>
        </span>
      ))}
    </section>
  );
}
