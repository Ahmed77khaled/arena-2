/* ═══ Slide 13 — Random Forest cinematic stage (pure SVG geometry) ═══════
   One glowing traffic bus feeds a single seed Decision Tree that blooms
   into a five-tree forest. Every tree taps the bus through its own
   bootstrap-sample widget, carries its own random feature pips, receives
   the flow, and sends its vote down a coloured conduit into the tally
   meter. All teaching copy lives in accessible HTML overlays
   (see RandomForestSlide); this figure stays decorative (aria-hidden).

   Geometry is in the shared 1440×810 frame so the HTML vote chips, the
   tally meter and these conduits align on one five-column grid. Votes and
   labels are illustrative only — never measured X-IDS output. */

import { CSSProperties } from "react";
import {
  DEMO_PREDICTIONS,
  FEATURE_SUBSETS,
  RF_TIMING,
  SAMPLE_PATTERNS,
  type ExampleLabel,
} from "./randomForestDemo";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* ── Design space ─────────────────────────────────────────────────────── */
const BUS_Y = 306;
const BUS_X0 = 112;
const BUS_X1 = 972;
const STAGE_L = 98;
const STAGE_R = 994;

/** Five equal columns shared with the HTML chip row and the tally meter. */
const COL_W = (STAGE_R - STAGE_L) / 5;
const CENTER = (i: number) => STAGE_L + COL_W * (i + 0.5);

const WIDGET_TOP = 312;
const WIDGET_H = 20;
const WIDGET_W = 32;
const ROOT_Y = 350;
const GROUND_Y = 438;
const CHIP_Y = 497; // conduit start, just under the HTML vote chips
const PANEL_Y = 530; // conduit landing on the tally panel's top edge

/** Meter segment centres — mirrors the .rf-tally `1fr 16cqw` grid at 1440px:
 *  panel 97.92px + 0.65cqw padding, 1.1cqw gap, 16cqw result cell, five
 *  segments with a 0.5cqw gutter. The HTML meter and these conduits must
 *  land on the same x. */
const SEG_CENTERS = [167.5, 295.1, 422.6, 550.2, 677.8];

/* The seed grows first at the centre column; the forest spreads outward. */
const BLOOM_AT = [3.45, 3.15, RF_TIMING.seedTree, 3.3, 3.6];
const STEM_AT = [3.45, 3.15, RF_TIMING.seedStem, 3.3, 3.6];
const WIDGET_AT = [3.6, 3.3, 3.3, 3.45, 3.75];

// C13-01: broaden each canopy without changing column centres, root height,
// bus registration, vote-chip/conduit alignment or original leaf reveal offsets.
const BRANCHES = [
  "M0 0 L-38 38 L-64 76",
  "M-38 38 L-20 76",
  "M0 0 L38 38 L64 76",
  "M38 38 L20 76",
];
const DECISIONS: ReadonlyArray<readonly [number, number]> = [
  [-38, 38],
  [38, 38],
];
const LEAVES: ReadonlyArray<readonly [number, number]> = [
  [-64, 76],
  [-20, 76],
  [20, 76],
  [64, 76],
];

/* ── Concept callouts riding above the bus ────────────────────────────── */
const PILL_TEXTS = [
  "BOOTSTRAP SAMPLE \u00B7 EACH TREE",
  "RANDOM FEATURE SUBSET \u00B7 PER SPLIT",
];
const pillWidth = (text: string) => 30 + text.length * 8.4; // 14px Courier = 0.6em
const PILL_GAP = 16;
const PILL_SPAN =
  PILL_TEXTS.reduce((sum, text) => sum + pillWidth(text), 0) +
  PILL_GAP * (PILL_TEXTS.length - 1);
let pillCursor = 545.8 - PILL_SPAN / 2;
const PILLS = PILL_TEXTS.map((text) => {
  const x = pillCursor;
  pillCursor += pillWidth(text) + PILL_GAP;
  return { text, x, w: pillWidth(text) };
});

