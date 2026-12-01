/* Slide 13 — Random Forest. One flow, a bootstrap forest, five independent
   votes and one majority decision. Choreography is CSS-driven on
   data-active, so re-entering the slide replays it from the start. */
import { CSSProperties } from "react";
import { CONSOLE, POOL, RandomForestViz, TREES, VOTE_TOP } from "./RandomForestViz";
import { DEMO_PREDICTIONS, FEATURES, majorityVote } from "./randomForestDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
const pctX = (x: number) => `${((x / 1440) * 100).toFixed(3)}%`;
const pctY = (y: number) => `${((y / 810) * 100).toFixed(3)}%`;
const tally = majorityVote(DEMO_PREDICTIONS);

export function RandomForestSlide({ active }: { active: boolean }) {
  return (
    <section className="rf-slide" aria-labelledby="rf-heading" data-playing={active}>
      <div className="deck-title reveal" style={at(0.12)}>
        <div className="eyebrow">
          <em /> ENSEMBLE LEARNING
        </div>
        <h2 id="rf-heading">Random Forest</h2>
        <p className="deck-subtitle">Many Trees. One Decision.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.4)}>
        <span>FIG. 13</span> / BOOTSTRAP ENSEMBLE
      </div>

      <RandomForestViz />

      {/* The shared feature pool every tree draws from. */}
      <div className="rf-pool" aria-hidden="true">
        {FEATURES.map((feature, index) => (
          <span
            key={feature}
            className="rf-chip"
            style={{ left: pctX(POOL.left + index * (POOL.width + POOL.gap)), width: `${(POOL.width / 1440) * 100}%`, top: pctY(248), "--chip-at": `${3.86 + index * 0.05}s` } as CSSProperties}
          >
            {feature}
          </span>
        ))}
      </div>
      <div className="rf-pool-label reveal" style={at(3.9)}>
        FEATURE POOL · 6
      </div>

      {/* Stage 3 — each tree answers on its own. */}
      {DEMO_PREDICTIONS.map((label, index) => (
        <div
          key={index}
          className="rf-vote"
          data-label={label}
          style={{ left: pctX(TREES[index]), top: pctY(VOTE_TOP), "--vote-at": `${5.52 + index * 0.17}s` } as CSSProperties}
        >
          <span>TREE {String(index + 1).padStart(2, "0")}</span>
          <strong>{label}</strong>
        </div>
      ))}

      {/* Stage 4 — the votes resolve into one decision. */}
      <div
        className="rf-console reveal"
        style={{ left: pctX(CONSOLE.left), width: `${(CONSOLE.width / 1440) * 100}%`, top: pctY(CONSOLE.top), ...at(6.2) }}
      >
        <div className="rf-console-head">
          <span>MAJORITY VOTE</span>
          <small>ONE FLOW · FIVE TREES</small>
        </div>
        <div className="rf-tally">
          <div className="rf-tally-row" data-label="BENIGN" style={{ "--bar-at": "6.7s" } as CSSProperties}>
            <span>BENIGN</span>
            <i>
              <b style={{ "--w": "60%" } as CSSProperties} />
            </i>
            <em>3</em>
          </div>
          <div className="rf-tally-row" data-label="ATTACK" style={{ "--bar-at": "6.85s" } as CSSProperties}>
            <span>ATTACK</span>
            <i>
              <b style={{ "--w": "40%" } as CSSProperties} />
            </i>
            <em>2</em>
          </div>
        </div>
        <div className="rf-result">
          <small>FINAL CLASS</small>
          <strong data-label={tally.label}>{tally.label}</strong>
          <em>
            {tally.count} OF {tally.total} VOTES
          </em>
        </div>
        <div className="rf-console-note">
          ILLUSTRATIVE EXAMPLE — NOT ACTUAL X-IDS PREDICTIONS
        </div>
      </div>

      {/* Stage 5 — the question that opens Slide 14. */}
      <div className="rf-question reveal" style={{ left: pctX(116), width: `${(808 / 1440) * 100}%`, top: pctY(612), ...at(8.15) }}>
        <p>What if the next tree could learn from previous mistakes?</p>
        <span>NEXT · XGBOOST</span>
      </div>

      <aside className="rf-notes">
        <p className="rf-def reveal" style={at(0.7)}>
          A Random Forest grows many Decision Trees and combines their votes
          into one decision.
        </p>
        <div className="rf-note reveal" style={at(2.4)}>
          <span>01</span>
          <h3>Bootstrap Sampling</h3>
          <p>Each tree trains on its own sample of the data, drawn with replacement.</p>
        </div>
        <div className="rf-note reveal" style={at(4.0)}>
          <span>02</span>
          <h3>Random Feature Selection</h3>
          <p>Each split may only choose from a random subset of features.</p>
        </div>
        <div className="rf-note reveal" style={at(6.2)}>
          <span>03</span>
          <h3>Majority Voting</h3>
          <p>The class with the most tree votes becomes the forest's prediction.</p>
        </div>
        <div className="rf-note reveal" style={at(7.1)}>
          <span>04</span>
          <h3>Why It Is More Stable</h3>
          <p>Independent trees make different mistakes, so their errors cancel instead of adding up.</p>
        </div>
        <div className="rf-pros reveal" style={at(7.6)}>
          <h3>Advantages</h3>
          <p>Usually more accurate, and less prone to overfitting, than one tree.</p>
          <h3>Limitations</h3>
          <p>Harder to interpret, and slower to train and predict.</p>
        </div>
        <p className="rf-role reveal" style={at(8.0)}>
          Role in X-IDS: the ensemble comparison model against a single tree.
        </p>
      </aside>
    </section>
  );
}
