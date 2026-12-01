/* Slide 13 — the Random Forest stage. One illustrative flow enters a
   bootstrap forest, every tree draws its own feature subset and votes, and
   the five votes converge into one majority decision. All geometry lives in
   SVG; the words the audience reads stay in accessible HTML. */
import { CSSProperties } from "react";
import {
  BOOTSTRAP_ROWS,
  DEMO_PREDICTIONS,
  FEATURE_DRAWS,
  type ExampleLabel,
} from "./randomForestDemo";

/* Design-space geometry (1440 × 810), shared with the HTML overlays. */
export const TREES = [160, 340, 520, 700, 880] as const;
export const POOL = { left: 151, width: 118, gap: 6 };
export const VOTE_TOP = 420;
export const CONSOLE = { left: 240, width: 560, top: 492 };
const ROOT_Y = 314;
const NODE_Y = 354;
const LEAF_Y = 396;
const RAIL_Y = 284;
const POOL_MID = 260;
const SPREAD = [38, 42, 46, 42, 38] as const;

const chipX = (index: number) =>
  POOL.left + index * (POOL.width + POOL.gap) + POOL.width / 2;

const custom = (properties: Record<string, string>) => properties as CSSProperties;

function Tree({ x, index }: { x: number; index: number }) {
  const spread = SPREAD[index];
  const start = 1.5 + index * 0.13;
  const vote: ExampleLabel = DEMO_PREDICTIONS[index];
  const branchX = spread * 0.62;
  const leaves = [
    x - spread * 1.5,
    x - spread * 0.5,
    x + spread * 0.5,
    x + spread * 1.5,
  ];
  const route =
    vote === "BENIGN"
      ? `M${x} ${ROOT_Y} L${x - branchX} ${NODE_Y} L${leaves[1]} ${LEAF_Y}`
      : `M${x} ${ROOT_Y} L${x + branchX} ${NODE_Y} L${leaves[2]} ${LEAF_Y}`;
  const routeLeaf = vote === "BENIGN" ? leaves[1] : leaves[2];
  const routeAt = `${5 + index * 0.17}s`;

  return (
    <g className="rf-tree" data-vote={vote} style={custom({ "--tree-at": `${start}s` })}>
      {[
        [x, ROOT_Y, x - branchX, NODE_Y],
        [x, ROOT_Y, x + branchX, NODE_Y],
        [x - branchX, NODE_Y, leaves[0], LEAF_Y],
        [x - branchX, NODE_Y, leaves[1], LEAF_Y],
        [x + branchX, NODE_Y, leaves[2], LEAF_Y],
        [x + branchX, NODE_Y, leaves[3], LEAF_Y],
      ].map(([x1, y1, x2, y2], k) => (
        <path
          key={k}
          className="rf-branch"
          pathLength={1}
          d={`M${x1} ${y1} L${x2} ${y2}`}
          style={custom({ "--branch-at": `${start + 0.04 * k}s` })}
        />
      ))}
      <circle
        className="rf-node rf-root"
        cx={x}
        cy={ROOT_Y}
        r={8}
        style={custom({ "--node-at": `${start + 0.2}s` })}
      />
      <circle
        className="rf-node"
        cx={x - branchX}
        cy={NODE_Y}
        r={6}
        style={custom({ "--node-at": `${start + 0.26}s` })}
      />
      <circle
        className="rf-node"
        cx={x + branchX}
        cy={NODE_Y}
        r={6}
        style={custom({ "--node-at": `${start + 0.3}s` })}
      />
      {leaves.map((leaf, k) => (
        <circle
          key={leaf}
          className="rf-leaf"
          cx={leaf}
          cy={LEAF_Y}
          r={4.6}
          style={custom({ "--node-at": `${start + 0.34 + 0.04 * k}s` })}
        />
      ))}
      <path
        className="rf-route"
        data-vote={vote}
        pathLength={1}
        d={route}
        style={custom({ "--route-at": routeAt })}
      />
      <circle
        className="rf-route-dot"
        data-vote={vote}
        r={3.4}
        style={custom({ offsetPath: `path("${route}")`, "--route-at": routeAt })}
      />
      <circle
        className="rf-leaf-hit"
        data-vote={vote}
        cx={routeLeaf}
        cy={LEAF_Y}
        r={8}
        style={custom({ "--hit-at": `${5.34 + index * 0.17}s` })}
      />
      <path
        className="rf-wire"
        d={`M${x} ${LEAF_Y + 10} V${VOTE_TOP - 6}`}
        style={custom({ "--wire-at": `${5.34 + index * 0.17}s` })}
      />
    </g>
  );
}

