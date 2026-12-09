/* ═══ Slide 13 — Random Forest: a cinematic, self-running explanation ═════
   Shell: deck title + narration strip + SVG forest stage + HTML overlays
   for the five illustrative votes, the majority tally, the teaching rail
   and the closing question that hands over to Slide 14 (XGBoost).

   Choreography is fully automatic (see RF_TIMING) and replays on every
   (re)entry; the deck never auto-advances. Nothing on this slide is a
   measured X-IDS result — the five votes are a labelled illustration, and
   training code/hyperparameters intentionally live in the XGBoost section. */

import { CSSProperties } from "react";
import { RandomForestViz } from "./RandomForestViz";
import {
  DEMO_PREDICTIONS,
  RF_TIMING,
  majorityVote,
} from "./randomForestDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const tally = majorityVote(DEMO_PREDICTIONS);
const pad = (n: number) => String(n).padStart(2, "0");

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
    text: "Incoming network traffic arrives \u2014 one flow, headed for a single decision tree.",
    in: RF_TIMING.narration[0],
    out: RF_TIMING.narrationOut[0],
  },
  {
    n: "02",
    text:
      "Bootstrap sampling: each tree learns from its own resample of the data. " +
      "Random feature selection: each split tests a random subset of features.",
    in: RF_TIMING.narration[1],
    out: RF_TIMING.narrationOut[1],
  },
  {
    n: "03",
    text: "Each tree reads the same flow and votes on its own \u2014 five independent opinions.",
    in: RF_TIMING.narration[2],
    out: RF_TIMING.narrationOut[2],
  },
  {
    n: "04",
    text:
      "Majority voting: the class with the most tree votes wins \u2014 " +
      "diverse errors cancel out.",
    in: RF_TIMING.narration[3],
    out: null,
  },
];

/* The teaching rail — each principle lights up as its idea plays out. */
const NOTES: ReadonlyArray<{ h: string; p: string; lit: number }> = [
  {
    h: "What is a Random Forest?",
    p: "Many trees, combined predictions.",
    lit: 1.7,
  },
  {
    h: "Bootstrap Sampling",
    p: "Resample rows with replacement.",
    lit: 3.2,
  },
  {
    h: "Random Feature Selection",
    p: "Random feature subset per split.",
    lit: 3.45,
  },
  {
    h: "Majority Voting",
    p: "Most votes win here; probabilities may be averaged.",
    lit: 5.95,
  },
  { h: "Role in X-IDS", p: "Comparison model.", lit: 7.65 },
];

export function RandomForestSlide({ active }: { active: boolean }) {
  return (
    <section className="rf-slide" aria-labelledby="rf-heading" data-playing={active}>
      {/* The stage paints first so every HTML overlay sits above it. */}
      <RandomForestViz />

      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> ENSEMBLE LEARNING
        </div>
        <h2 id="rf-heading">Random Forest</h2>
        <p className="deck-subtitle">Many Trees. One Decision.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 13</span>&nbsp;/&nbsp; BOOTSTRAP ENSEMBLE
      </div>

      {/* ── Stage narrator ── */}
      <div className="rf-narration" aria-hidden="true">
        {CAPTIONS.map((cap) => (
          <span
            className="rf-cap"
            key={cap.n}
            style={
              {
                "--rf-cap-in": `${cap.in}s`,
                ...(cap.out === null ? {} : { "--rf-cap-out": `${cap.out}s` }),
              } as CSSProperties
            }
          >
            <b>{cap.n}</b>
            {cap.text}
          </span>
        ))}
      </div>
      <p className="sr-only">
        Animated explanation: incoming network traffic feeds a single decision
        tree, which grows into a forest of five trees. Each tree votes
        independently — three BENIGN and two ATTACK — and majority voting
        returns BENIGN with three of five votes. This is an illustrative
        example, not an actual X-IDS prediction.
      </p>

      {/* ── Stage 3: five independent, illustrative votes ── */}
      <div className="rf-chips" aria-label="Five illustrative tree predictions">
        {DEMO_PREDICTIONS.map((label, index) => (
          <div
            className="rf-chip"
            data-label={label}
            key={index}
            style={
              { "--rf-chip-at": `${RF_TIMING.vote + index * 0.15}s` } as CSSProperties
            }
          >
            <span>TREE {pad(index + 1)}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>

      {/* ── Stage 4: majority tally ── */}
      <div className="rf-tally reveal" style={at(4.35)}>
        <div className="rf-tally-main">
          <div className="rf-meter" aria-hidden="true">
            {DEMO_PREDICTIONS.map((label, i) => (
              <span
                key={i}
                data-label={label}
                style={
                  { "--rf-seg-at": `${RF_TIMING.meter + i * 0.13}s` } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="rf-result" style={{ "--rf-result-at": `${RF_TIMING.result}s` } as CSSProperties}>
            <span>FINAL CLASS</span>
            <strong
              style={
                { "--rf-result-at": `${RF_TIMING.result}s` } as CSSProperties
              }
            >
              {tally.label}
            </strong>
            <small>
              {tally.count} of {tally.total} votes
            </small>
          </div>
        </div>
        <p className="rf-demo-note reveal" style={at(4.4)}>
          {"Illustrative Example — five fictional votes, not actual X-IDS predictions."}
        </p>
      </div>

      {/* ── Teaching rail ── */}
      <div className="rf-rail reveal" style={at(0.4)}>
        <div className="rf-rail-head">HOW IT WORKS</div>
        {NOTES.map((note) => (
          <div
            className="rf-note"
            key={note.h}
            style={{ "--rf-lit-at": `${note.lit}s` } as CSSProperties}
          >
            <h4>{note.h}</h4>
            <p>{note.p}</p>
          </div>
        ))}
      </div>

      <div className="rf-comparison rf-advantages reveal" style={at(0.4)}>
        <div className="rf-note" style={{ "--rf-lit-at": "7.35s" } as CSSProperties}>
          <h4>Advantages</h4>
          <p>More stable; less overfitting, typically.</p>
        </div>
      </div>
      <div className="rf-comparison rf-limitations reveal" style={at(0.4)}>
        <div className="rf-note" style={{ "--rf-lit-at": "7.5s" } as CSSProperties}>
          <h4>Limitations</h4>
          <p>Less interpretable; more computation.</p>
        </div>
      </div>

      {/* ── Stage 5: the cinematic hand-off to Slide 14 ── */}
      <div className="rf-question reveal" style={at(RF_TIMING.question)}>
        <span className="rf-q-tag">STAGE 05</span>
        <p>What if trees learned sequentially to reduce prediction errors?</p>
        <span className="rf-q-next reveal" style={at(8.3)}>
          NEXT · XGBOOST
        </span>
      </div>
    </section>
  );
}
