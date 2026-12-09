/* ═══ Slide 14 — XGBoost "From Error to Detection" cinematic story ═════
   Five-scene animated narrative:
   Scene 01: Initial prediction with error visualization
   Scene 02: Gradient signals traveling to next tree
   Scene 03: Sequential tree building with improvement
   Scene 04: Training → Prediction transition, MODEL READY
   Scene 05: Live detection with continuous score indicator

   Layout: Large central visualization (18-70% height), no overlaps,
   footer clearance on all viewports. Continuous animated score indicator
   with smooth marker travel. Zero reference visible.

   Geometry in shared 1440×810 frame. All teaching copy in HTML overlays. */

import { CSSProperties } from "react";
import { BOOST_STEPS, INITIAL_SCORE, XGB_TIMING } from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* ── Design space ─────────────────────────────────────────────────── */
const STAGE_L = 100;
const STAGE_R = 1340;
const STAGE_W = STAGE_R - STAGE_L;

/* Scene 01: Error matrix (top-left) */
const ERROR_X = 200;
const ERROR_Y = 240;
const ERROR_W = 180;
const ERROR_H = 120;

/* Scene 02-03: Gradient signals and trees (center) */
const TREE_ZONE_L = 350;
const TREE_ZONE_R = 1100;
const TREE_Y = 320;
const TREE_SPACING = (TREE_ZONE_R - TREE_ZONE_L) / 3;
const TREE_XS = [TREE_ZONE_L, TREE_ZONE_L + TREE_SPACING, TREE_ZONE_L + TREE_SPACING * 2];

/* Scene 04: MODEL READY badge (center-top) */
const READY_X = STAGE_L + STAGE_W / 2;
const READY_Y = 180;

/* Scene 05: Score indicator rail (bottom) */
const RAIL_Y = 520;
const RAIL_L = 200;
const RAIL_R = 1240;
const RAIL_W = RAIL_R - RAIL_L;

/* Score → X mapping */
const SCORE_RANGE = 2.0; // -1.0 to +1.0
const scoreToX = (score: number) => RAIL_L + ((score + 1.0) / SCORE_RANGE) * RAIL_W;
const INITIAL_TICK_X = scoreToX(INITIAL_SCORE);
const TICK_XS = BOOST_STEPS.map(s => scoreToX(s.accumulated));

/* Scene 05: New flow entering (left) */
const NEW_FLOW_X = 140;
const NEW_FLOW_Y = RAIL_Y;

/* Scene 05: Final classification (right) */
const CLASS_X = 1200;
const CLASS_Y = RAIL_Y;

/* Tree geometry */
const TREE_H = 100;
const BRANCHES = [
  "M0 0 L-24 24 L-38 48",
  "M-24 24 L-10 48",
  "M0 0 L24 24 L38 48",
  "M24 24 L10 48",
  "M0 0 L0 30 L-16 48",
  "M0 30 L16 48",
];
const NODES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 8],
  [-24, 24, 6],
  [24, 24, 6],
  [0, 30, 5],
];
const LEAVES: ReadonlyArray<readonly [number, number]> = [
  [-38, 48],
  [-10, 48],
  [10, 48],
  [38, 48],
  [-16, 48],
  [16, 48],
];

/* Error matrix cells (4x3 grid with some highlighted as errors) */
const ERROR_CELLS = [
  { x: 0, y: 0, error: false },
  { x: 1, y: 0, error: true },
  { x: 2, y: 0, error: false },
  { x: 3, y: 0, error: false },
  { x: 0, y: 1, error: false },
  { x: 1, y: 1, error: false },
  { x: 2, y: 1, error: true },
  { x: 3, y: 1, error: true },
  { x: 0, y: 2, error: false },
  { x: 1, y: 2, error: false },
  { x: 2, y: 2, error: false },
  { x: 3, y: 2, error: false },
];

