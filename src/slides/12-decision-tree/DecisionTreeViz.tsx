/* ═══ Slide 12 — Decision Tree figure (pure SVG geometry) ══════════════
   A single binary Decision Tree. The cyan Decision-Tree identity (see
   ModelSymbol) is reused: the entrance seeds from a small DT glyph that
   expands into the root, then branches draw progressively and the tree is
   used to route one network-flow packet from root to a leaf.

   Geometry is in the 1440×810 frame so HTML overlays (see
   DecisionTreeSlide) align at exact percentages. Only the illustrated path
   (root → right → right leaf) is animated; all conditions are symbolic and
   explicitly labelled "Illustrative Example", never presented as real model
   rules. */

import { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* C12-01: spread the tree within the existing diagram lane; keep the right rail clear.
   The root is centred between the outer leaves; every branch and the packet route
   still derive from these same anchors. C12-02 increases node radii only;
   positions and animation timings remain unchanged. */
const ROOT = { x: 640, y: 180, r: 34 };
const DL = { x: 365, y: 340, r: 26 };
const DR = { x: 915, y: 340, r: 26 };
const LL = { x: 190, y: 550, r: 18 };
const LR = { x: 540, y: 550, r: 18 };
const RL = { x: 740, y: 550, r: 18 };
const RR = { x: 1090, y: 550, r: 18 };

const B_ROOT_DL = `M${ROOT.x} ${ROOT.y} L${DL.x} ${DL.y}`;
const B_ROOT_DR = `M${ROOT.x} ${ROOT.y} L${DR.x} ${DR.y}`;
const B_DL_LL = `M${DL.x} ${DL.y} L${LL.x} ${LL.y}`;
const B_DL_LR = `M${DL.x} ${DL.y} L${LR.x} ${LR.y}`;
const B_DR_RL = `M${DR.x} ${DR.y} L${RL.x} ${RL.y}`;
const B_DR_RR = `M${DR.x} ${DR.y} L${RR.x} ${RR.y}`;

/* The single illustrated classification path. */
export const DT_ROUTE = `M${ROOT.x} ${ROOT.y} L${DR.x} ${DR.y} L${RR.x} ${RR.y}`;

function Node({
  x,
  y,
  r,
  kind,
  label,
  style,
}: {
  x: number;
  y: number;
  r: number;
  kind: string;
  label?: string;
  style?: CSSProperties;
}) {
  return (
    <g className={`dt-node ${kind}`} style={style}>
      <circle cx={x} cy={y} r={r} />
      {label && (
        <text x={x} y={y + 6} className="dt-nlabel" style={{ font: "700 18px Arial, sans-serif", letterSpacing: 0 }}>
          {label}
        </text>
      )}
    </g>
  );
}

export function DecisionTreeViz() {
  return (
    <svg
      className="dt-viz"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {/* Soft ambient halo behind the tree. */}
      <ellipse className="dt-glow" cx={ROOT.x} cy={ROOT.y + 120} rx={420} ry={320} />

      {/* Base branches (faint) — drawn progressively in Stage A. */}
      <g className="dt-dim-early" style={at(6.3)}>
        <path className="dt-branch" d={B_ROOT_DL} style={at(0.5)} pathLength={1} />
        <path className="dt-branch" d={B_DL_LL} style={at(1.4)} pathLength={1} />
        <path className="dt-branch" d={B_DL_LR} style={at(1.4)} pathLength={1} />
      </g>
      <g className="dt-dim-late" style={at(7.6)}>
        <path className="dt-branch" d={B_DR_RL} style={at(1.4)} pathLength={1} />
      </g>
      <path className="dt-branch" d={B_ROOT_DR} style={at(0.5)} pathLength={1} />
      <path className="dt-branch" d={B_DR_RR} style={at(1.4)} pathLength={1} />

      {/* Bright route overlay — emphasises the chosen path in Stage C. */}
      <g className="dt-route">
        <path className="dt-route-path" d={B_ROOT_DR} style={{ "--at": "6.0s" } as CSSProperties} pathLength={1} />
        <path className="dt-route-path" d={B_DR_RR} style={{ "--at": "7.5s" } as CSSProperties} pathLength={1} />
      </g>

      {/* Nodes. Root + right path stay lit; left subtree + R→left dim. */}
      <Node {...DL} kind="dt-node-dec" style={at(1.2)} />
      <Node {...LL} kind="dt-node-leaf" style={at(2.2)} />
      <Node {...LR} kind="dt-node-leaf" style={at(2.2)} />
      <Node {...RL} kind="dt-node-leaf" style={at(2.2)} />
      <Node {...DR} kind="dt-node-dec" style={at(1.2)} />
      <Node {...RR} kind="dt-node-leaf reached" style={at(2.2)} />
      <Node {...ROOT} kind="dt-node-root" label="ROOT" style={at(0.3)} />

      {/* The travelling network-flow packet. */}
      <circle
        className="dt-packet"
        r={7}
        style={{ "--at": "6.0s", offsetPath: `path("${DT_ROUTE}")` } as CSSProperties}
      />
    </svg>
  );
}
