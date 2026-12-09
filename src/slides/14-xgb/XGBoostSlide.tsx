/* ═══ Slide 14 — XGBoost "From Error to Detection" — Synchronized Composition
   Animation-driven storytelling with three short messages.

   Training phase (Scenes 01-03): Error matrix, gradient signals, sequential trees
   Inference phase (Scenes 04-05): MODEL READY, trees illuminate sequentially,
     contribution paths glow from tree to rail, marker travels continuously.

   Layout (1440x810):
   - Title: 3% (top-left)
   - Messages: 7% (top-center)
   - SVG visualization: 12-68% (large, centered)
   - Disclaimer: 68% (centered below SVG)
   - Support bar: 79% — Advantage (left) | DETECTED: PORTSCAN (center) | Limitation (right)
   - Footer: 92%
   ═════════════════════════════════════════════════════════════════════════ */

import { CSSProperties } from "react";
import { XGBoostViz } from "./XGBoostViz";
import {
  FINAL_SCORES,
  XGB_TIMING,
  predictedClass,
} from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const finalClass = predictedClass(FINAL_SCORES);

/* Three short sequential messages — minimal text, animation-driven. */
const MESSAGES: ReadonlyArray<{
  text: string;
  in: number;
  out: number | null;
}> = [
  {
    text: "Learn from Errors",
    in: XGB_TIMING.scene01Start,
    out: XGB_TIMING.tree1 - 0.3,
  },
  {
    text: "Improve Step by Step",
    in: XGB_TIMING.tree1,
    out: XGB_TIMING.scene04Start - 0.3,
  },
  {
    text: "Detect the Attack",
    in: XGB_TIMING.scene04Start,
    out: null,
  },
];

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" data-playing={active}>
      {/* SVG stage paints first */}
      <XGBoostViz />

      {/* Title — compact, top-left */}
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> GRADIENT BOOSTING
        </div>
        <h2 id="xgb-heading">XGBoost</h2>
      </div>

      {/* Three short messages — top-center */}
      <div className="xgb-messages" aria-hidden="true">
        {MESSAGES.map((msg, i) => (
          <span
            className="xgb-msg"
            key={i}
            style={
              {
                "--xgb-msg-in": `${msg.in}s`,
                ...(msg.out === null ? {} : { "--xgb-msg-out": `${msg.out}s` }),
              } as CSSProperties
            }
          >
            {msg.text}
          </span>
        ))}
      </div>

      <p className="sr-only">
        XGBoost learns from errors. An initial model misclassifies some samples.
        Loss gradients guide sequential tree training. Tree 01: +0.8 (score: −0.2).
        Tree 02: +0.6 (score: +0.4). Tree 03: +0.6 (score: +1.0). At inference,
        fixed tree scores are summed. Predicted class: PORTSCAN. Toy scores — not
        probabilities or actual X-IDS results.
      </p>

      {/* Disclaimer — below the SVG score rail */}
      <div className="xgb-result reveal" style={at(XGB_TIMING.classification)}>
        <p className="xgb-demo-note reveal" style={at(XGB_TIMING.classification + 0.2)}>
          Toy scores — not probabilities or actual X-IDS results.
        </p>
      </div>

      {/* Support bar: Advantage (left) — Detection (center) — Limitation (right) */}
      <div className="xgb-support reveal" style={at(XGB_TIMING.supporting)}>
        <div className="xgb-support-item">
          <span className="xgb-support-label">Advantage:</span>
          <span className="xgb-support-text">Learns complex patterns.</span>
        </div>
        <div className="xgb-support-detection">
          <span className="xgb-detection-label">DETECTED</span>
          <span className="xgb-detection-value">{finalClass}</span>
        </div>
        <div className="xgb-support-item">
          <span className="xgb-support-label">Limitation:</span>
          <span className="xgb-support-text">Harder to interpret.</span>
        </div>
      </div>
    </section>
  );
}
