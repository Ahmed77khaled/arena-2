/* ═══ Slide 14 — XGBoost "From Error to Detection" — Final Refinement ═══
   Minimal text, animation-driven storytelling. Three short messages guide
   the audience while the presenter explains scientific details verbally.

   Scene 01-02: "Learn from Errors"
   Scene 03: "Improve Step by Step"
   Scene 04-05: "Detect the Attack"

   Large central visualization (16-72% height) with error matrix, sequential
   trees, continuous score indicator, and PORTSCAN classification.
   Supporting content simplified to single lines each.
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

      {/* Final classification — compact, integrated with SVG */}
      <div className="xgb-result reveal" style={at(XGB_TIMING.classification)}>
        <div className="xgb-result-row">
          <div className="xgb-final-score" data-class="BENIGN">
            <span>BENIGN</span>
            <strong>{FINAL_SCORES.BENIGN.toFixed(1)}</strong>
          </div>
          <div className="xgb-final-score" data-class="PORTSCAN">
            <span>PORTSCAN</span>
            <strong>{FINAL_SCORES.PORTSCAN.toFixed(1)}</strong>
          </div>
          <div className="xgb-prediction">
            <span>PREDICTED</span>
            <strong>{finalClass}</strong>
          </div>
        </div>
        <p className="xgb-demo-note reveal" style={at(XGB_TIMING.classification + 0.2)}>
          Toy scores — not probabilities or actual X-IDS results.
        </p>
      </div>

      {/* Supporting content — simplified single lines */}
      <div className="xgb-support reveal" style={at(XGB_TIMING.supporting)}>
        <div className="xgb-support-item">
          <span className="xgb-support-label">Advantage:</span>
          <span className="xgb-support-text">Learns complex patterns.</span>
        </div>
        <div className="xgb-support-item">
          <span className="xgb-support-label">Limitation:</span>
          <span className="xgb-support-text">Harder to interpret.</span>
        </div>
        <div className="xgb-support-item xgb-support-role">
          <span className="xgb-support-text">X-IDS Deployed Model.</span>
        </div>
      </div>
    </section>
  );
}
