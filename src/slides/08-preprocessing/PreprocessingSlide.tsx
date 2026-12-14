import { motionMs } from "../../shared/hooks/motionTiming";
import { PRE_TIMING, remainingRowsAt, type PreprocessingPhase } from "./preprocessingTiming";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const comma = (n: number) => Math.round(n).toLocaleString("en-US");

/* CSV chip slots, shared with DataFlow (1440×810 frame). */
const CHIP_CX = [200, 460, 720, 980, 1240];
const STEP_X = [210, 384, 558, 732, 906, 1080];
const afterCue = (ms: number) => (ms - PRE_TIMING.removeStart) / 1000;
const stepRevealAt = (i: number) => i === 3 ? 0 : i === 4 ? afterCue(PRE_TIMING.conflictReveal) : i === 5 ? afterCue(PRE_TIMING.mergeReveal) : 1.7 + i * 0.3;
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;

const SOURCES = [
  { file: "MONDAY.CSV", n: 371_624 },
  { file: "TUESDAY.CSV", n: 322_078 },
  { file: "WEDNESDAY.CSV", n: 496_641 },
  { file: "THURSDAY.CSV", n: 362_076 },
  { file: "FRIDAY.CSV", n: 547_557 },
];

/* Documented cleaning stages; final card shows the reported outcome, not an additional operation. */
const STEPS: { n: string; t: string; s: string; cut?: boolean; fd?: string }[] = [
  { n: "01", t: "FIX INFINITY", s: "∞ → NaN" },
  { n: "02", t: "FILL GAPS", s: "median · mode" },
  { n: "03", t: "SELECT & MERGE", s: "5 CSV · 85 columns" },
  { n: "04", t: "REMOVE COPIES", s: "−15,253 rows", cut: true, fd: "0s" },
  { n: "05", t: "FIX CONFLICT", s: "−1 record", cut: true, fd: `${afterCue(PRE_TIMING.conflictStart)}s` },
  { n: "06", t: "CLEANED DATA", s: "2,084,722 rows" },
];

/* Row count only moves when a removal step completes:
   2,099,976 →(−15,253) 2,084,723 →(−1) 2,084,722. */
function useRowsCounter(active: boolean, phase: PreprocessingPhase) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || !active) return;
    if (phase === "complete" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = comma(2_084_722);
      return;
    }
    node.textContent = comma(2_099_976);
    if (phase !== "running") return;
    let frame = 0;
    const start = performance.now();
    // A single clock avoids overlapping tweens or skipping the intermediate count.
    const tick = (now: number) => {
      const logicalMs = PRE_TIMING.removeStart + Math.max(0, now - start) / motionMs(1);
      node.textContent = comma(remainingRowsAt(logicalMs));
      if (logicalMs < PRE_TIMING.conflictEnd) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, phase]);
  return ref;
}

export function PreprocessingSlide({ active, phase }: { active: boolean; phase: PreprocessingPhase }) {
  const rows = useRowsCounter(active, phase);
  return (
    <section className="pre-slide" data-pre-phase={phase} aria-labelledby="pre-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> CLEANING PIPELINE
        </div>
        <h2 id="pre-heading">Data Preprocessing</h2>
        <p className="plain-lead">Original cleaning run: clean each CSV, then combine records.</p>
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
        <span className="pre-hub-label">SOURCE DATA TOTAL</span>
        <strong>
          2,099,976 <small>ROWS · 91 SOURCE COLUMNS</small>
        </strong>
      </div>

      <div className="pre-connector-track" aria-hidden="true">
        {STEPS.slice(1).map((step, i) => (
          <div key={step.n} className="pre-connector-slot">
            <span className="pre-connector" data-pre-late={i >= 2 ? "" : undefined} style={{ "--connect-at": `${stepRevealAt(i+1)}s` } as CSSProperties}/>
          </div>
        ))}
      </div>
      <ol className="pre-steps" aria-label="Preprocessing stages">
        {STEPS.map((step, i) => (
          <li
            key={step.n}
            className="pre-step reveal"
            data-cut={step.cut ? "" : undefined}
            data-pre-late={i >= 3 ? "" : undefined}
            style={{
              ...at(stepRevealAt(i)),
              left: pctX(STEP_X[i]),
              "--sd": `${i === 4 ? afterCue(PRE_TIMING.conflictStart) : i === 5 ? afterCue(PRE_TIMING.mergeReveal) : i === 3 ? 0 : 2.25 + i * 0.3}s`,
              "--cut-duration": i === 3 ? `${(PRE_TIMING.removeEnd - PRE_TIMING.removeStart) / 1000}s` : "1s",
              "--fd": step.fd,
            } as CSSProperties}
          >
            <em>{step.n}</em>
            <strong>{step.t}</strong>
            <span>{step.s}</span>
          </li>
        ))}
      </ol>

      <div className="pre-rows reveal" style={{ ...at(1.65), "--pre-glow-at": `${afterCue(PRE_TIMING.cleanedReveal)}s` } as CSSProperties}>
        <span className="pre-rows-label">
          ROWS REMAINING
          <span data-pre-late="" className="pre-tag reveal" style={at(afterCue(PRE_TIMING.cleanedReveal))}>
            ORIGINAL CLEANED DATASET
          </span>
        </span>
        <strong className="pre-rows-value">
          <span ref={rows}>2,099,976</span>
        </strong>
      </div>

      <p data-pre-late="" className="pre-math reveal" style={at(afterCue(PRE_TIMING.equationReveal))}>
        2,099,976 <i>−</i> 15,253 <i>−</i> 1 <i>=</i> <b>2,084,722</b>
      </p>
    </section>
  );
}
