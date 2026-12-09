import type { CSSProperties, ReactNode } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* Three readable rows, numbered serpentine path, no crossing links.
   Use the same design coordinates for HTML cards and SVG edges. */
const CARD_W = 352, CARD_H = 88;
const ARCH: [number, number][] = [
  [94, 260], [544, 260], [994, 260],
  [994, 410], [544, 410], [94, 410],
  [94, 560], [544, 560], [994, 560],
];
const revealAt = (i: number) => .65 + i * .68;
const pctX = (x: number) => `${x / 1440 * 100}%`;
const pctY = (y: number) => `${y / 810 * 100}%`;
const LANES = [
  { title: "01 · DATA PREPARATION", y: 237, first: 0 },
  { title: "02 · MODEL DEVELOPMENT", y: 387, first: 3 },
  { title: "03 · DEPLOYMENT & PREDICTION", y: 537, first: 6 },
];
/* The cards' outer edges, not their centres, are the connection ports. */
const EDGES = ARCH.slice(1).map(([nx,ny],i) => {
  const [x,y] = ARCH[i];
  const vertical = y !== ny;
  const right = nx > x;
  const start = vertical ? [x + CARD_W / 2, y + CARD_H] : [right ? x + CARD_W : x, y + CARD_H / 2];
  const end = vertical ? [nx + CARD_W / 2, ny - 5] : [right ? nx - 5 : nx + CARD_W + 5, ny + CARD_H / 2];
  const [ex,ey] = end;
  const arrow = vertical ? `M${ex-6} ${ey-9}L${ex} ${ey}L${ex+6} ${ey-9}` :
    `M${ex+(right?-9:9)} ${ey-6}L${ex} ${ey}L${ex+(right?-9:9)} ${ey+6}`;
  return { d: `M${start[0]} ${start[1]}L${ex} ${ey}`, arrow, at: revealAt(i+1)-.25, app: i>=5 };
});
/* Each objective marker moves to its semantic destination, not an
   arbitrary row position. No old connector matrix is stretched. */
const HANDOFF = [
  { from: 198, to: 0 }, // Analyze -> Dataset
  { from: 459, to: 2 }, // Extract -> Feature Preparation
  { from: 721, to: 3 }, // Train -> Model Training
  { from: 984, to: 8 }, // Detect -> Prediction Results
  { from: 1246, to: 7 }, // Deliver -> React Frontend
];

const S = 1.7;

const icons: ReactNode[] = [
  // 01 Dataset — database
  <>
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
    <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
  </>,
  // 02 Preprocessing — funnel
  <path d="M4 5h16l-6 7v6.5l-4-2.2V12z" />,
  // 03 Feature preparation — sliders
  <>
    <path d="M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9" />
    <circle cx="15" cy="7.5" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="9" cy="16.5" r="2.4" fill="currentColor" stroke="none" />
  </>,
  // 04 Training — CPU
  <>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <rect x="10.5" y="10.5" width="3" height="3" rx="0.5" />
    <path d="M10 3.5v3.5M14 3.5v3.5M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5" />
  </>,
  // 05 Evaluation — bar chart
  <>
    <path d="M4 4.5V19.5H20" />
    <rect x="7" y="12" width="3" height="7.5" />
    <rect x="11.7" y="8" width="3" height="11.5" />
    <rect x="16.4" y="14" width="3" height="5.5" />
  </>,
  // 06 Saved model — package cube
  <>
    <path d="M12 3.4l7.6 4.2v8.8L12 20.6l-7.6-4.2V7.6z" />
    <path d="M4.4 7.6 12 11.8l7.6-4.2M12 11.8v8.8" />
  </>,
  // 07 FastAPI — server rack
  <>
    <rect x="4" y="5" width="16" height="6" rx="1.5" />
    <rect x="4" y="13" width="16" height="6" rx="1.5" />
    <circle cx="7.6" cy="8" r="1" fill="currentColor" stroke="none" />
    <circle cx="7.6" cy="16" r="1" fill="currentColor" stroke="none" />
    <path d="M11 8h5M11 16h5" />
  </>,
  // 08 React frontend — browser window
  <>
    <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
    <path d="M3.5 9.2h17" />
    <circle cx="6.7" cy="7.1" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="9.7" cy="7.1" r="0.9" fill="currentColor" stroke="none" />
  </>,
  // 09 Prediction results — verified output
  <>
    <circle cx="12" cy="12" r="8" />
    <path d="M8.4 12.3l2.5 2.5 4.7-5.4" />
  </>,
];

const nodes = [
  { name: "Enhanced CIC-IDS2017", zone: "ml" },
  { name: "Data Preprocessing", zone: "ml" },
  { name: "Feature Preparation", zone: "ml" },
  { name: "Model Training", zone: "ml" },
  { name: "Model Evaluation", zone: "ml" },
  { name: "Saved Model (.pkl)", zone: "ml" },
  { name: "FastAPI Backend", zone: "app" },
  { name: "React Frontend", zone: "app" },
  { name: "Prediction Results", zone: "app" },
];

export function ArchitectureSlide() {
  return (
    <section className="arch-slide" aria-labelledby="arch-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> SYSTEM DESIGN
        </div>
        <h2 id="arch-heading">System Architecture</h2>
        <p className="plain-lead">How the system works, from collecting data to detecting cyber attacks.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 06</span> &nbsp;/&nbsp; DEPLOYED SYSTEM MAP
      </div>

      <svg className="arch-flow-wires" viewBox="0 0 1440 810" aria-hidden="true">
        {EDGES.map((edge, i) => (
          <g key={i} className="arch-flow-edge" data-zone={edge.app ? "app" : "ml"}
            style={{ "--edge-at": `${edge.at}s` } as CSSProperties}>
            <path className="arch-wire" d={edge.d} pathLength="1" />
            <path className="arch-arrow" d={edge.arrow} />
          </g>
        ))}
        {HANDOFF.map((item,i) => {
          const [x,y] = ARCH[item.to];
          return <g key={item.from} className="arch-handoff-dot" style={{
            "--from": `translate(${item.from}px,323px)`,
            "--to": `translate(${x+45}px,${y+CARD_H/2}px)`,
            "--handoff-delay": `${i*.045}s`,
          } as CSSProperties}>
            <circle r="26" fill="none" stroke="#8aebff" strokeWidth="2"/>
            <circle r="5" fill="#a1f0ff"/>
          </g>;
        })}
      </svg>

      {LANES.map(lane => (
        <div className="arch-flow-lane reveal" key={lane.title}
          data-lane={lane.first === 6 ? "app" : "ml"}
          style={{...at(revealAt(lane.first)-.25), top:pctY(lane.y)}}>{lane.title}</div>
      ))}

      <ol className="arch-flow-cards" aria-label="System pipeline in numbered order">
        {nodes.map((node, i) => {
          const [x,y] = ARCH[i];
          return (
            <li key={node.name} className="arch-flow-card reveal" data-zone={node.zone}
              style={{...at(revealAt(i)), left:pctX(x),top:pctY(y),width:pctX(CARD_W),height:pctY(CARD_H)}}>
              <span className="arch-flow-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={S} strokeLinecap="round" strokeLinejoin="round">{icons[i]}</svg>
              </span>
              <span className="arch-flow-copy"><em>{String(i+1).padStart(2,"0")}</em><strong>{node.name}</strong></span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
