import type { CSSProperties } from "react";
import { CORRECTIONS, SCORE_STEPS, EXAMPLE_CLASS, signedScore } from "./boostDemo";

const at = (seconds: number) => ({ "--xgb-at": `${seconds}s` }) as CSSProperties;
const STAGE_TIMES = [2.5, 4.05, 5.6] as const;
const PREDICTION_AT = 6.55;
const SCORE_TIMES = [7.0, 8.15, 9.25, 10.35] as const;
// A single inference clock drives tree illumination, connection and score travel.
const CONTRIBUTION_TIMES = [7.45, 8.55, 9.65] as const;
const TREE_X = [350, 648, 946] as const;
const RAIL_L = 218, RAIL_R = 1078, RAIL_Y = 238;
const pos = (score: number) => RAIL_L + (score + 10) / 20 * (RAIL_R - RAIL_L);
const markerStyle = Object.fromEntries(SCORE_STEPS.map((score, i) => [`--xgb-p${i}`, `${pos(score)}px`])) as CSSProperties;

function TrainingTree({ index, x }: { index: number; x: number }) {
  return <g transform={`translate(${x} 0)`}>
    <g className="xgb-tree-card xgb-stage" style={{...at(STAGE_TIMES[index]),"--xgb-predict-at":`${CONTRIBUTION_TIMES[index]}s`} as CSSProperties}>
      <text className="xgb-tree-label" y="20" textAnchor="middle">TREE 0{index + 1}</text>
      <g className="xgb-tree-glyph">
        <path className="xgb-branch" pathLength="1" d="M0 44 L-48 77 L-79 111 M-48 77 L-18 111 M0 44 L48 77 L18 111 M48 77 L79 111"/>
        <circle className="xgb-root" cy="44" r="12"/>
        <circle cx="-48" cy="77" r="9"/><circle cx="48" cy="77" r="9"/>
        {[-79,-18,18,79].map((cx,i)=><circle className={`xgb-leaf xgb-leaf-${i%2}`} key={cx} cx={cx} cy="111" r="8"/>)}
      </g>
    </g>
    <g className="xgb-contribution xgb-stage" data-step={index+1} style={at(CONTRIBUTION_TIMES[index])}>
      <rect x="-37" y="130" width="74" height="29" rx="8"/>
      <text y="151" textAnchor="middle">{signedScore(CORRECTIONS[index])}</text>
    </g>
  </g>;
}

function GradientBridge({ x, index }: { x:number; index:number }) {
  return <g transform={`translate(${x} 0)`}>
    <g className="xgb-gradient xgb-stage" style={at(STAGE_TIMES[index] + .72)}>
      <path className="xgb-gradient-line" pathLength="1" d="M-44 77 H44 M34 67 L44 77 L34 87"/>
      <circle className="xgb-gradient-pulse" cx="-44" cy="77" r="5" />
    </g>
  </g>;
}

