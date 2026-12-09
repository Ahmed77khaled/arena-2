/* ═══ Slide 14 — XGBoost cinematic stage (pure SVG geometry) ═══════════
   Corrected layout: sequential boosting trees with a continuous animated
   score indicator rail, TRAINING/INFERENCE section labels, and proper
   vertical clearance.

   The score indicator replaces the former discrete HTML score cards.
   A horizontal bar with tick marks at each accumulated score and a
   marker that "travels" along the rail as each tree contributes.

   Geometry is in the shared 1440×810 frame. All teaching copy lives in
   accessible HTML overlays (see XGBoostSlide); this figure stays
   decorative (aria-hidden). */

import { CSSProperties } from "react";
import { BOOST_STEPS, INITIAL_SCORE, XGB_TIMING } from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* ── Design space ─────────────────────────────────────────────────────── */
const BUS_Y = 290;

/** Three tree columns — left 66% of the frame to leave room for the rail */
const TREE_ZONE_L = 260;
const TREE_ZONE_R = 900;
const COL_W = (TREE_ZONE_R - TREE_ZONE_L) / 3;
const TREE_XS = [TREE_ZONE_L + COL_W * 0.5, TREE_ZONE_L + COL_W * 1.5, TREE_ZONE_L + COL_W * 2.5];

const INITIAL_X = 160;
const ROOT_Y = 320;

/* Score indicator rail — below the trees, spanning the tree zone */
const RAIL_Y = 510;
const RAIL_L = 140;
const RAIL_R = 920;

/* Score → X mapping: -1.0 at RAIL_L, +1.0 at RAIL_R */
const SCORE_RANGE = 2.0;
const scoreToX = (score: number) => RAIL_L + ((score + 1.0) / SCORE_RANGE) * (RAIL_R - RAIL_L);
const INITIAL_TICK_X = scoreToX(INITIAL_SCORE);
const TICK_XS = BOOST_STEPS.map(s => scoreToX(s.accumulated));

/* Tree geometry */
const BRANCHES = [
  "M0 0 L-28 28 L-44 56",
  "M-28 28 L-12 56",
  "M0 0 L28 28 L44 56",
  "M28 28 L12 56",
  "M0 0 L0 34 L-18 56",
  "M0 34 L18 56",
];
const NODES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 10],
  [-28, 28, 7],
  [28, 28, 7],
  [0, 34, 6],
];
const LEAVES: ReadonlyArray<readonly [number, number]> = [
  [-44, 56],
  [-12, 56],
  [12, 56],
  [44, 56],
  [-18, 56],
  [18, 56],
];

