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
        <h3>Bootstrap Sampling</h3>
        <p>Resample rows with replacement.</p>
        <h3>Random Feature Selection</h3>
        <p>Random feature subset per split.</p>
        <h3>Majority Voting</h3>
        <p>Most votes win here.</p>
        <span className="rf-role">Role in X-IDS: comparison model.</span>
      </div>

      <div className="rf-comparison rf-advantages reveal" style={at(2.8)}>
        <h3>Advantages</h3>
        <p>More stable; less overfitting, typically.</p>
      </div>
      <div className="rf-comparison rf-limitations reveal" style={at(2.8)}>
        <h3>Limitations</h3>
        <p>Less interpretable; more computation.</p>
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
        <div className="rf-voting-result" style={{ "--rf-result-at": "7.4s" } as CSSProperties}>
          <span>FINAL CLASS</span>
          <strong>{tally.label}</strong>
          <small>{tally.count} of {tally.total} votes</small>
        </div>
      </div>

      <div className="rf-demo-note reveal" style={at(4.0)}>
        Illustrative Example — not actual X-IDS predictions.
      </div>

      <div className="rf-question reveal" style={at(8.2)}>
        What if trees learned sequentially to reduce prediction errors?
      </div>
    </section>
  );
}
