/* ═══ Slide 14 — XGBoost cinematic stage (pure SVG geometry) ═══════════
   A sequential boosting visualisation: a network flow feeds an initial
   score, then three trees build one after another along a horizontal
   pathway. Each tree receives a directional energy pulse from its
   predecessor, grows its branches, contributes a correction score, and
   updates the accumulated running total. After all three contributions
   the final classification result appears.

   Geometry is in the shared 1440×810 frame. All teaching copy lives in
   accessible HTML overlays (see XGBoostSlide); this figure stays
   decorative (aria-hidden).

   Visual metaphor:
   - Horizontal pipeline from left to right.
   - Sequential dependency: each tree builds only after receiving a pulse.
   - Energy flows accumulate — unlike RF's parallel voting. */

import { CSSProperties } from "react";
import { BOOST_STEPS, INITIAL_SCORE, XGB_TIMING } from "./xgBoostDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* ── Design space ─────────────────────────────────────────────────────── */
const STAGE_L = 120;
const STAGE_R = 1320;
const BUS_Y = 340;

/** Four columns: initial score + 3 trees */
const COL_W = (STAGE_R - STAGE_L) / 4;
const COL_X = (i: number) => STAGE_L + COL_W * (i + 0.5);

const SCORE_X = COL_X(0); // initial score column
const TREE_XS = [COL_X(1), COL_X(2), COL_X(3)]; // three tree columns

const ROOT_Y = 368;
const GROUND_Y = 460;

