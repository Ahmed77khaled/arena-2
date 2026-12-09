/* ═══ Slide 14 — XGBoost: sequential learning, stronger predictions ════
   Shell: deck title + narration strip + SVG boosting stage + HTML overlays
   for the illustrative score accumulation, the final classification, and
   the teaching rail.

   Choreography is fully automatic (see XGB_TIMING) and replays on every
   (re)entry; the deck never auto-advances. Nothing on this slide is a
   measured X-IDS result — the scores are a labelled teaching example.

   The actual X-IDS classification task has 27 classes. This slide shows
   a simplified two-class toy example for teaching purposes only. */

import { CSSProperties } from "react";
import { XGBoostViz } from "./XGBoostViz";
import {
  BOOST_STEPS,
  FINAL_SCORES,
  INITIAL_SCORE,
  XGB_TIMING,
  predictedClass,
} from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");
const finalClass = predictedClass(FINAL_SCORES);

/* The cinematic narrator: one line at a time, strictly sequenced so the
   captions never overlap while cross-fading. */
const CAPTIONS: ReadonlyArray<{
  n: string;
  text: string;
  in: number;
  out: number | null;
}> = [
  {
    n: "01",
    text: "Gradient boosting: trees are built sequentially, not in parallel.",
    in: XGB_TIMING.narration[0],
    out: XGB_TIMING.narrationOut[0],
  },
  {
    n: "02",
    text:
      "An initial score is assigned. The first tree fits the loss gradient to reduce the error.",
    in: XGB_TIMING.narration[1],
    out: XGB_TIMING.narrationOut[1],
  },
  {
    n: "03",
    text:
      "Tree 01 contributes +0.8 — the accumulated score moves closer to the correct class.",
    in: XGB_TIMING.narration[2],
    out: XGB_TIMING.narrationOut[2],
  },
  {
    n: "04",
    text:
      "Tree 02 fits the remaining gradient. Each new tree improves on what came before.",
    in: XGB_TIMING.narration[3],
    out: XGB_TIMING.narrationOut[3],
  },
  {
    n: "05",
    text:
      "Tree 03 completes the ensemble — the final accumulated score crosses the decision boundary.",
    in: XGB_TIMING.narration[4],
    out: XGB_TIMING.narrationOut[4],
  },
  {
    n: "06",
    text:
      "Final classification: the class with the highest accumulated score wins. In deployment, prediction probabilities support confidence estimates.",
    in: XGB_TIMING.narration[5],
    out: null,
  },
];

/* The teaching rail — each principle lights up as its idea plays out. */
const NOTES: ReadonlyArray<{ h: string; p: string; lit: number }> = [
  {
    h: "What is XGBoost?",
    p: "Sequential ensemble learning via gradient boosting.",
    lit: 0.5,
  },
  {
    h: "How it learns",
    p: "Each new tree fits the loss gradient to improve the ensemble.",
    lit: 3.0,
  },
  {
    h: "Training vs. Inference",
    p: "Trees are trained once offline; at inference, fixed tree scores are summed.",
    lit: 5.5,
  },
];

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" data-playing={active}>
      {/* The stage paints first so every HTML overlay sits above it. */}
      <XGBoostViz />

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

      {/* ── Stage narrator ── */}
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
        Portscan score of −1.0. Three trees then build sequentially — each
        tree fits the gradient to improve the ensemble. Tree 01 contributes
        +0.8 (accumulated: −0.2), Tree 02 contributes +0.6 (accumulated: +0.4),
        Tree 03 contributes +0.6 (accumulated: +1.0). The final classification
        is PORTSCAN. This is an illustrative teaching example, not actual
        X-IDS model output.
      </p>

      {/* ── Score accumulation strip ── */}
      <div className="xgb-scores" aria-label="Illustrative score accumulation">
        {/* Initial score */}
        <div
          className="xgb-score-card xgb-initial-card reveal"
          style={at(XGB_TIMING.initialScore)}
        >
          <span>INITIAL SCORE</span>
          <strong>{INITIAL_SCORE.toFixed(1)}</strong>
          <small>PORTSCAN</small>
        </div>

        {/* Arrow + tree contributions */}
        {BOOST_STEPS.map((step, i) => (
          <div key={i} className="xgb-score-step">
            <div
              className="xgb-score-arrow reveal"
              style={at([XGB_TIMING.tree1, XGB_TIMING.pulse1to2, XGB_TIMING.pulse2to3][i])}
            >
              →
            </div>
            <div
              className="xgb-score-card xgb-tree-card reveal"
              style={at([XGB_TIMING.tree1Contribution, XGB_TIMING.tree2Contribution, XGB_TIMING.tree3Contribution][i])}
            >
              <span>TREE {pad(step.tree)}</span>
              <strong>+{step.contribution.toFixed(1)}</strong>
            </div>
            <div
              className="xgb-score-card xgb-accum-card reveal"
              style={at([XGB_TIMING.tree1Accumulated, XGB_TIMING.tree2Accumulated, XGB_TIMING.tree3Accumulated][i])}
            >
              <span>ACCUMULATED</span>
              <strong>{step.accumulated >= 0 ? "+" : ""}{step.accumulated.toFixed(1)}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* ── Final classification result ── */}
      <div className="xgb-result reveal" style={at(XGB_TIMING.classification)}>
        <div className="xgb-result-main">
          <div className="xgb-result-scores">
            <div className="xgb-final-score" data-class="BENIGN">
              <span>BENIGN</span>
              <strong>{FINAL_SCORES.BENIGN.toFixed(1)}</strong>
            </div>
            <div className="xgb-final-score" data-class="PORTSCAN">
              <span>PORTSCAN</span>
              <strong>{FINAL_SCORES.PORTSCAN.toFixed(1)}</strong>
            </div>
          </div>
          <div className="xgb-prediction">
            <span>PREDICTED CLASS</span>
            <strong>{finalClass}</strong>
          </div>
        </div>
        <p className="xgb-demo-note reveal" style={at(XGB_TIMING.classification + 0.2)}>
          {"Toy two-class scores — not probabilities or actual X-IDS results."}
        </p>
      </div>

      {/* ── Teaching rail ── */}
      <div className="xgb-rail reveal" style={at(XGB_TIMING.teaching)}>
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

      {/* ── Advantages and Limitations ── */}
      <div className="xgb-comparison xgb-advantages reveal" style={at(XGB_TIMING.teaching + 0.2)}>
        <div className="xgb-note">
          <h4>Advantages</h4>
          <ul>
            <li>Captures complex patterns.</li>
            <li>Regularization helps control overfitting.</li>
          </ul>
        </div>
      </div>
      <div className="xgb-comparison xgb-limitations reveal" style={at(XGB_TIMING.teaching + 0.3)}>
        <div className="xgb-note">
          <h4>Limitations</h4>
          <ul>
            <li>Less interpretable.</li>
            <li>Training and tuning can be computationally demanding.</li>
          </ul>
        </div>
      </div>

      {/* ── Role in X-IDS ── */}
      <div className="xgb-role reveal" style={at(XGB_TIMING.teaching + 0.5)}>
        <span className="xgb-role-tag">ROLE IN X-IDS</span>
        <p>Deployed classifier — probabilities support confidence estimates.</p>
      </div>
    </section>
  );
}
