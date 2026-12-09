/* ═══ Slide 14 — XGBoost: sequential learning, stronger predictions ════
   CORRECTED: Fixed layout to eliminate overlaps and footer collisions.
   - Caption 05 now correctly states that the score becomes positive after
     Tree 02 (not Tree 03).
   - Discrete score cards replaced by continuous SVG score indicator rail.
   - Training/Inference clearly separated in both SVG labels and narration.
   - Compact layout prevents overlaps between all panels.

   Choreography is fully automatic (see XGB_TIMING) and replays on every
   (re)entry; the deck never auto-advances. Nothing on this slide is a
   measured X-IDS result — the scores are a labelled teaching example.

   The actual X-IDS classification task has 27 classes. This slide shows
   a simplified two-class toy example for teaching purposes only. */

import { CSSProperties } from "react";
import { XGBoostViz } from "./XGBoostViz";
import {
  FINAL_SCORES,
  XGB_TIMING,
  predictedClass,
} from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const finalClass = predictedClass(FINAL_SCORES);

/* The cinematic narrator: one line at a time, strictly sequenced so the
   captions never overlap while cross-fading.
   CORRECTED: Caption 04 now notes the boundary crossing after Tree 02.
   Caption 05 says Tree 03 strengthens the lead (not "crosses boundary"). */
const CAPTIONS: ReadonlyArray<{
  n: string;
  text: string;
  in: number;
  out: number | null;
}> = [
  {
    n: "01",
    text: "Gradient boosting: each tree is trained sequentially to reduce the ensemble's error.",
    in: XGB_TIMING.narration[0],
    out: XGB_TIMING.narrationOut[0],
  },
  {
    n: "02",
    text:
      "An initial score is assigned. Tree 01 is trained on the loss gradient to move the score toward the correct class.",
    in: XGB_TIMING.narration[1],
    out: XGB_TIMING.narrationOut[1],
  },
  {
    n: "03",
    text:
      "Tree 01 contributes +0.8. Accumulated score moves from −1.0 to −0.2.",
    in: XGB_TIMING.narration[2],
    out: XGB_TIMING.narrationOut[2],
  },
  {
    n: "04",
    text:
      "Tree 02 contributes +0.6. The score crosses the decision boundary at +0.4 — already favouring the correct class.",
    in: XGB_TIMING.narration[3],
    out: XGB_TIMING.narrationOut[3],
  },
  {
    n: "05",
    text:
      "Tree 03 strengthens the lead with +0.6. Final accumulated score: +1.0.",
    in: XGB_TIMING.narration[4],
    out: XGB_TIMING.narrationOut[4],
  },
  {
    n: "06",
    text:
      "At inference, fixed trained tree scores are summed. The highest-scoring class wins. Prediction probabilities support confidence estimates.",
    in: XGB_TIMING.narration[5],
    out: null,
  },
];

/* Teaching notes — compact, lights up sequentially.
   CORRECTED: clearer training/inference separation. */
const NOTES: ReadonlyArray<{ h: string; p: string; lit: number }> = [
  {
    h: "Training",
    p: "Each tree fits loss gradients sequentially.",
    lit: 0.5,
  },
  {
    h: "Inference",
    p: "Fixed tree scores are summed — no retraining.",
    lit: XGB_TIMING.classification - 0.5,
  },
];

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" data-playing={active}>
      {/* The SVG stage paints first so HTML overlays sit above it. */}
      <XGBoostViz />

      {/* ── Title ── */}
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> GRADIENT BOOSTING
        </div>
        <h2 id="xgb-heading">XGBoost</h2>
        <p className="deck-subtitle">Sequential Learning. Stronger Predictions.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 14</span>&nbsp;/&nbsp; SEQUENTIAL ENSEMBLE
      </div>

      {/* ── Narrator (left side, narrow to avoid rail overlap) ── */}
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
        Animated explanation: a network flow arrives and receives an initial
        Portscan score of −1.0. Three trees are then trained sequentially.
        Tree 01 contributes +0.8 (accumulated: −0.2). Tree 02 contributes
        +0.6 (accumulated: +0.4, crossing the decision boundary). Tree 03
        contributes +0.6 (accumulated: +1.0). The final classification is
        PORTSCAN. At inference, fixed trained tree scores are summed. This
        is an illustrative teaching example, not actual X-IDS model output.
      </p>

      {/* ── Teaching rail (right side, compact) ── */}
      <div className="xgb-rail reveal" style={at(0.4)}>
        <div className="xgb-rail-head">HOW IT WORKS</div>
        {NOTES.map((note) => (
          <div
            className="xgb-note"
            key={note.h}
            style={{ "--xgb-lit-at": `${note.lit}s` } as CSSProperties}
          >
            <h4>{note.h}</h4>
            <p>{note.p}</p>
          </div>
        ))}
      </div>

      {/* ── Final classification result (compact, below score rail) ── */}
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
          {"Toy two-class scores — not probabilities or actual X-IDS results."}
        </p>
      </div>

      {/* ── Advantages (left) and Limitations (right) — compact ── */}
      <div className="xgb-comparison xgb-advantages reveal" style={at(XGB_TIMING.teaching)}>
        <h4>Advantages</h4>
        <ul>
          <li>Captures complex patterns.</li>
          <li>Regularization controls overfitting.</li>
        </ul>
      </div>
      <div className="xgb-comparison xgb-limitations reveal" style={at(XGB_TIMING.teaching + 0.15)}>
        <h4>Limitations</h4>
        <ul>
          <li>Less interpretable.</li>
          <li>Tuning can be demanding.</li>
        </ul>
      </div>

      {/* ── Role in X-IDS (compact, above footer) ── */}
      <div className="xgb-role reveal" style={at(XGB_TIMING.teaching + 0.3)}>
        <span className="xgb-role-tag">ROLE IN X-IDS</span>
        <p>Deployed classifier — probabilities support confidence estimates.</p>
      </div>
    </section>
  );
}