export function XGBoostSlide({ active }: { active: boolean }) {
  return (
    <section className="xgb-slide" aria-labelledby="xgb-heading" aria-describedby="xgb-description" data-playing={active}>
      <p id="xgb-description" className="xgb-sr-only">From Error to Detection. During training each new tree fits loss gradients to improve the ensemble. After training, a new network flow is evaluated using fixed tree scores. Each already-trained tree lights up as its contribution is added to the illustrative Portscan raw score: minus 1.0, minus 0.2, plus 0.4, plus 1.0. This example is not probabilities or actual X-IDS results; contributions need not always be positive. The toy final class scores are Benign minus 1 and Portscan plus 1. XGBoost is the integrated classifier. The CSV application uses model probabilities to report confidence.</p>
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> GRADIENT BOOSTING</div>
        <h2 id="xgb-heading">XGBoost</h2>
        <p className="deck-subtitle">Learning from Errors</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 14</span></div>
      <div className="xgb-training xgb-stage" style={at(.65)}>
        <strong className="xgb-phase-title" aria-hidden="true" style={at(PREDICTION_AT)}>
          <span className="xgb-phase-training">TRAINING</span>
          <span className="xgb-phase-prediction">PREDICTION</span>
        </strong>
        <span className="xgb-story-caption"><span className="xgb-caption-first">Learn from Errors</span><span className="xgb-caption-second">Improve Step by Step</span><span className="xgb-caption-third">Detect the Attack</span></span>
      </div>
      <svg className="xgb-training-viz" viewBox="0 0 1296 286" role="img" aria-label="Three trained trees are reused for prediction. Each tree illuminates and sends its contribution to the shared score rail.">
        <g className="xgb-baseline xgb-stage" style={at(1.05)}>
          {[0,1,2,3,4,5,6,7].map(i=><g className={[2,4,7].includes(i)?"xgb-error":"xgb-correct"} key={i} transform={`translate(${74+i%4*35} ${44+Math.floor(i/4)*34})`}><circle r="11"/><path d={[2,4,7].includes(i)?"M-4 -4L4 4M4 -4L-4 4":"M-5 0L-1 4L6 -4"}/></g>)}
          <text x="126" y="114" textAnchor="middle">Initial Errors</text>
          <path className="xgb-base-link" d="M205 77H248M238 67L248 77L238 87"/>
        </g>
        <TrainingTree index={0} x={TREE_X[0]}/><GradientBridge index={0} x={499}/>
        <TrainingTree index={1} x={TREE_X[1]}/><GradientBridge index={1} x={797}/>
        <TrainingTree index={2} x={TREE_X[2]}/>
        <g className="xgb-flow-label xgb-stage" style={at(PREDICTION_AT)}>
          <text x="65" y="186" className="xgb-phase-label">PREDICTION</text>
          <path className="xgb-input-wave" d="M65 209H84L91 196L100 220L110 201L118 209H144"/>
          <text x="65" y="241" className="xgb-live-label">New Flow</text>
        </g>
        <g className="xgb-flow" aria-label="Illustrative accumulated Portscan class score">
          {CORRECTIONS.map((_,i)=><path key={i} className="xgb-score-pulse" data-step={i+1} pathLength="1" style={at(CONTRIBUTION_TIMES[i])} d={`M${TREE_X[i]} 160 C${TREE_X[i]} 200 ${pos(SCORE_STEPS[i+1])} 193 ${pos(SCORE_STEPS[i+1])} ${RAIL_Y}`}/>)}
          <g className="xgb-gauge xgb-initial xgb-stage" style={at(7.0)}>
            <text className="xgb-gauge-label" x="648" y="207" textAnchor="middle">Prediction Score</text>
            <rect className="xgb-rail-back" x={RAIL_L-12} y={RAIL_Y-8} width={RAIL_R-RAIL_L+24} height="16" rx="8"/>
            <line className="xgb-rail" x1={RAIL_L} x2={RAIL_R} y1={RAIL_Y} y2={RAIL_Y}/>
            <g className="xgb-zero"><line x1="648" x2="648" y1="225" y2="250"/><text x="648" y="275" textAnchor="middle">0</text></g>
            <g className="xgb-score-track" style={markerStyle}>
              <line className="xgb-rail-fill" x1={RAIL_L} x2={RAIL_R} y1={RAIL_Y} y2={RAIL_Y} pathLength="1"/>
              {SCORE_STEPS.map((score,i)=><g className="xgb-score-point xgb-stage" key={i} style={at(SCORE_TIMES[i])} transform={`translate(${pos(score)} 0)`}>
                <circle cy={RAIL_Y} r="5"/><text y="275" textAnchor="middle">{signedScore(score)}</text>
              </g>)}
              <circle className="xgb-score-marker" cx="0" cy={RAIL_Y} r="10"/>
            </g>
          </g>
        </g>
      </svg>
      <div className="xgb-comparisons">
        <div className="xgb-comparison xgb-stage" style={at(11.25)}><h3>Advantages</h3><p>Learns complex patterns</p></div>
        <div className="xgb-result xgb-stage" style={at(10.65)}><span className="xgb-kicker">DETECTED</span><strong className="xgb-class">{EXAMPLE_CLASS}</strong></div>
        <div className="xgb-comparison xgb-stage" style={at(11.25)}><h3>Limitations</h3><p>Harder to interpret</p></div>
      </div>
      <div className="xgb-disclaimer xgb-stage" style={at(7.0)}>Illustrative scores only · not real results or probabilities.</div>
      <div className="xgb-role xgb-stage" style={at(11.8)}><strong>X-IDS Integrated Model</strong></div>
    </section>
  );
}
