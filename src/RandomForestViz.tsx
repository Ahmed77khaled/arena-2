/* Slide 13 — five stylised classifiers, each receiving the same illustrative
   network flow. The vote labels and final majority live in accessible HTML. */
import { CSSProperties } from "react";
import { DEMO_PREDICTIONS } from "./randomForestDemo";

const CENTERS = [240, 421, 602, 783, 964];
const stage = (index: number) => ({
  "--rf-at": `${index === 2 ? 0.65 : index === 1 || index === 3 ? 1.55 : 2.15}s`,
}) as CSSProperties;

function ForestTree({ x, index, prediction }: {
  x: number;
  index: number;
  prediction: string;
}) {
  const paths = [
    "M0 0 L-32 48 L-52 96",
    "M-32 48 L-12 96",
    "M0 0 L32 48 L12 96",
    "M32 48 L52 96",
  ];
  return (
    <g transform={`translate(${x} 316)`} className="rf-tree" style={stage(index)}>
      <text className="rf-tree-label" y={-47} textAnchor="middle">TREE {String(index + 1).padStart(2, "0")}</text>
      <g className="rf-tree-visual">
        {paths.map((d, i) => <path key={i} className="rf-tree-branch" pathLength={1} d={d} />)}
        <circle className="rf-root" cx={0} cy={0} r={10} />
        <circle className="rf-decision" cx={-32} cy={48} r={8} />
        <circle className="rf-decision" cx={32} cy={48} r={8} />
        {[-52, -12, 12, 52].map(leaf => (
          <circle key={leaf} className="rf-leaf" data-vote={prediction} cx={leaf} cy={96} r={6} />
        ))}
      </g>
      <path className="rf-vote-link" d="M0 105 V121" pathLength={1} />
    </g>
  );
}

export function RandomForestViz() {
  return (
    <svg className="rf-viz" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rf-route-glow" gradientUnits="userSpaceOnUse" x1={88} y1={292} x2={964} y2={292}>
          <stop offset="0" stopColor="#4bdcf5" />
          <stop offset="1" stopColor="#8299ff" />
        </linearGradient>
      </defs>
      <ellipse className="rf-aura" cx={600} cy={340} rx={520} ry={190} />
      <text className="rf-input-label" x={72} y={272}>NETWORK FLOW</text>
      <path className="rf-bus" d="M88 292 H964" pathLength={1} />
      {CENTERS.map((x, i) => (
        <path key={x} className="rf-stem" d={`M${x} 292 V316`} pathLength={1} style={{ "--rf-stem-at": `${3.1 + i * 0.11}s` } as CSSProperties} />
      ))}
      <circle className="rf-input-packet" r={5} style={{ offsetPath: 'path("M88 292 H964")' } as CSSProperties} />
      {DEMO_PREDICTIONS.map((prediction, index) => (
        <ForestTree key={index} x={CENTERS[index]} index={index} prediction={prediction} />
      ))}
      <path className="rf-baseline" d="M148 468 H1050" />
    </svg>
  );
}
