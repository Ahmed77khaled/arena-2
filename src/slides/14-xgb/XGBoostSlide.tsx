/* ═══ Slide 14 — XGBoost "From Error to Detection" ═══════════════════
   Cinematic five-scene story explaining how XGBoost learns from errors
   and detects network attacks.

   Scene 01: Initial prediction with error visualization
   Scene 02: Gradient signals traveling to next tree
   Scene 03: Sequential tree building with improvement
   Scene 04: Training → Prediction transition, MODEL READY
   Scene 05: Live detection with score indicator and classification

   Layout: Large central visualization (18-70% height), compact
   supporting content at bottom. No overlaps, footer clearance.
   Continuous animated score indicator with smooth marker travel.

   All scores are illustrative — not actual X-IDS measurements. */

import { CSSProperties } from "react";
import { XGBoostViz } from "./XGBoostViz";
import {
  FINAL_SCORES,
  XGB_TIMING,
  predictedClass,
} from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const finalClass = predictedClass(FINAL_SCORES);

/* Five-scene narration: one caption at a time, cross-fading.
   Scene 04 correctly states score becomes positive after Tree 02. */
const CAPTIONS: ReadonlyArray<{
  n: string;
  text: string;
  in: number;
  out: number | null;
}> = [
  {
    n: "01",
    text: "An initial model makes predictions — but some samples are misclassified.",
    in: XGB_TIMING.scene01Start,
    out: XGB_TIMING.scene02Start - 0.3,
  },
  {
    n: "02",
    text: "Loss gradients reveal where the model errs. These signals guide the next tree.",
    in: XGB_TIMING.scene02Start,
    out: XGB_TIMING.tree1 - 0.3,
  },
  {
    n: "03",
    text: "Trees are trained sequentially. Each one fits the gradient to reduce error.",
    in: XGB_TIMING.tree1,
    out: XGB_TIMING.scene04Start - 0.3,
  },
  {
    n: "04",
    text: "Tree 02 contributes +0.6 — the score crosses zero at +0.4, favoring the correct class.",
    in: XGB_TIMING.tree2Contribution,
    out: XGB_TIMING.tree3Contribution - 0.2,
  },
  {
    n: "05",
    text: "At inference, fixed trained tree scores are summed. The highest-scoring class wins.",
    in: XGB_TIMING.scoreIndicator,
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
        <p className="deck-subtitle">From Error to Detection</p>
      </div>

      <div className="slide-figure reveal" style={at(0.25)}>
        <span>FIG. 14</span>&nbsp;/&nbsp; SEQUENTIAL ENSEMBLE
      </div>

      {/* Narration — narrow strip, top-center, no overlap with title */}
      <div className="xgb-narration" aria-hidden="true">
        {CAPTIONS.map((cap) => (
          <span
            className="xgb-cap"
            key={cap.n}
            style={
              {
                "--xgb-cap-in": `${cap.in}s`,
                ...(cap.out === null ? {} : { "--xgb-cap-out": `${cap.out}s` }),
              } as CSSProperties
            }
          >
            <b>{cap.n}</b>
            {cap.text}
          </span>
        ))}
      </div>

      <p className="sr-only">
        Animated story: an initial model makes predictions but misclassifies
        some samples. Loss gradients reveal errors and guide sequential tree
        training. Tree 01 contributes +0.8 (score: −0.2). Tree 02 contributes
        +0.6 (score: +0.4, crossing the decision boundary). Tree 03 contributes
        +0.6 (score: +1.0). At inference, fixed trained tree scores are summed.
        The predicted class is PORTSCAN. Toy two-class example — not actual
        X-IDS results.
      </p>

      {/* Final classification result — compact, integrated with SVG */}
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
          Toy two-class scores — not probabilities or actual X-IDS results.
        </p>
      </div>

      {/* Advantages and Limitations — compact, bottom-left and bottom-right */}
      <div className="xgb-comparison xgb-advantages reveal" style={at(XGB_TIMING.supporting)}>
        <h4>Advantages</h4>
        <ul>
          <li>Captures complex patterns.</li>
          <li>Regularization helps control overfitting.</li>
        </ul>
      </div>
      <div className="xgb-comparison xgb-limitations reveal" style={at(XGB_TIMING.supporting + 0.15)}>
        <h4>Limitations</h4>
        <ul>
          <li>Less interpretable.</li>
          <li>Training and tuning can be costly.</li>
        </ul>
      </div>

      {/* Role in X-IDS — compact, bottom-center */}
      <div className="xgb-role reveal" style={at(XGB_TIMING.supporting + 0.3)}>
        <span className="xgb-role-tag">ROLE IN X-IDS</span>
        <p>Deployed classifier — probabilities support confidence estimates.</p>
      </div>
    </section>
  );
}
