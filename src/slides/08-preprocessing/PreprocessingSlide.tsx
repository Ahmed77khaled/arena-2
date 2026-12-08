import { motionMs } from "../../shared/hooks/motionTiming";
import { useEffect, useRef, type CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const comma = (n: number) => Math.round(n).toLocaleString("en-US");

/* CSV chip slots, shared with DataFlow (1440×810 frame). */
const CHIP_CX = [200, 460, 720, 980, 1240];
const STEP_X = [210, 384, 558, 732, 906, 1080];
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;

const SOURCES = [
  { file: "MONDAY.CSV", n: 371_624 },
  { file: "TUESDAY.CSV", n: 322_078 },
  { file: "WEDNESDAY.CSV", n: 496_641 },
  { file: "THURSDAY.CSV", n: 362_076 },
  { file: "FRIDAY.CSV", n: 547_557 },
];

/* Exact preprocessing operations — no resampling, no invented statistics. */
const STEPS: { n: string; t: string; s: string; cut?: boolean; fd?: string }[] = [
  { n: "01", t: "COMBINE", s: "5 CSV → 1" },
  { n: "02", t: "FIX INFINITY", s: "∞ → NaN" },
  { n: "03", t: "FILL GAPS", s: "median · mode" },
  { n: "04", t: "REMOVE COPIES", s: "−15,253 rows", cut: true, fd: "3.4s" },
  { n: "05", t: "FIX CONFLICT", s: "−1 record", cut: true, fd: "4.05s" },
  { n: "06", t: "MERGE LABELS", s: "classes unified" },
];

/* Row count only moves when a removal step completes:
   2,099,976 →(−15,253) 2,084,723 →(−1) 2,084,722. */
function useRowsCounter(active: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = comma(2_084_722);
      return;
    }
    node.textContent = comma(2_099_976);
    let frame = 0;
    const timers: number[] = [];
    const tween = (from: number, to: number, dur: number) => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / motionMs(dur));
        node!.textContent = comma(from + (to - from) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    timers.push(window.setTimeout(() => tween(2_099_976, 2_084_723, 600), motionMs(3400)));
    timers.push(window.setTimeout(() => tween(2_084_723, 2_084_722, 400), motionMs(4050)));
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(frame);
    };
  }, [active]);
  return ref;
}

export function PreprocessingSlide({ active }: { active: boolean }) {
  const rows = useRowsCounter(active);
  return (
    <section className="pre-slide" aria-labelledby="pre-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> CLEANING PIPELINE
        </div>
        <h2 id="pre-heading">Data Preprocessing</h2>
        <p className="plain-lead">Clean the records so the model can learn from reliable data.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 08</span> &nbsp;/&nbsp; ROW-LEVEL CLEANING
      </div>

      <ol className="pre-srcs" aria-label="Source CSV files">
        {SOURCES.map((src, i) => (
          <li
            key={src.file}
            className="pre-src reveal"
            style={{ ...at(0.85 + i * 0.1), left: pctX(CHIP_CX[i] - 100) }}
          >
            <span className="pre-src-name">{src.file}</span>{" "}
            <span className="pre-src-n">{comma(src.n)} records</span>
          </li>
        ))}
      </ol>

      <div className="pre-hub reveal" style={at(1.4)}>
        <span className="pre-hub-label">COMBINED DATASET</span>
        <strong>
          2,099,976 <small>ROWS · 91 COLUMNS</small>
        </strong>
      </div>

      <ol className="pre-steps" aria-label="Preprocessing stages">
        {STEPS.map((step, i) => (
          <li
            key={step.n}
            className="pre-step reveal"
            data-cut={step.cut ? "" : undefined}
            style={{
              ...at(1.7 + i * 0.3),
              left: pctX(STEP_X[i]),
              "--sd": `${2.25 + i * 0.3}s`,
              "--fd": step.fd,
            } as CSSProperties}
          >
            <em>{step.n}</em>
            <strong>{step.t}</strong>
            <span>{step.s}</span>
            {i < STEPS.length - 1 && (
              <i className="pre-arrow" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>

      <div className="pre-rows reveal" style={at(1.65)}>
        <span className="pre-rows-label">
          ROWS REMAINING
          <span className="pre-tag reveal" style={at(4.6)}>
            CLEANED DATASET
          </span>
        </span>
        <strong className="pre-rows-value">
          <span ref={rows}>2,099,976</span>
        </strong>
      </div>

      <p className="pre-math reveal" style={at(4.9)}>
        2,099,976 <i>−</i> 15,253 <i>−</i> 1 <i>=</i> <b>2,084,722</b>
      </p>
    </section>
  );
}
