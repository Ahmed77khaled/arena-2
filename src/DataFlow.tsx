import { memo, type CSSProperties } from "react";

/* Shared data layer for slides 07–08: the weekday bar chart rises on slide
   07, then each bar morphs into its CSV chip's swatch on slide 08, where the
   converge fan, hub outline, and pipeline link draw in. Geometry lives in the
   1440×810 viewBox; HTML labels position against the same coordinates. */

const BASE = 648; // chart baseline y
const BAR_W = 84;
const BAR_CX = [640, 800, 960, 1120, 1280];
const RECORDS = [371_624, 322_078, 496_641, 362_076, 547_557];
const MAX = 547_557;
const MAX_H = 330;
const HEIGHTS = RECORDS.map((r) => (r / MAX) * MAX_H);

/* Slide 08 CSV chip slots (200×40). The 12px left swatch of each chip is
   the morph target of the matching bar. */
const CHIP_CX = [200, 460, 720, 980, 1240];
const CHIP_Y = 234;
const CHIP_H = 40;
const SW_W = 12;

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

export const DataFlow = memo(function DataFlow() {
  return (
    <svg className="world data-viz" viewBox="0 0 1440 810" aria-hidden="true">
      <defs>
        <linearGradient id="ds-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ceeff" />
          <stop offset="0.55" stopColor="#3ec8e8" />
          <stop offset="1" stopColor="#175e93" />
        </linearGradient>
      </defs>

      {/* Chart furniture: baseline + quarter gridlines (fades out on 08). */}
      <g className="dfurn">
        <line className="base" x1="540" y1="648" x2="1380" y2="648" />
        <line x1="540" y1="565.5" x2="1380" y2="565.5" />
        <line x1="540" y1="483" x2="1380" y2="483" />
        <line x1="540" y1="400.5" x2="1380" y2="400.5" />
        <line x1="540" y1="318" x2="1380" y2="318" />
      </g>

      {/* Five weekday bars → CSV chip swatches (the 07→08 morph). */}
      {BAR_CX.map((cx, i) => {
        const h = HEIGHTS[i];
        const x = cx - BAR_W / 2;
        const y = BASE - h;
        const sx = SW_W / BAR_W;
        const sy = CHIP_H / h;
        const tx = CHIP_CX[i] - 100 - sx * x;
        const ty = CHIP_Y - sy * y;
        return (
          <g
            key={i}
            className="dsrc"
            style={css({
              "--i": i,
              "--tx": `${tx}px`,
              "--ty": `${ty}px`,
              "--sx": sx,
              "--sy": sy,
            })}
          >
            <g className="drise" style={css({ "--bd": `${0.6 + i * 0.28}s` })}>
              <rect
                x={x}
                y={y}
                width={BAR_W}
                height={h}
                rx="3"
                fill="url(#ds-grad)"
              />
            </g>
          </g>
        );
      })}

      {/* Packets raining into each bar (slide 07 only). */}
      {BAR_CX.map((cx, i) =>
        [0, 1].map((k) => {
          const top = BASE - HEIGHTS[i];
          return (
            <circle
              key={`p${i}${k}`}
              className="dpk"
              r="2.6"
              style={css({
                "--x1": `${cx + (k ? 32 : -32)}px`,
                "--y1": `${top - 155 - k * 24}px`,
                "--x2": `${cx}px`,
                "--y2": `${top - 7}px`,
                "--pc": "2.7s",
                "--pd": `${1.15 + i * 0.28 + k * 0.5}s`,
              })}
            />
          );
        }),
      )}

      {/* Slide 08: converge fan from the chip swatches into the hub. */}
      {CHIP_CX.map((cx, i) => {
        const from = cx - 94;
        const to = 640 + i * 40;
        const d = `M${from} 276 C ${from} 304, ${to} 288, ${to} 316`;
        return (
          <g key={`c${i}`}>
            <path
              className="dconv"
              d={d}
              pathLength="1"
              style={css({ "--cd": `${1.15 + i * 0.09}s` })}
            />
            <circle
              className="dcp"
              r="2.4"
              style={css({
                offsetPath: `path('${d}')`,
                "--pd": `${1.75 + i * 0.14}s`,
              })}
            />
          </g>
        );
      })}

      {/* Hub outline + link down into the stage chain. */}
      <path
        className="dhub"
        d="M562 316H878A12 12 0 0 1 890 328V360A12 12 0 0 1 878 372H562A12 12 0 0 1 550 360V328A12 12 0 0 1 562 316Z"
        pathLength="1"
      />
      <path
        className="dlink"
        d="M720 372V394Q720 402 712 402H293Q285 402 285 410V430"
        pathLength="1"
      />
    </svg>
  );
});
