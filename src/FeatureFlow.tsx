import type { CSSProperties } from "react";

/* ═══ Shared classification pathway (Slides 09 → 10) ═══════════════════
   The purple node starts on the Slide 09 donut ring (the Label target's
   branch) and travels to the head of the Slide 10 log-axis spine, so
   08 → 09 → 10 reads as one continuous visual system. Rendered above the
   slide canvases — its routing avoids all HTML text zones. */

/* Slide 10 log-axis geometry (1440×810 frame) — shared with ImbalanceSlide.
   Domain 10^-1 → 10^6 so a value of 1 still has a visible, non-zero bar. */
export const IM_X0 = 775;
export const IM_X1 = 1270;
export const IM_PX_DEC = (IM_X1 - IM_X0) / 7;
export const IM_ROW_TOP = 272;
export const IM_ROW_H = 37;
export const IM_ROWS = Array.from(
  { length: 10 },
  (_, i) => IM_ROW_TOP + IM_ROW_H * i + IM_ROW_H / 2,
);

/* Node anchors — must match the .ffnode-pos rules in slides.css:
   features  → translate(0, 0)          (circle drawn at NODE_F)
   imbalance → translate(-131px, -331px)
   ml        → translate(-527px, -68px)  (parks beside the unified dataset) */
const NODE_F = { x: 897, y: 573 }; // Slide 09: on the donut ring (C=980,430)

/* Slide 11 convergence: class-bar particles fly from the Slide 10 log rows
   into the unified dataset at (255, 395), then fade. Colours cycle the three
   class tiers (benign / attack / rare). */
const PARTICLE_COLORS = ["#4bdcf5", "#6b8af0", "#b48cff"];
const CONVERGE = { x: 255, y: 395 };

export function FeatureFlow() {
  return (
    <svg
      className="feature-layer"
      viewBox="0 0 1440 810"
      aria-hidden="true"
      focusable="false"
    >
      {/* Label → node pathway (slide 09); retracts on slide 10. */}
      <path
        className="ffpath"
        pathLength={1}
        d="M270 334C540 360 560 688 868 581"
      />

      {/* Distribution spine + row stubs (slide 10). */}
      <path className="ffspine" pathLength={1} d="M766 272V641" />
      {IM_ROWS.map((y, i) => (
        <path
          key={y}
          className="ffstub"
          pathLength={1}
          d={`M766 ${y}h9`}
          style={{ "--sd": `${1.15 + i * 0.1}s` } as CSSProperties}
        />
      ))}

      {/* Travelling node: "27" target classes. */}
      <g className="ffnode">
        <g className="ffnode-pos">
          <circle className="ffnode-ring" cx={NODE_F.x} cy={NODE_F.y} r="30" />
          <circle className="ffnode-core" cx={NODE_F.x} cy={NODE_F.y} r="24" />
          <text className="ffnode-n" x={NODE_F.x} y={NODE_F.y - 1}>
            27
          </text>
          <text className="ffnode-t" x={NODE_F.x} y={NODE_F.y + 13}>
            CLASSES
          </text>
        </g>
      </g>

      {/* Connector nub: keeps the parked node visually tied to the dataset. */}
      <path className="ffnub" pathLength={1} d="M370 492 L300 452" />

      {/* Convergence particles (slide 11 entrance). */}
      <g className="ff-particles">
        {IM_ROWS.map((y, i) => (
          <circle
            key={y}
            r={3.2}
            fill={PARTICLE_COLORS[i % PARTICLE_COLORS.length]}
            className="ff-particle"
            cx={766}
            cy={y}
            style={
              {
                "--dx": `${CONVERGE.x - 766}px`,
                "--dy": `${CONVERGE.y - y}px`,
                "--pd": `${i * 0.03}s`,
              } as CSSProperties
            }
          />
        ))}
      </g>
    </svg>
  );
}
