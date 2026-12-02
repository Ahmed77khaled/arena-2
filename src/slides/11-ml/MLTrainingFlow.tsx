/* ═══ Slide 11 — ML training pipeline figure (pure SVG geometry) ═══════
   Logical flow: CLEANED DATASET → stratified 80/20 split → 80% TRAIN /
   20% TEST → train divides into DT / RF / XGB → model outputs + held-out
   test converge on EVALUATION. The test stream never enters training.
   Coordinate space matches the 1440×810 frame so the HTML card overlays
   (see MLApproachSlide) and count-up numbers align at exact percentages.
   Model cards + SVG symbols live as HTML overlays in the slide component. */

import { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

const CARD_X = 680;
const CARD_W = 210;
/* Cards lowered so the Decision Tree card clears the deck-title band. */
const CARD_Y = [220, 332, 444];
const CARD_CY = CARD_Y.map((y) => y + 46);
const EVAL = { cx: 1160, cy: 380, r: 56 };

/* Train path rises to the first (Decision Tree) card centre; test stream is
   lowered to y=640 so the cinematic question can occupy the bottom band. */
const TRAIN_PATH = "M360 395 C425 395 425 266 490 266 H645";
const TEST_PATH = "M360 395 C425 395 425 640 490 640 H1160 V380";
const OUT_PATH = (yc: number) => `M890 ${yc} C1010 ${yc} 1010 380 1104 380`;

export function MLTrainingFlow() {
  return (
    <svg
      className="ml-flow"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {/* ── Central unified dataset (convergence target) ── */}
      <g className="reveal" style={at(0.5)}>
        <rect x={150} y={330} width={210} height={130} rx={12} className="ml-core-rect" />
        <text x={255} y={318} textAnchor="middle" className="ml-label ml-label-strong">
          CLEANED DATASET
        </text>
      </g>

      {/* ── Fork + proportional streams ── */}
      <circle cx={360} cy={395} r={6} className="ml-fork reveal" style={at(2.0)} />
      <path d={TRAIN_PATH} pathLength={1} className="ml-stream ml-stream-train" style={at(2.0)} />
      <path d={TEST_PATH} pathLength={1} className="ml-stream ml-stream-test" style={at(2.15)} />

      {/* ── Bus distributing train split to the three models ── */}
      <line x1={645} y1={220} x2={645} y2={536} className="ml-bus reveal" style={at(3.0)} />
      {CARD_CY.map((yc, i) => (
        <line
          key={`bus-${i}`}
          x1={645}
          y1={yc}
          x2={680}
          y2={yc}
          className="ml-bus-link reveal"
          style={at(3.0 + i * 0.12)}
        />
      ))}

      {/* ── Model outputs → evaluation ── */}
      {CARD_CY.map((yc) => (
        <path key={`out-${yc}`} d={OUT_PATH(yc)} pathLength={1} className="ml-stream ml-stream-out" style={at(4.0)} />
      ))}

      {/* ── Evaluation stage ── */}
      <g className="reveal" style={at(4.5)}>
        <circle cx={EVAL.cx} cy={EVAL.cy} r={EVAL.r} className="ml-eval" />
        <text x={EVAL.cx} y={EVAL.cy - 4} textAnchor="middle" className="ml-eval-label">
          EVALUATION
        </text>
        <text x={EVAL.cx} y={EVAL.cy + 16} textAnchor="middle" className="ml-eval-sub">
          fair compare
        </text>
      </g>

      {/* ── In-figure labels ── */}
      <text x={455} y={244} textAnchor="middle" className="ml-label ml-label-strong reveal" style={at(2.0)}>
        STRATIFIED 80 / 20 SPLIT
      </text>
      <text x={505} y={318} textAnchor="middle" className="ml-label ml-label-train reveal" style={at(2.3)}>
        80% TRAIN
      </text>
      <text x={490} y={590} textAnchor="middle" className="ml-label ml-label-test reveal" style={at(2.5)}>
        20% TEST
      </text>
      <text x={505} y={398} textAnchor="middle" className="ml-mono ml-param reveal" style={at(2.8)}>
        random_state = 42
      </text>
      <text x={505} y={428} textAnchor="middle" className="ml-mono ml-param reveal" style={at(3.0)}>
        stratify = y
      </text>

      {/* ── Data packets (auto, gated by active slide) ── */}
      {[0, 1, 2].map((k) => (
        <circle
          key={`pk-t-${k}`}
          r={4}
          fill="#8ef0ff"
          className="ml-packet ml-packet-train"
          style={{ "--fd": `${3.6 + k * 0.5}s`, offsetPath: `path("${TRAIN_PATH}")` } as CSSProperties}
        />
      ))}
      {[0, 1].map((k) => (
        <circle
          key={`pk-e-${k}`}
          r={3.5}
          fill="#b48cff"
          className="ml-packet ml-packet-test"
          style={{ "--fd": `${3.8 + k * 0.7}s`, offsetPath: `path("${TEST_PATH}")` } as CSSProperties}
        />
      ))}
      {CARD_CY.map((yc, i) => (
        <circle
          key={`pk-o-${i}`}
          r={4}
          fill={["#4bdcf5", "#6b8af0", "#b48cff"][i]}
          className="ml-packet ml-packet-out"
          style={{ "--fd": `${4.2 + i * 0.2}s`, offsetPath: `path("${OUT_PATH(yc)}")` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