export function RandomForestViz() {
  const rail = `M60 ${RAIL_Y} H940`;
  return (
    <svg
      className="rf-viz"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="rf-rail-glow"
          gradientUnits="userSpaceOnUse"
          x1={60}
          y1={RAIL_Y}
          x2={940}
          y2={RAIL_Y}
        >
          <stop offset="0" stopColor="#4bdcf5" />
          <stop offset="0.55" stopColor="#6f9bff" />
          <stop offset="1" stopColor="#a58bff" />
        </linearGradient>
      </defs>

      <ellipse className="rf-aura" cx={520} cy={356} rx={468} ry={132} />

      {/* Stage 1 — one network flow crosses the chamber. */}
      <path className="rf-rail" d={rail} pathLength={1} />
      {[0, 1, 2].map((packet) => (
        <circle
          key={packet}
          className="rf-packet"
          r={4}
          style={custom({
            offsetPath: `path("${rail}")`,
            "--packet-at": `${0.7 + packet * 0.5}s`,
          })}
        />
      ))}

      {/* Stage 2 — one tree becomes a forest: the seed, then five trees. */}
      <g className="rf-seed">
        <path
          className="rf-seed-branch"
          d={`M520 314 L482 358 M520 314 L558 358 M482 358 L452 396 M482 358 L512 396 M558 358 L528 396 M558 358 L588 396`}
        />
        <circle className="rf-seed-node" cx={520} cy={314} r={9} />
      </g>

      {TREES.map((x, index) => (
        <path
          key={`drop-${x}`}
          className="rf-drop"
          pathLength={1}
          d={`M${x} ${RAIL_Y} V${ROOT_Y - 6}`}
          style={custom({ "--drop-at": `${2.02 + index * 0.13}s` })}
        />
      ))}
      {TREES.map((x, index) =>
        BOOTSTRAP_ROWS[index].map((row, k) => (
          <circle
            key={`row-${x}-${k}`}
            className="rf-row"
            r={2.4}
            style={custom({
              offsetPath: `path("M${x} ${RAIL_Y} V${ROOT_Y - 4}")`,
              "--row-at": `${2.86 + index * 0.13 + row * 0.012 + k * 0.05}s`,
            })}
          />
        )),
      )}

      {TREES.map((x, index) => (
        <Tree key={x} x={x} index={index} />
      ))}

      {/* Random feature selection — three beams from the shared pool per tree. */}
      {FEATURE_DRAWS.map((draw, index) =>
        draw.map((feature, k) => (
          <path
            key={`beam-${index}-${feature}`}
            className="rf-beam"
            pathLength={1}
            d={`M${chipX(feature)} ${POOL_MID + 13} C ${chipX(feature)} 290, ${TREES[index]} 292, ${TREES[index]} ${ROOT_Y - 8}`}
            style={custom({
              "--beam-at": `${3.98 + index * 0.24 + k * 0.05}s`,
            })}
          />
        )),
      )}

      {/* Stage 4 — the five votes converge on the voting console. */}
      {TREES.map((x, index) => {
        const arc = `M${x} ${VOTE_TOP + 44} C ${x} 480, ${CONSOLE.left + CONSOLE.width / 2} 468, ${CONSOLE.left + CONSOLE.width / 2} ${CONSOLE.top - 4}`;
        return (
          <g key={`arc-${x}`}>
            <path
              className="rf-arc"
              data-vote={DEMO_PREDICTIONS[index]}
              pathLength={1}
              d={arc}
              style={custom({ "--arc-at": `${6.15 + index * 0.1}s` })}
            />
            <circle
              className="rf-arc-dot"
              data-vote={DEMO_PREDICTIONS[index]}
              r={3}
              style={custom({
                offsetPath: `path("${arc}")`,
                "--arc-at": `${6.15 + index * 0.1}s`,
              })}
            />
          </g>
        );
      })}
    </svg>
  );
}