function BoostTree({ stepIndex, x }: { stepIndex: number; x: number }) {
  const t = XGB_TIMING;
  const treeAt = [t.tree1, t.tree2, t.tree3][stepIndex];
  const branchAt = [t.tree1Branches, t.tree2Branches, t.tree3Branches][stepIndex];
  const nodeAt = [t.tree1Nodes, t.tree2Nodes, t.tree3Nodes][stepIndex];
  const contribAt = [t.tree1Contribution, t.tree2Contribution, t.tree3Contribution][stepIndex];
  const step = BOOST_STEPS[stepIndex];
  const label = `T${String(stepIndex + 1).padStart(2, "0")}`;

  /* Inference timing — sequential illumination synced to marker travel */
  const inferenceTimes = [t.markerStep1 - 0.3, t.markerStep2 - 0.3, t.markerStep3 - 0.3];

  return (
    <g transform={`translate(${x} ${TREE_Y})`}>
      {/* Stem */}
      <path
        className="xgb-stem"
        d={`M0 -30 V0`}
        pathLength={1}
        style={at(treeAt)}
      />

      {/* Sequential pulse from left */}
      {stepIndex > 0 && (
        <path
          className="xgb-pulse-line"
          d={`M${-TREE_SPACING * 0.5} 0 H${-16}`}
          pathLength={1}
          style={at([0, t.gradient1to2, t.gradient2to3][stepIndex])}
        />
      )}

      {/* Tree */}
      <g className="xgb-tree" style={at(treeAt)}>
        {BRANCHES.map((d) => (
          <path
            key={d}
            className="xgb-branch"
            d={d}
            pathLength={1}
            style={at(branchAt)}
          />
        ))}
        {NODES.map(([cx, cy, r], i) => (
          <circle
            key={`n${i}`}
            className="xgb-node"
            cx={cx}
            cy={cy}
            r={r}
            style={at(nodeAt + i * 0.03)}
          />
        ))}
        {LEAVES.map(([cx, cy], i) => (
          <circle
            key={`l${i}`}
            className="xgb-leaf"
            cx={cx}
            cy={cy}
            r={4}
            style={at(nodeAt + 0.12 + i * 0.015)}
          />
        ))}
      </g>

      {/* Inference illumination overlay — glows during inference phase */}
      <g className="xgb-tree-inference" style={at(inferenceTimes[stepIndex])}>
        {BRANCHES.map((d) => (
          <path
            key={`inf-${d}`}
            d={d}
            strokeWidth={3}
            stroke="#f59e42"
            fill="none"
            opacity={0.8}
          />
        ))}
      </g>

      {/* Label */}
      <text className="xgb-tree-label" x={0} y={TREE_H - 20} textAnchor="middle" style={at(treeAt)}>
        {label}
      </text>

      {/* Contribution badge */}
      <g className="xgb-contrib" style={at(contribAt)}>
        <rect x={-30} y={-32} width={60} height={18} rx={9} />
        <text x={0} y={-19} textAnchor="middle">
          +{step.contribution.toFixed(1)}
        </text>
      </g>
    </g>
  );
}