function ForestTree({
  index,
  prediction,
  x,
}: {
  index: number;
  prediction: ExampleLabel;
  x: number;
}) {
  const bloom = BLOOM_AT[index];
  const branchAt = bloom + 0.25;
  const nodeAt = bloom + 0.55;
  const dropAt = RF_TIMING.dropPacket + index * 0.13;
  const conduitAt = RF_TIMING.conduit + index * 0.12;
  const landAt = conduitAt + 0.7;
  const dx = SEG_CENTERS[index] - x;
  const pips = FEATURE_SUBSETS[index];
  const sample = SAMPLE_PATTERNS[index];

  return (
    <g transform={`translate(${x} ${ROOT_Y})`}>
      {/* Stem taps the shared bus; the bootstrap widget sits inline on it. */}
      <path
        className="rf-stem"
        d={`M0 ${BUS_Y - ROOT_Y} V0`}
        pathLength={1}
        style={at(STEM_AT[index])}
      />
      <g className="rf-sample" style={at(WIDGET_AT[index])}>
        <rect
          x={-WIDGET_W / 2}
          y={WIDGET_TOP - ROOT_Y}
          width={WIDGET_W}
          height={WIDGET_H}
          rx={4}
        />
        {sample.map((lit, dot) => (
          <circle
            key={dot}
            className="rf-sample-dot"
            data-lit={lit ? "yes" : "no"}
            cx={-8 + (dot % 3) * 8}
            cy={dot < 3 ? WIDGET_TOP - ROOT_Y + 5 : WIDGET_TOP - ROOT_Y + 13}
            r={1.7}
          />
        ))}
      </g>
      {/* Random feature subset considered at this tree's split. */}
      <g className="rf-pips" style={at(WIDGET_AT[index])}>
        {pips.map((lit, pip) => (
          <rect
            key={pip}
            className="rf-pip"
            data-lit={lit ? "yes" : "no"}
            x={16 + pip * 10}
            y={-3}
            width={6}
            height={6}
            rx={1.5}
          />
        ))}
      </g>

      {/* The tree itself: branches draw, nodes pop, leaves carry the vote. */}
      <g className="rf-tree" style={at(bloom)}>
        {BRANCHES.map((d) => (
          <path
            key={d}
            className="rf-branch"
            d={d}
            pathLength={1}
            style={at(branchAt)}
          />
        ))}
        <circle className="rf-node rf-root" r={12} style={at(nodeAt)} />
        {DECISIONS.map(([cx, cy]) => (
          <circle
            key={`d${cx}`}
            className="rf-node rf-dec"
            cx={cx}
            cy={cy}
            r={9}
            style={at(nodeAt + 0.08)}
          />
        ))}
        {LEAVES.map(([cx, cy]) => (
          <circle
            key={`l${cx}`}
            className="rf-leaf"
            data-vote={prediction}
            cx={cx}
            cy={cy}
            r={7}
            style={at(nodeAt + 0.2 + (Math.abs(cx) === 64 ? 46 : 15) * 0.004)}
          />
        ))}
      </g>

      {/* Stage 3: this tree's copy of the flow drops in, then it votes. */}
      <circle className="rf-drop" r={4.5} style={at(dropAt)} />

      {/* Stage 4: the vote runs down its conduit into the tally meter. */}
      <path
        className="rf-conduit"
        data-vote={prediction}
        d={`M0 ${CHIP_Y - ROOT_Y} C0 ${CHIP_Y - ROOT_Y + 26}, ${dx} ${
          PANEL_Y - ROOT_Y - 26
        }, ${dx} ${PANEL_Y - ROOT_Y}`}
        pathLength={1}
        style={at(conduitAt)}
      />
      <circle
        className="rf-land"
        data-vote={prediction}
        cx={dx}
        cy={PANEL_Y - ROOT_Y}
        r={3.2}
        style={at(landAt)}
      />
    </g>
  );
}

export function RandomForestViz() {
  return (
    <svg
      className="rf-viz"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Horizontal user-space axis: a flat bus path has a zero-height
            bounding box, which silently kills objectBoundingBox strokes. */}
        <linearGradient
          id="rf-route-glow"
          gradientUnits="userSpaceOnUse"
          x1={BUS_X0}
          y1={0}
          x2={BUS_X1}
          y2={0}
        >
          <stop offset="0" stopColor="#4bdcf5" />
          <stop offset="0.5" stopColor="#5fa8ff" />
          <stop offset="1" stopColor="#8299ff" />
        </linearGradient>
        <radialGradient id="rf-aura-grad">
          <stop offset="0" stopColor="#3f6fd8" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#2b5bb8" stopOpacity="0.13" />
          <stop offset="1" stopColor="#0a1a33" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft canopy halo behind the forest. */}
      <ellipse
        className="rf-aura"
        cx={545.8}
        cy={374}
        rx={472}
        ry={158}
        fill="url(#rf-aura-grad)"
      />

      {/* Stage 1 — the incoming flow rides the bus into the seed column. */}
      <text className="rf-flow-label" x={BUS_X0} y={297}>
        NETWORK FLOW
      </text>
      <path
        className="rf-bus rf-bus-in"
        d={`M${BUS_X0} ${BUS_Y} H545.8`}
        pathLength={1}
        style={at(RF_TIMING.busIn)}
      />
      <circle
        className="rf-input-packet"
        r={5}
        style={
          {
            "--at": `${RF_TIMING.packet}s`,
            offsetPath: `path("M${BUS_X0} ${BUS_Y} H545.8")`,
          } as CSSProperties
        }
      />

      {/* Stage 2 — the bus spreads outward as the forest blooms. */}
      <path
        className="rf-bus rf-bus-spread"
        d={`M545.8 ${BUS_Y} H${BUS_X0}`}
        pathLength={1}
        style={at(RF_TIMING.bloom)}
      />
      <path
        className="rf-bus rf-bus-spread"
        d={`M545.8 ${BUS_Y} H${BUS_X1}`}
        pathLength={1}
        style={at(RF_TIMING.bloom)}
      />
      <path
        className="rf-bus-flow"
        d={`M${BUS_X0} ${BUS_Y} H${BUS_X1}`}
        style={at(3.9)}
      />
      <path
        className="rf-ground"
        d={`M${BUS_X0} ${GROUND_Y} H${BUS_X1}`}
        style={at(RF_TIMING.bloom + 0.15)}
      />

      {/* Concept callouts above the bus. */}
      {PILLS.map((pill, i) => (
        <g
          key={pill.text}
          className="rf-pill"
          style={at(RF_TIMING.pills[0] + i * 0.2)}
        >
          <rect
            x={pill.x}
            y={278}
            width={pill.w}
            height={20}
            rx={10}
          />
          <circle cx={pill.x + 11} cy={288} r={2.4} />
          <text x={pill.x + 20} y={292}>
            {pill.text}
          </text>
        </g>
      ))}

      {/* Stage 2 — the lone seed tree before the ensemble spreads. */}
      <g className="rf-seedcap">
        <text className="rf-seedcap-main" x={545.8} y={452} textAnchor="middle">
          A SINGLE DECISION TREE
        </text>
        <text className="rf-seedcap-sub" x={545.8} y={469} textAnchor="middle">
          one tree · one opinion
        </text>
      </g>

      {/* Stage 2→3 — one seed blooms into five independent classifiers. */}
      {DEMO_PREDICTIONS.map((prediction, index) => (
        <ForestTree
          key={index}
          index={index}
          prediction={prediction}
          x={CENTER(index)}
        />
      ))}
    </svg>
  );
}
