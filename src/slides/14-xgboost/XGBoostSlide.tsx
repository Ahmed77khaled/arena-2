import type { CSSProperties } from "react";
import { CORRECTIONS, SCORE_STEPS, FINAL_SCORES, EXAMPLE_CLASS, signedScore } from "./boostDemo";

const at = (seconds: number) => ({ "--xgb-at": `${seconds}s` }) as CSSProperties;
const STAGE_TIMES = [1.7, 3.15, 4.6] as const;
const SCORE_TIMES = [5.4, 6.55, 7.65, 8.75] as const;
const CONTRIBUTION_TIMES = [5.85, 6.95, 8.05] as const;
const pos = (score: number) => 7 + (score + 10) / 20 * 86;
const markerStyle = Object.fromEntries(SCORE_STEPS.map((score, i) => [`--xgb-p${i}`, `${pos(score)}%`])) as CSSProperties;

function TrainingTree({ index, x }: { index: number; x: number }) {
  return <g transform={`translate(${x} 0)`}>
    <g className="xgb-tree-card xgb-stage" style={at(STAGE_TIMES[index])}>
      <text className="xgb-tree-label" y="16" textAnchor="middle">TREE 0{index + 1}</text>
      <g className="xgb-tree-glyph">
        <path className="xgb-branch" pathLength="1" d="M0 43 L-58 80 L-98 119 M-58 80 L-20 119 M0 43 L58 80 L20 119 M58 80 L98 119"/>
        <circle className="xgb-root" cy="43" r="12"/>
        <circle cx="-58" cy="80" r="9"/><circle cx="58" cy="80" r="9"/>
        {[-98,-20,20,98].map(cx=><rect className="xgb-leaf" key={cx} x={cx-8} y="111" width="16" height="16" rx="3"/>)}
      </g>
      <text className="xgb-tree-caption" y="148" textAnchor="middle">{["Initial tree","First correction","Next correction"][index]}</text>
    </g>
  </g>;
}

function GradientBridge({ x, index }: { x:number; index:number }) {
  return <g transform={`translate(${x} 0)`}>
    <g className="xgb-gradient xgb-stage" style={at(STAGE_TIMES[index] + .72)}>
      <text y="42" textAnchor="middle">LOSS GRADIENTS</text>
      <path className="xgb-gradient-line" pathLength="1" d="M-94 77 H94 M84 67 L94 77 L84 87"/>
      <g className="xgb-gradient-map" transform="translate(-33 60)">
        {Array.from({length:8},(_,i)=><rect key={i} x={i%4*18} y={Math.floor(i/4)*18} width="14" height="14" rx="2" opacity={((i+index*3)%5+3)/7}/>)}
      </g>
      <circle className="xgb-gradient-pulse" cx="-94" cy="77" r="5" />
      <text className="xgb-gradient-note" y="111" textAnchor="middle">Guide next tree</text>
    </g>
  </g>;
}

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" data-playing={active}>
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> GRADIENT BOOSTING</div>
        <h2 id="xgb-heading">XGBoost</h2>
        <p className="deck-subtitle">Learning from Previous Errors</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 14</span> / SEQUENTIAL IMPROVEMENT</div>
      <div className="xgb-training xgb-stage" style={at(.65)}>
        <strong>01 · TRAINING</strong><span>Each new tree fits loss gradients to improve the ensemble.</span>
      </div>
      <svg className="xgb-training-viz" viewBox="0 0 1296 156" role="img" aria-label="Three illustrative trees built in sequence; loss gradients guide each next tree">
        <TrainingTree index={0} x={190}/><GradientBridge index={0} x={419}/>
        <TrainingTree index={1} x={648}/><GradientBridge index={1} x={877}/>
        <TrainingTree index={2} x={1106}/>
      </svg>
      <div className="xgb-flow-label xgb-stage" style={at(5.1)}><strong>02 · PREDICTION</strong><span>Trained trees add scores for a new network flow.</span></div>
      <div className="xgb-flow" aria-label="Illustrative accumulated Portscan class score">
        <div className="xgb-gauge xgb-initial xgb-stage" style={at(5.4)}>
          <div className="xgb-gauge-label">EXAMPLE · PORTSCAN CLASS SCORE</div>
          <div className="xgb-score-track" style={markerStyle}>
            <div className="xgb-rail" aria-hidden="true"/>
            {CORRECTIONS.map((delta,i)=><span key={i} className="xgb-contribution xgb-stage" style={{...at(CONTRIBUTION_TIMES[i]),left:`${(pos(SCORE_STEPS[i])+pos(SCORE_STEPS[i+1]))/2}%`}}>ADD {signedScore(delta)}</span>)}
            {SCORE_STEPS.map((score,i)=><div className="xgb-score-point xgb-stage" key={i} style={{...at(SCORE_TIMES[i]),left:`${pos(score)}%`}}>
              <i aria-hidden="true"/><strong>{signedScore(score)}</strong>
            </div>)}
            <i className="xgb-score-marker" aria-hidden="true"/>
          </div>
        </div>
        <div className="xgb-result xgb-stage" style={at(9.05)}>
          <span className="xgb-kicker">FINAL CLASS</span>
          <strong className="xgb-class">{EXAMPLE_CLASS}</strong>
          <span className="xgb-result-score">BENIGN {signedScore(FINAL_SCORES.BENIGN)} · PORTSCAN {signedScore(FINAL_SCORES.PORTSCAN)}</span>
          <small>Highest class score</small>
        </div>
      </div>
      <div className="xgb-disclaimer xgb-stage" style={at(5.4)}>Toy two-class scores · not probabilities or actual X-IDS results.</div>
      <div className="xgb-comparisons">
        <div className="xgb-comparison xgb-stage" style={at(9.65)}><h3>Advantages</h3><p>Captures complex patterns; regularization helps control overfitting.</p></div>
        <div className="xgb-comparison xgb-stage" style={at(9.65)}><h3>Limitations</h3><p>Less interpretable; training and tuning can be costly.</p></div>
      </div>
      <div className="xgb-role xgb-stage" style={at(10.2)}><strong>ROLE IN X-IDS</strong><span>Deployed classifier · probabilities support confidence estimates.</span></div>
    </section>
  );
}