export function XGBoostViz() {
  const t = XGB_TIMING;
  return (
    <svg
      className="xgb-viz"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="xgb-route-glow" gradientUnits="userSpaceOnUse" x1={STAGE_L} y1={0} x2={STAGE_R} y2={0}>
          <stop offset="0" stopColor="#f59e42" />
          <stop offset="0.5" stopColor="#4bdcf5" />
          <stop offset="1" stopColor="#5fa8ff" />
        </linearGradient>
        <radialGradient id="xgb-aura-grad">
          <stop offset="0" stopColor="#4bdcf5" stopOpacity="0.12" />
          <stop offset="0.6" stopColor="#3f6fd8" stopOpacity="0.05" />
          <stop offset="1" stopColor="#0a1a33" stopOpacity="0" />
        </radialGradient>
        <filter id="xgb-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background aura */}
      <ellipse className="xgb-aura" cx={720} cy={400} rx={500} ry={200} fill="url(#xgb-aura-grad)" />

      {/* ═══ Scene 01: Initial Prediction with Error Matrix ═══ */}
      <g className="xgb-scene01" style={at(t.scene01Start)}>
        {/* Title for error matrix */}
        <text className="xgb-scene-label" x={ERROR_X} y={ERROR_Y - 30} textAnchor="middle">
          INITIAL PREDICTIONS
        </text>

        {/* Error matrix (4x3 grid) */}
        {ERROR_CELLS.map((cell, i) => {
          const cellW = ERROR_W / 4;
          const cellH = ERROR_H / 3;
          const cx = ERROR_X - ERROR_W / 2 + cell.x * cellW + cellW / 2;
          const cy = ERROR_Y + cell.y * cellH + cellH / 2;
          return (
            <g key={i} className="xgb-error-cell" style={at(t.errorMatrix + i * 0.05)}>
              <rect
                x={cx - cellW / 2 + 2}
                y={cy - cellH / 2 + 2}
                width={cellW - 4}
                height={cellH - 4}
                rx={3}
                className={cell.error ? "xgb-error" : "xgb-correct"}
              />
              {cell.error && (
                <text className="xgb-error-mark" x={cx} y={cy + 4} textAnchor="middle" style={at(t.errorHighlight)}>
                  ✗
                </text>
              )}
            </g>
          );
        })}

        {/* Error summary */}
        <text className="xgb-error-summary" x={ERROR_X} y={ERROR_Y + ERROR_H + 20} textAnchor="middle" style={at(t.errorHighlight)}>
          3 misclassified samples
        </text>
      </g>

      {/* ═══ Scene 02: Gradient Signals ═══ */}
      <g className="xgb-scene02" style={at(t.scene02Start)}>
        {/* Gradient signal arrows from error matrix to first tree */}
        <path
          className="xgb-gradient-arrow"
          d={`M${ERROR_X + ERROR_W / 2} ${ERROR_Y + ERROR_H / 2} Q${(ERROR_X + TREE_XS[0]) / 2} ${ERROR_Y + 40} ${TREE_XS[0]} ${TREE_Y}`}
          pathLength={1}
          style={at(t.gradientSignal1)}
        />
        <path
          className="xgb-gradient-arrow"
          d={`M${ERROR_X + ERROR_W / 2} ${ERROR_Y + ERROR_H / 2} Q${(ERROR_X + TREE_XS[0]) / 2} ${ERROR_Y + 60} ${TREE_XS[0]} ${TREE_Y + 20}`}
          pathLength={1}
          style={at(t.gradientSignal2)}
        />

        {/* Gradient label */}
        <text className="xgb-gradient-label" x={(ERROR_X + TREE_XS[0]) / 2} y={ERROR_Y + 20} textAnchor="middle" style={at(t.gradientSignal1)}>
          LOSS GRADIENT
        </text>
      </g>

      {/* ═══ Scene 03: Sequential Tree Building ═══ */}
      {/* Connectors between trees */}
      <path
        className="xgb-connector"
        d={`M${TREE_XS[0] + 40} ${TREE_Y} H${TREE_XS[1] - 40}`}
        pathLength={1}
        style={at(t.gradient1to2)}
      />
      <path
        className="xgb-connector"
        d={`M${TREE_XS[1] + 40} ${TREE_Y} H${TREE_XS[2] - 40}`}
        pathLength={1}
        style={at(t.gradient2to3)}
      />

      {/* Arrows */}
      {[
        { to: TREE_XS[1] - 40, atTime: t.gradient1to2 },
        { to: TREE_XS[2] - 40, atTime: t.gradient2to3 },
      ].map((arrow, i) => (
        <polygon
          key={`arrow${i}`}
          className="xgb-arrow"
          points={`${arrow.to - 2},${TREE_Y - 3} ${arrow.to + 4},${TREE_Y} ${arrow.to - 2},${TREE_Y + 3}`}
          style={at(arrow.atTime)}
        />
      ))}

      {/* Three sequential trees */}
      {TREE_XS.map((tx, i) => (
        <BoostTree key={i} stepIndex={i} x={tx} />
      ))}

      {/* ═══ Scene 04: MODEL READY Transition ═══ */}
      <g className="xgb-scene04" style={at(t.scene04Start)}>
        {/* MODEL READY badge */}
        <g className="xgb-model-ready" style={at(t.modelReady)}>
          <rect x={READY_X - 80} y={READY_Y - 15} width={160} height={30} rx={15} />
          <text x={READY_X} y={READY_Y + 5} textAnchor="middle">
            MODEL READY
          </text>
        </g>

        {/* New flow entering from left */}
        <g className="xgb-new-flow" style={at(t.newFlow)}>
          <circle cx={NEW_FLOW_X} cy={NEW_FLOW_Y} r={8} />
          <text className="xgb-flow-label" x={NEW_FLOW_X} y={NEW_FLOW_Y - 20} textAnchor="middle">
            NEW FLOW
          </text>
          <path
            className="xgb-flow-path"
            d={`M${NEW_FLOW_X + 10} ${NEW_FLOW_Y} H${RAIL_L}`}
            pathLength={1}
            style={at(t.newFlow + 0.2)}
          />
        </g>
      </g>

      {/* ═══ Scene 05: Score Indicator and Classification ═══ */}
      <g className="xgb-scene05" style={at(t.scoreIndicator)}>
        {/* Score indicator rail */}
        <rect
          className="xgb-rail-bar"
          x={RAIL_L}
          y={RAIL_Y - 3}
          width={RAIL_W}
          height={6}
          rx={3}
          style={at(t.scoreIndicator)}
        />

        {/* Zero line */}
        <line
          className="xgb-zero-line"
          x1={scoreToX(0)}
          y1={RAIL_Y - 12}
          x2={scoreToX(0)}
          y2={RAIL_Y + 12}
          style={at(t.scoreIndicator)}
        />
        <text className="xgb-zero-label" x={scoreToX(0)} y={RAIL_Y + 24} textAnchor="middle" style={at(t.scoreIndicator)}>
          0
        </text>

        {/* Initial score tick */}
        <g className="xgb-tick-mark" style={at(t.markerInitial)}>
          <line x1={INITIAL_TICK_X} y1={RAIL_Y - 10} x2={INITIAL_TICK_X} y2={RAIL_Y + 10} />
          <text className="xgb-tick-label" x={INITIAL_TICK_X} y={RAIL_Y + 24} textAnchor="middle">
            {INITIAL_SCORE.toFixed(1)}
          </text>
        </g>

        {/* Accumulated score ticks */}
        {BOOST_STEPS.map((step, i) => {
          const tickAt = [t.markerStep1, t.markerStep2, t.markerStep3][i];
          return (
            <g key={`tick${i}`} className="xgb-tick-mark" style={at(tickAt)}>
              <line x1={TICK_XS[i]} y1={RAIL_Y - 10} x2={TICK_XS[i]} y2={RAIL_Y + 10} />
              <text className="xgb-tick-label" x={TICK_XS[i]} y={RAIL_Y + 24} textAnchor="middle">
                {step.accumulated >= 0 ? "+" : ""}{step.accumulated.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Single continuously moving score marker — CSS-driven, synced to inference */}
        <g className="xgb-marker-travel" style={at(t.markerInitial)}>
          <circle className="xgb-score-marker" cx={INITIAL_TICK_X} cy={RAIL_Y} r={6} />
        </g>

        {/* Rail segments */}
        <line className="xgb-rail-segment" x1={INITIAL_TICK_X} y1={RAIL_Y} x2={TICK_XS[0]} y2={RAIL_Y} pathLength={1} style={at(t.markerStep1)} />
        <line className="xgb-rail-segment" x1={TICK_XS[0]} y1={RAIL_Y} x2={TICK_XS[1]} y2={RAIL_Y} pathLength={1} style={at(t.markerStep2)} />
        <line className="xgb-rail-segment" x1={TICK_XS[1]} y1={RAIL_Y} x2={TICK_XS[2]} y2={RAIL_Y} pathLength={1} style={at(t.markerStep3)} />

        {/* Contribution paths: tree → rail during inference (glowing, synchronized) */}
        {TICK_XS.map((tickX, i) => {
          const contribPathTimes = [t.markerStep1 - 0.2, t.markerStep2 - 0.2, t.markerStep3 - 0.2];
          return (
            <path
              key={`contrib-${i}`}
              className="xgb-contrib-path"
              d={`M${TREE_XS[i]} ${TREE_Y + 50} C${TREE_XS[i]} ${TREE_Y + 80}, ${tickX} ${RAIL_Y - 40}, ${tickX} ${RAIL_Y}`}
              pathLength={1}
              style={at(contribPathTimes[i])}
            />
          );
        })}

        {/* Final classification */}
        <g className="xgb-classification" style={at(t.classification)}>
          <circle cx={CLASS_X} cy={CLASS_Y} r={12} filter="url(#xgb-glow)" />
          <text className="xgb-class-label" x={CLASS_X} y={CLASS_Y - 25} textAnchor="middle">
            PREDICTED
          </text>
          <text className="xgb-class-value" x={CLASS_X} y={CLASS_Y + 5} textAnchor="middle">
            PORTSCAN
          </text>
        </g>
      </g>
    </svg>
  );
}
