import { memo, type CSSProperties } from "react";

/* Shared geometry with the HTML slides, in the 1440×810 frame.
   Five objective stages (slide 05) morph into nine architecture nodes
   (slide 06): node i keeps its identity, connection lines transform via a
   computed matrix, and four new connections draw in for the expanded flow. */

type Pt = readonly [number, number];

const OBJ_X = [198, 459, 721, 984, 1246];
const OBJ_Y = 323;
const RING = 40;
const GLOW = 44; // halo clears the zone chips above the bottom row

/* Architecture nodes: two ML rows (6 nodes) then one deployed row (3). */
const ARCH: Pt[] = [
  [134, 310], [634, 310], [1134, 310],
  [134, 465], [634, 465], [1134, 465],
  [134, 620], [634, 620], [1134, 620],
];

/* Connection flow order: two row-1 links, the row-1→2 wrap, two row-2
   links, the row-2→3 wrap, two row-3 links. Index 0–3 are the morph
   targets of the objective lines; 4–7 are new on slide 06. */
const archSeg = (j: number): [Pt, Pt] => {
  switch (j) {
    case 0: return [[338, 310], [594, 310]];
    case 1: return [[838, 310], [1094, 310]];
    case 2: return [[1134, 350], [134, 429]]; // wrap: exits node 3 bottom → node 4 top
    case 3: return [[338, 465], [594, 465]];
    case 4: return [[838, 465], [1094, 465]];
    case 5: return [[1134, 505], [134, 584]]; // wrap: exits node 6 bottom → node 7 top
    case 6: return [[338, 620], [594, 620]];
    default: return [[838, 620], [1094, 620]];
  }
};

const objSeg = (j: number): [Pt, Pt] => [
  [OBJ_X[j] + 54, OBJ_Y],
  [OBJ_X[j + 1] - 54, OBJ_Y],
];

/* Matrix mapping segment P→Q onto P'→Q':
   translate(P') · rotate(θ) · scale(s) · rotate(−α) · translate(−P). */
const segMatrix = ([px, py]: Pt, [qx, qy]: Pt, [px2, py2]: Pt, [qx2, qy2]: Pt) => {
  const len = Math.hypot(qx - px, qy - py);
  const len2 = Math.hypot(qx2 - px2, qy2 - py2);
  const s = len2 / len;
  const rot = Math.atan2(qy2 - py2, qx2 - px2) - Math.atan2(qy - py, qx - px);
  const a = Math.cos(rot) * s;
  const b = Math.sin(rot) * s;
  const e = px2 - (a * px - b * py);
  const f = py2 - (b * px + a * py);
  return `matrix(${a}, ${b}, ${-b}, ${a}, ${e}, ${f})`;
};

/* Chevron tip sits at the segment end, pointing along +x (rotated by the
   segment transform). --is counter-scales it so the arrow keeps its size
   even when the matrix stretches the segment. */
const CHEVRON = "M-7 -5.5L0 0L-7 5.5";

const lineDelayObj = (j: number) => 0.75 + j * 0.75;          // draw starts
const lineDelayArch = (j: number) => 0.94 + j * 0.42;         // T(j+1) − 0.38
const arrowDelayObj = (j: number) => lineDelayObj(j) + 0.45;  // at completion
const arrowDelayArch = (j: number) => lineDelayArch(j) + 0.4;
const packetDelayObj = (j: number) => 0.85 + j * 0.75;        // pulse follows the drawing head

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