function BoostTree({
  stepIndex,
  x,
}: {
  stepIndex: number;
  x: number;
}) {
  const t = XGB_TIMING;
  const treeAt = [t.tree1, t.tree2, t.tree3][stepIndex];
  const branchAt = [t.tree1Branches, t.tree2Branches, t.tree3Branches][stepIndex];
  const nodeAt = [t.tree1Nodes, t.tree2Nodes, t.tree3Nodes][stepIndex];
  const contribAt = [t.tree1Contribution, t.tree2Contribution, t.tree3Contribution][stepIndex];
  const step = BOOST_STEPS[stepIndex];
  const label = `T${String(stepIndex + 1).padStart(2, "0")}`;

  return (
    <g transform={`translate(${x} ${ROOT_Y})`}>
      {/* Stem connects to the bus */}
      <path
        className="xgb-stem"
        d={`M0 ${BUS_Y - ROOT_Y} V0`}
        pathLength={1}
        style={at(treeAt)}
      />

      {/* Sequential dependency: receives pulse from left */}
      {stepIndex > 0 && (
        <>
          <path
            className="xgb-pulse-line"
            d={`M${-COL_W * 0.6} 0 H${-18}`}
            pathLength={1}
            style={at([0, t.pulse1to2, t.pulse2to3][stepIndex])}
          />
        </>
      )}

      {/* The tree itself */}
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
            style={at(nodeAt + i * 0.04)}
          />
        ))}
        {LEAVES.map(([cx, cy], i) => (
          <circle
            key={`l${i}`}
            className="xgb-leaf"
            cx={cx}
            cy={cy}
            r={4.5}
            style={at(nodeAt + 0.15 + i * 0.02)}
          />
        ))}
      </g>

      {/* Tree label below */}
      <text className="xgb-tree-label" x={0} y={76} textAnchor="middle" style={at(treeAt)}>
        {label}
      </text>

      {/* Contribution badge above the tree */}
      <g className="xgb-contrib" style={at(contribAt)}>
        <rect x={-34} y={-36} width={68} height={20} rx={10} />
        <text x={0} y={-22} textAnchor="middle">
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
        <linearGradient
          id="xgb-route-glow"
          gradientUnits="userSpaceOnUse"
          x1={INITIAL_X}
          y1={0}
          x2={TREE_XS[2]}
          y2={0}
        >
          <stop offset="0" stopColor="#f59e42" />
          <stop offset="0.5" stopColor="#4bdcf5" />
          <stop offset="1" stopColor="#5fa8ff" />
        </linearGradient>
        <radialGradient id="xgb-aura-grad">
          <stop offset="0" stopColor="#f59e42" stopOpacity="0.12" />
          <stop offset="0.5" stopColor="#3f6fd8" stopOpacity="0.06" />
          <stop offset="1" stopColor="#0a1a33" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft canopy halo */}
      <ellipse
        className="xgb-aura"
        cx={530}
        cy={340}
        rx={460}
        ry={110}
        fill="url(#xgb-aura-grad)"
      />

      {/* ── TRAINING section label ── */}
      <text className="xgb-section-label" x={530} y={180} textAnchor="middle" style={at(t.busIn)}>
        TRAINING — SEQUENTIAL TREE CONSTRUCTION
      </text>
      <line
        className="xgb-section-line"
        x1={140}
        y1={190}
        x2={920}
        y2={190}
        style={at(t.busIn)}
      />

      {/* ── Bus and incoming flow ── */}
      <text className="xgb-flow-label" x={INITIAL_X - 40} y={BUS_Y - 10} style={at(t.busIn)}>
        NETWORK FLOW
      </text>
      <path
        className="xgb-bus"
        d={`M${INITIAL_X - 40} ${BUS_Y} H${TREE_XS[2] + 60}`}
        pathLength={1}
        style={at(t.busIn)}
      />

      {/* ── Initial score box ── */}
      <g className="xgb-initial" style={at(t.initialScore)}>
        <rect
          x={INITIAL_X - 42}
          y={BUS_Y + 8}
          width={84}
          height={42}
          rx={8}
        />
        <text className="xgb-initial-label" x={INITIAL_X} y={BUS_Y + 24} textAnchor="middle">
          INITIAL
        </text>
        <text className="xgb-initial-score" x={INITIAL_X} y={BUS_Y + 40} textAnchor="middle">
          {INITIAL_SCORE.toFixed(1)}
        </text>
      </g>

      {/* ── Connectors ── */}
      <path
        className="xgb-connector"
        d={`M${INITIAL_X + 42} ${BUS_Y} H${TREE_XS[0] - 44}`}
        pathLength={1}
        style={at(t.tree1)}
      />
      <path
        className="xgb-connector"
        d={`M${TREE_XS[0] + 44} ${BUS_Y} H${TREE_XS[1] - 44}`}
        pathLength={1}
        style={at(t.pulse1to2)}
      />
      <path
        className="xgb-connector"
        d={`M${TREE_XS[1] + 44} ${BUS_Y} H${TREE_XS[2] - 44}`}
        pathLength={1}
        style={at(t.pulse2to3)}
      />

      {/* ── Sequential flow arrows ── */}
      {[
        { to: TREE_XS[0] - 44, atTime: t.tree1 },
        { to: TREE_XS[1] - 44, atTime: t.pulse1to2 },
        { to: TREE_XS[2] - 44, atTime: t.pulse2to3 },
      ].map((arrow, i) => (
        <polygon
          key={`arrow${i}`}
          className="xgb-arrow"
          points={`${arrow.to - 2},${BUS_Y - 4} ${arrow.to + 5},${BUS_Y} ${arrow.to - 2},${BUS_Y + 4}`}
          style={at(arrow.atTime)}
        />
      ))}

      {/* ── Three sequential boosting trees ── */}
      {TREE_XS.map((tx, i) => (
        <BoostTree key={i} stepIndex={i} x={tx} />
      ))}

      {/* ── INFERENCE section label ── */}
      <text className="xgb-section-label" x={530} y={RAIL_Y - 36} textAnchor="middle" style={at(t.initialScore)}>
        INFERENCE — ADDITIVE SCORE RAIL
      </text>
      <line
        className="xgb-section-line"
        x1={140}
        y1={RAIL_Y - 26}
        x2={920}
        y2={RAIL_Y - 26}
        style={at(t.initialScore)}
      />

      {/* ── Score indicator rail ── */}
      {/* Rail background bar */}
      <rect
        className="xgb-rail-bar"
        x={RAIL_L}
        y={RAIL_Y - 3}
        width={RAIL_R - RAIL_L}
        height={6}
        rx={3}
        style={at(t.initialScore)}
      />

      {/* Zero line */}
      <line
        className="xgb-zero-line"
        x1={scoreToX(0)}
        y1={RAIL_Y - 12}
        x2={scoreToX(0)}
        y2={RAIL_Y + 12}
        style={at(t.initialScore)}
      />
      <text className="xgb-zero-label" x={scoreToX(0)} y={RAIL_Y + 24} textAnchor="middle" style={at(t.initialScore)}>
        0
      </text>

      {/* Initial score tick */}
      <g className="xgb-tick-mark" style={at(t.initialScore)}>
        <line x1={INITIAL_TICK_X} y1={RAIL_Y - 10} x2={INITIAL_TICK_X} y2={RAIL_Y + 10} />
        <text className="xgb-tick-label" x={INITIAL_TICK_X} y={RAIL_Y + 24} textAnchor="middle">
          {INITIAL_SCORE.toFixed(1)}
        </text>
      </g>

      {/* Accumulated score ticks — appear as each tree contributes */}
      {BOOST_STEPS.map((step, i) => {
        const tickAt = [t.tree1Accumulated, t.tree2Accumulated, t.tree3Accumulated][i];
        return (
          <g key={`tick${i}`} className="xgb-tick-mark" style={at(tickAt)}>
            <line x1={TICK_XS[i]} y1={RAIL_Y - 10} x2={TICK_XS[i]} y2={RAIL_Y + 10} />
            <text className="xgb-tick-label" x={TICK_XS[i]} y={RAIL_Y + 24} textAnchor="middle">
              {step.accumulated >= 0 ? "+" : ""}{step.accumulated.toFixed(1)}
            </text>
          </g>
        );
      })}

      {/* ── Animated score marker — appears at initial, then hops to each step ── */}
      {/* Initial position marker */}
      <circle
        className="xgb-score-marker"
        cx={INITIAL_TICK_X}
        cy={RAIL_Y}
        r={6}
        style={at(t.initialScore)}
      />

      {/* Step 1 marker — appears at T1 accumulated position */}
      <circle
        className="xgb-score-marker xgb-marker-step"
        cx={TICK_XS[0]}
        cy={RAIL_Y}
        r={6}
        style={at(t.tree1Accumulated)}
      />
      {/* Step 2 marker */}
      <circle
        className="xgb-score-marker xgb-marker-step"
        cx={TICK_XS[1]}
        cy={RAIL_Y}
        r={6}
        style={at(t.tree2Accumulated)}
      />
      {/* Step 3 marker — final */}
      <circle
        className="xgb-score-marker xgb-marker-final"
        cx={TICK_XS[2]}
        cy={RAIL_Y}
        r={7}
        style={at(t.tree3Accumulated)}
      />

      {/* Connecting segments that light up between ticks */}
      <line
        className="xgb-rail-segment"
        x1={INITIAL_TICK_X}
        y1={RAIL_Y}
        x2={TICK_XS[0]}
        y2={RAIL_Y}
        pathLength={1}
        style={at(t.tree1Accumulated)}
      />
      <line
        className="xgb-rail-segment"
        x1={TICK_XS[0]}
        y1={RAIL_Y}
        x2={TICK_XS[1]}
        y2={RAIL_Y}
        pathLength={1}
        style={at(t.tree2Accumulated)}
      />
      <line
        className="xgb-rail-segment"
        x1={TICK_XS[1]}
        y1={RAIL_Y}
        x2={TICK_XS[2]}
        y2={RAIL_Y}
        pathLength={1}
        style={at(t.tree3Accumulated)}
      />
    </svg>
  );
}
