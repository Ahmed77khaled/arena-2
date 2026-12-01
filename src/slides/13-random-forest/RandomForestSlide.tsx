/* Slide 13 — Random Forest: visual ensemble intuition without training code. */
import { CSSProperties } from "react";
import { RandomForestViz } from "./RandomForestViz";
import { DEMO_PREDICTIONS, majorityVote } from "./randomForestDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const tally = majorityVote(DEMO_PREDICTIONS);

export function RandomForestSlide({ active }: { active: boolean }) {
  return (
    <section className="rf-slide" aria-labelledby="rf-heading" data-playing={active}>
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow"><em /> ENSEMBLE LEARNING</div>
        <h2 id="rf-heading">Random Forest</h2>
        <p className="deck-subtitle">Many Trees. One Decision.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 13</span>&nbsp;/&nbsp; BOOTSTRAP ENSEMBLE
      </div>

      <RandomForestViz />

      <div className="rf-explainer reveal" style={at(2.8)}>
        <p className="rf-definition">A Random Forest trains many Decision Trees, then combines their predictions.</p>
        <h3>Bootstrap Sampling</h3>
        <p>Each tree learns from a sampled training set, drawn with replacement.</p>
        <h3>Random Feature Selection</h3>
        <p>Each split considers a random subset of features.</p>
        <h3>Majority Voting</h3>
        <p>For classification, the class with the most tree votes wins.</p>
        <h3>Advantages</h3>
        <p>Often more stable than a single tree and less prone to overfitting.</p>
        <h3>Limitations</h3>
        <p>Less interpretable and more computationally expensive than one tree.</p>
        <span className="rf-role">Role in X-IDS: ensemble comparison model.</span>
      </div>

      <div className="rf-votes" aria-label="Five illustrative tree predictions">
        {DEMO_PREDICTIONS.map((label, index) => (
          <div
            className="rf-vote"
            data-label={label}
            key={index}
            style={{ "--rf-vote-at": `${4.25 + index * 0.29}s` } as CSSProperties}
          >
            <span>VOTE {String(index + 1).padStart(2, "0")}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>

      <div className="rf-voting-panel reveal" style={at(6.1)}>
        <div className="rf-voting-caption">MAJORITY VOTE</div>
        <div className="rf-voting-meter" aria-hidden="true">
          {DEMO_PREDICTIONS.map((label, i) => (
            <span key={i} data-label={label} style={{ "--rf-meter-at": `${6.35 + i * 0.16}s` } as CSSProperties} />
          ))}
        </div>
        <div className="rf-voting-result">
          <span>FINAL CLASS</span>
          <strong>{tally.label}</strong>
          <small>{tally.count} of {tally.total} votes</small>
        </div>
      </div>

      <div className="rf-demo-note reveal" style={at(7.1)}>
        Illustrative Example — not actual X-IDS predictions.
      </div>

      <div className="rf-question reveal" style={at(8.2)}>
        What if the next tree could learn from previous mistakes?
      </div>
    </section>
  );
}