/* Tree geometry — more complex than RF to suggest gradient-informed splits */
const BRANCHES = [
  "M0 0 L-32 32 L-52 64",
  "M-32 32 L-14 64",
  "M0 0 L32 32 L52 64",
  "M32 32 L14 64",
  "M0 0 L0 40 L-22 64",
  "M0 40 L22 64",
];
const NODES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 11],
  [-32, 32, 8],
  [32, 32, 8],
  [0, 40, 7],
];
const LEAVES: ReadonlyArray<readonly [number, number]> = [
  [-52, 64],
  [-14, 64],
  [14, 64],
  [52, 64],
  [-22, 64],
  [22, 64],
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
  const accumAt = [t.tree1Accumulated, t.tree2Accumulated, t.tree3Accumulated][stepIndex];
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

      {/* Sequential dependency indicator: receives pulse from left */}
      {stepIndex > 0 && (
        <>
          <path
            className="xgb-pulse-line"
            d={`M${-COL_W * 0.7} 0 H${-20}`}
            pathLength={1}
            style={at([0, t.pulse1to2, t.pulse2to3][stepIndex])}
          />
          <circle
            className="xgb-pulse-dot"
            r={4}
            style={
              {
                "--at": `${[0, t.pulse1to2, t.pulse2to3][stepIndex]}s`,
                offsetPath: `path("M${-COL_W * 0.7} 0 H${-20}")`,
              } as CSSProperties
            }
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
            style={at(nodeAt + i * 0.05)}
          />
        ))}
        {LEAVES.map(([cx, cy], i) => (
          <circle
            key={`l${i}`}
            className="xgb-leaf"
            cx={cx}
            cy={cy}
            r={5.5}
            style={at(nodeAt + 0.2 + i * 0.02)}
          />
        ))}
      </g>

      {/* Tree label below */}
      <text className="xgb-tree-label" x={0} y={88} textAnchor="middle" style={at(treeAt)}>
        {label}
      </text>

      {/* Contribution badge */}
      <g className="xgb-contrib" style={at(contribAt)}>
        <rect x={-38} y={-42} width={76} height={22} rx={11} />
        <text x={0} y={-27} textAnchor="middle">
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
          x1={STAGE_L}
          y1={0}
          x2={STAGE_R}
          y2={0}
        >
          <stop offset="0" stopColor="#f59e42" />
          <stop offset="0.33" stopColor="#f59e42" />
          <stop offset="0.66" stopColor="#4bdcf5" />
          <stop offset="1" stopColor="#5fa8ff" />
        </linearGradient>
        <radialGradient id="xgb-aura-grad">
          <stop offset="0" stopColor="#f59e42" stopOpacity="0.18" />
          <stop offset="0.5" stopColor="#3f6fd8" stopOpacity="0.1" />
          <stop offset="1" stopColor="#0a1a33" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft canopy halo behind the pipeline */}
      <ellipse
        className="xgb-aura"
        cx={720}
        cy={380}
        rx={620}
        ry={140}
        fill="url(#xgb-aura-grad)"
      />

      {/* Stage 01 — the incoming flow on the bus */}
      <text className="xgb-flow-label" x={STAGE_L - 20} y={BUS_Y - 12}>
        NETWORK FLOW
      </text>
      <path
        className="xgb-bus"
        d={`M${STAGE_L - 20} ${BUS_Y} H${STAGE_R}`}
        pathLength={1}
        style={at(t.busIn)}
      />
      <circle
        className="xgb-input-packet"
        r={5}
        style={
          {
            "--at": `${t.packet}s`,
            offsetPath: `path("M${STAGE_L - 20} ${BUS_Y} H${STAGE_R}")`,
          } as CSSProperties
        }
      />

      {/* Ground line */}
      <path
        className="xgb-ground"
        d={`M${STAGE_L - 20} ${GROUND_Y} H${STAGE_R}`}
        style={at(t.busIn + 0.2)}
      />

      {/* Stage 02 — initial score column */}
      <g className="xgb-initial" style={at(t.initialScore)}>
        <rect
          x={SCORE_X - 52}
          y={BUS_Y - 8}
          width={104}
          height={56}
          rx={10}
        />
        <text className="xgb-initial-label" x={SCORE_X} y={BUS_Y + 10} textAnchor="middle">
          INITIAL
        </text>
        <text className="xgb-initial-score" x={SCORE_X} y={BUS_Y + 34} textAnchor="middle">
          {INITIAL_SCORE.toFixed(1)}
        </text>
      </g>

      {/* Sequential connectors between tree columns */}
      {TREE_XS.map((tx, i) => (
        <path
          key={`conn${i}`}
          className="xgb-connector"
          d={`M${i === 0 ? SCORE_X + 52 : TREE_XS[i - 1] + 40} ${BUS_Y} H${tx - 52}`}
          pathLength={1}
          style={at(i === 0 ? t.tree1 : [t.pulse1to2, t.pulse2to3][i - 1])}
        />
      ))}

      {/* Three sequential boosting trees */}
      {TREE_XS.map((tx, i) => (
        <BoostTree key={i} stepIndex={i} x={tx} />
      ))}

      {/* Accumulated score display under each tree */}
      {BOOST_STEPS.map((step, i) => {
        const accumAt = [t.tree1Accumulated, t.tree2Accumulated, t.tree3Accumulated][i];
        return (
          <g key={`acc${i}`} className="xgb-accum" style={at(accumAt)}>
            <rect
              x={TREE_XS[i] - 40}
              y={ROOT_Y + 98}
              width={80}
              height={28}
              rx={6}
            />
            <text className="xgb-accum-text" x={TREE_XS[i]} y={ROOT_Y + 118} textAnchor="middle">
              Σ {step.accumulated >= 0 ? "+" : ""}{step.accumulated.toFixed(1)}
            </text>
          </g>
        );
      })}

      {/* Sequential flow arrows between stages */}
      {[0, 1, 2].map((i) => {
        const fromX = i === 0 ? SCORE_X + 52 : TREE_XS[i - 1] + 40;
        const toX = TREE_XS[i] - 52;
        const midX = (fromX + toX) / 2;
        const pulseAt = [t.tree1, t.pulse1to2, t.pulse2to3][i];
        return (
          <polygon
            key={`arrow${i}`}
            className="xgb-arrow"
            points={`${toX - 2},${BUS_Y - 5} ${toX + 6},${BUS_Y} ${toX - 2},${BUS_Y + 5}`}
            style={at(pulseAt)}
          />
        );
      })}
    </svg>
  );
}
