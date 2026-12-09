import type { CSSProperties } from "react";
import { CORRECTIONS, SCORE_STEPS, EXAMPLE_CLASS, signedScore } from "./boostDemo";

const at = (seconds: number) => ({ "--xgb-at": `${seconds}s` }) as CSSProperties;
const STAGE_TIMES = [2.5, 4.05, 5.6] as const;
const SCORE_TIMES = [7.0, 8.15, 9.25, 10.35] as const;
const CONTRIBUTION_TIMES = [7.45, 8.55, 9.65] as const;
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
    </g>
  </g>;
}

function GradientBridge({ x, index }: { x:number; index:number }) {
  return <g transform={`translate(${x} 0)`}>
    <g className="xgb-gradient xgb-stage" style={at(STAGE_TIMES[index] + .72)}>
      <path className="xgb-gradient-line" pathLength="1" d="M-94 77 H94 M84 67 L94 77 L84 87"/>
      <g className="xgb-gradient-map" transform="translate(-33 60)">
        {Array.from({length:8},(_,i)=><rect key={i} x={i%4*18} y={Math.floor(i/4)*18} width="14" height="14" rx="2" opacity={((i+index*3)%5+3)/7}/>)}
      </g>
      <circle className="xgb-gradient-pulse" cx="-94" cy="77" r="5" />
    </g>
  </g>;
}

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" aria-describedby="xgb-description" data-playing={active}>
      <p id="xgb-description" className="xgb-sr-only">From Error to Detection. During training each new tree fits loss gradients to improve the ensemble. After training, a new network flow is evaluated using fixed tree scores. The toy Portscan raw score increases from minus 1.0 to minus 0.2, plus 0.4 and plus 1.0. The toy final class scores are Benign minus 1 and Portscan plus 1. These are not probabilities or actual X-IDS results. XGBoost is the deployed classifier; probabilities can support confidence estimates. Regularization can help control overfitting, and tuning can be costly.</p>
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> GRADIENT BOOSTING</div>
        <h2 id="xgb-heading">XGBoost</h2>
        <p className="deck-subtitle">Learning from Errors</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 14</span></div>
      <div className="xgb-training xgb-stage" style={at(.65)}>
        <strong>TRAINING</strong><span className="xgb-story-caption"><span className="xgb-caption-first">Learn from Errors</span><span className="xgb-caption-second">Improve Step by Step</span></span>
      </div>
      <svg className="xgb-training-viz" viewBox="0 0 1296 156" role="img" aria-label="Illustrative imperfect baseline followed by three sequentially fitted trees; loss gradients guide each next tree">
        <g className="xgb-baseline xgb-stage" style={at(1.05)} transform="translate(22 0)">
          
          {[0,1,2,3].map(i=><g key={i} transform={`translate(0 ${35+i*22})`}><rect width="13" height="13" rx="2"/><path d="M3 3L10 10M10 3L3 10"/></g>)}
          <text x="0" y="143">Errors</text>
          <path className="xgb-base-link" d="M36 76H77M69 69L77 76L69 83"/>
        </g>
        <TrainingTree index={0} x={190}/><GradientBridge index={0} x={419}/>
        <TrainingTree index={1} x={648}/><GradientBridge index={1} x={877}/>
        <TrainingTree index={2} x={1106}/>
      </svg>
      <div className="xgb-flow-label xgb-stage" style={at(6.55)}><strong>PREDICTION</strong><span className="xgb-live-label"><svg viewBox="0 0 42 15" aria-hidden="true"><path d="M0 8H8L12 2L18 13L24 4L28 8H42"/></svg> New Flow</span><span className="xgb-ready">Detect the Attack</span></div>
      <div className="xgb-flow" aria-label="Illustrative accumulated Portscan class score">
        <div className="xgb-gauge xgb-initial xgb-stage" style={at(7.0)}>
          <div className="xgb-gauge-label">Prediction Score</div>
          <div className="xgb-score-track" style={markerStyle}>
            <div className="xgb-rail" aria-hidden="true"/>
            <div className="xgb-zero" aria-hidden="true"><span>0</span></div>
            {CORRECTIONS.map((delta,i)=><i key={i} className="xgb-score-pulse" aria-hidden="true" style={{...at(CONTRIBUTION_TIMES[i]+.08),"--xgb-from":`${pos(SCORE_STEPS[i])}%`,"--xgb-to":`${pos(SCORE_STEPS[i+1])}%` } as CSSProperties}/>)}
            {CORRECTIONS.map((delta,i)=><span key={i} className="xgb-contribution xgb-stage" style={{...at(CONTRIBUTION_TIMES[i]),left:`${(pos(SCORE_STEPS[i])+pos(SCORE_STEPS[i+1]))/2}%`}}>{signedScore(delta)}</span>)}
            {SCORE_STEPS.map((score,i)=><div className="xgb-score-point xgb-stage" key={i} style={{...at(SCORE_TIMES[i]),left:`${pos(score)}%`}}>
              <i aria-hidden="true"/><strong>{signedScore(score)}</strong>
            </div>)}
            <i className="xgb-score-marker" aria-hidden="true"/>
          </div>
        </div>
        <div className="xgb-result xgb-stage" style={at(10.65)}>
          <span className="xgb-kicker">DETECTED</span>
          <strong className="xgb-class">{EXAMPLE_CLASS}</strong>
        </div>
      </div>
      <div className="xgb-disclaimer xgb-stage" style={at(7.0)}>Illustrative scores only · not real results or probabilities.</div>
      <div className="xgb-comparisons">
        <div className="xgb-comparison xgb-stage" style={at(11.25)}><h3>Advantages</h3><p>Learns complex patterns</p></div>
        <div className="xgb-comparison xgb-stage" style={at(11.25)}><h3>Limitations</h3><p>Harder to interpret</p></div>
      </div>
      <div className="xgb-role xgb-stage" style={at(11.8)}><strong>X-IDS Deployed Model</strong></div>
    </section>
  );
}