export const PipelineJourney = memo(function PipelineJourney() {
  return (
    <svg className="world journey" viewBox="0 0 1440 810" aria-hidden="true">
      {/* Two system zones: ML notebook pipeline (blue) + deployed system (purple). */}
      <path
        className="jzone ml"
        d="M82 235H1358A14 14 0 0 1 1372 249V521A14 14 0 0 1 1358 535H82A14 14 0 0 1 68 521V249A14 14 0 0 1 82 235Z"
        pathLength="1"
        style={css({ "--zd": "0.7s" })}
      />
      <path
        className="jzone app"
        d="M82 555H1358A14 14 0 0 1 1372 569V646A14 14 0 0 1 1358 660H82A14 14 0 0 1 68 646V569A14 14 0 0 1 82 555Z"
        pathLength="1"
        style={css({ "--zd": "0.85s" })}
      />

      {/* Objective connections — morph into architecture links 0–3. */}
      {[0, 1, 2, 3].map((j) => {
        const p = objSeg(j);
        const q = archSeg(j);
        const m = segMatrix(p[0], p[1], q[0], q[1]);
        const s = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) /
          Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]);
        return (
          <g
            key={`o${j}`}
            className="jseg obj"
            style={css({ "--i": j, "--m": m, "--zc": "#6cb8ff" })}
          >
            <line
              className="jline obj"
              x1={p[0][0]} y1={p[0][1]} x2={p[1][0]} y2={p[1][1]}
              pathLength="1"
              vectorEffect="non-scaling-stroke"
              style={css({ "--lo": `${lineDelayObj(j)}s`, "--la": `${lineDelayArch(j)}s` })}
            />
            <path
              className="jarrow obj"
              d={CHEVRON}
              vectorEffect="non-scaling-stroke"
              style={css({
                "--i": j,
                "--ex": `${p[1][0]}px`,
                "--ey": `${p[1][1]}px`,
                "--is-arch": 1 / s,
                "--ao": `${arrowDelayObj(j)}s`,
                "--aa": `${arrowDelayArch(j)}s`,
              })}
            />
          </g>
        );
      })}

      {/* New architecture connections (idx 4–7) — drawn on slide 06. */}
      {[4, 5, 6, 7].map((j) => {
        const [p, q] = archSeg(j);
        const zone = j >= 5 ? "#b48cff" : "#6cb8ff";
        return (
          <g key={`a${j}`} className="jseg arch" style={css({ "--i": j, "--zc": zone })}>
            <line
              className="jline arch"
              x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]}
              pathLength="1"
              vectorEffect="non-scaling-stroke"
              style={css({ "--la": `${lineDelayArch(j)}s` })}
            />
            <path
              className="jarrow arch"
              d={CHEVRON}
              vectorEffect="non-scaling-stroke"
              style={css({
                "--i": j,
                "--ex": `${q[0]}px`,
                "--ey": `${q[1]}px`,
                "--aa": `${arrowDelayArch(j)}s`,
              })}
            />
          </g>
        );
      })}

      {/* Data pulses: one wave along each connection, then ambient repeats. */}
      {[0, 1, 2, 3].map((j) => {
        const [p, q] = objSeg(j);
        return (
          <circle
            key={`po${j}`}
            className="jp obj z-ml"
            r="2.8"
            style={css({
              "--x1": `${p[0]}px`, "--y1": `${p[1]}px`,
              "--x2": `${q[0]}px`, "--y2": `${q[1]}px`,
              "--pc": "3.5s", "--pd": `${packetDelayObj(j)}s`,
            })}
          />
        );
      })}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => {
        const [p, q] = archSeg(j);
        return (
          <circle
            key={`pa${j}`}
            className={`jp arch ${j >= 5 ? "z-app" : "z-ml"}`}
            r="2.8"
            style={css({
              "--x1": `${p[0]}px`, "--y1": `${p[1]}px`,
              "--x2": `${q[0]}px`, "--y2": `${q[1]}px`,
              "--pc": "3.2s", "--pd": `${lineDelayArch(j)}s`,
            })}
          />
        );
      })}

      {/* Nine stage rings; nodes 5–8 are new on slide 06 (data-new). */}
      {ARCH.map(([ax, ay], i) => {
        const tobj = i < 5
          ? `translate(${OBJ_X[i]}px, ${OBJ_Y}px) scale(1)`
          : `translate(${ax}px, ${ay}px) scale(0)`;
        return (
          <g
            key={i}
            className="jnode"
            data-zone={i < 6 ? "ml" : "app"}
            data-new={i >= 5 ? "" : undefined}
            style={css({
              "--i": i,
              "--tbase": i < 5
                ? `translate(${OBJ_X[i]}px, ${OBJ_Y}px) scale(0)`
                : `translate(${ax}px, ${ay}px) scale(0)`,
              "--tobj": tobj,
              "--tarch": `translate(${ax}px, ${ay}px) scale(1)`,
              "--go": `${0.5 + i * 0.75}s`,
              "--ga": `${0.9 + i * 0.42}s`,
            })}
          >
            <circle className="jglow" r={GLOW} />
            <circle className="jring" r={RING} />
          </g>
        );
      })}
    </svg>
  );
});
