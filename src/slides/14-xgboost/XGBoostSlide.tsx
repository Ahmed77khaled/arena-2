import type { CSSProperties } from "react";
import { CORRECTIONS, SCORE_STEPS, FINAL_SCORES, EXAMPLE_CLASS, signedScore } from "./boostDemo";

const at = (seconds: number) => ({ "--xgb-at": `${seconds}s` }) as CSSProperties;
const STAGE_TIMES = [1.7, 3.15, 4.6] as const;

function TreeGlyph() {
  return (
    <svg className="xgb-tree-glyph" viewBox="0 0 120 86" aria-hidden="true" focusable="false">
      <path d="M60 12 L30 38 L12 70 M30 38 L46 70 M60 12 L90 38 L74 70 M90 38 L108 70" />
      <circle cx="60" cy="12" r="8" />
      <circle cx="30" cy="38" r="6.5" /><circle cx="90" cy="38" r="6.5" />
      {[12, 46, 74, 108].map(x => <rect key={x} x={x-5} y="65" width="10" height="10" rx="2" />)}
    </svg>
  );
}

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" data-playing={active}>
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> GRADIENT BOOSTING</div>
        <h2 id="xgb-heading">XGBoost</h2>
        <p className="deck-subtitle">Sequential Learning. Additive Predictions.</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 14</span> / BOOSTED TREES</div>
      <div className="xgb-training xgb-stage" style={at(0.65)}>
        <strong>TRAINING</strong><span>Each new tree fits loss gradients to improve the ensemble.</span>
      </div>
      <div className="xgb-flow-label xgb-stage" style={at(1.0)}>PREDICTION · EXAMPLE PORTSCAN CLASS SCORE</div>
      <div className="xgb-flow" aria-label="Illustrative sequence of additive tree scores">
        <div className="xgb-card xgb-stage xgb-initial" style={at(1.1)}>
          <span className="xgb-kicker">NETWORK FLOW</span>
          <svg className="xgb-input-glyph" viewBox="0 0 100 70" aria-hidden="true"><path d="M8 40H24L35 12 52 58 65 24 76 40H92" /><circle cx="8" cy="40" r="3"/><circle cx="92" cy="40" r="3"/></svg>
          <span className="xgb-kicker">BASE SCORE</span><strong className="xgb-score">{signedScore(SCORE_STEPS[0])}</strong>
        </div>
        {CORRECTIONS.map((delta,i) => (
          <div className="xgb-step" key={i}>
            <div className="xgb-arrow xgb-stage" style={at(STAGE_TIMES[i]-0.38)} aria-hidden="true"><span /></div>
            <div className="xgb-card xgb-stage xgb-tree-card" style={at(STAGE_TIMES[i])}>
              <span className="xgb-kicker">TREE 0{i+1}</span>
              <TreeGlyph />
              <span className="xgb-delta">ADD {signedScore(delta)}</span>
              <strong className="xgb-score xgb-stage" style={at(STAGE_TIMES[i]+0.65)}>{signedScore(SCORE_STEPS[i+1])}</strong>
            </div>
          </div>
        ))}
        <div className="xgb-step">
          <div className="xgb-arrow xgb-stage" style={at(5.75)} aria-hidden="true"><span /></div>
          <div className="xgb-card xgb-stage xgb-result" style={at(6.25)}>
            <span className="xgb-kicker">FINAL CLASS</span>
            <strong className="xgb-class">{EXAMPLE_CLASS}</strong>
            <span className="xgb-result-score">BENIGN {signedScore(FINAL_SCORES.BENIGN)}</span>
            <span className="xgb-result-score">PORTSCAN {signedScore(FINAL_SCORES.PORTSCAN)}</span>
            <small>Highest class score</small>
          </div>
        </div>
      </div>
      <div className="xgb-disclaimer xgb-stage" style={at(1.1)}>Toy two-class scores · not probabilities or actual X-IDS results.</div>
      <div className="xgb-comparisons">
        <div className="xgb-comparison xgb-stage" style={at(6.9)}><h3>Advantages</h3><p>Captures complex patterns; regularization helps control overfitting.</p></div>
        <div className="xgb-comparison xgb-stage" style={at(6.9)}><h3>Limitations</h3><p>Less interpretable; training and tuning can be costly.</p></div>
      </div>
      <div className="xgb-role xgb-stage" style={at(7.8)}><strong>ROLE IN X-IDS</strong><span>Deployed classifier · probabilities support confidence estimates.</span></div>
    </section>
  );
}
