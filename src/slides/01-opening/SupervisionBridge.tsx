import type { CSSProperties } from "react";
import { SUPERVISION_TIMING as T } from "./supervisionTiming";
import "./SupervisionBridge.css";

export type TeamTarget = { x: number; y: number; w: number; h: number };
const W = 1440, H = 810;
// The actual mounted grid determines the destinations. Offset geometry ignores
// the outgoing/incoming CSS transforms, and normalizes to the SVG viewBox.
export function measureTeamTargets(frame: HTMLElement): TeamTarget[] {
  const grid = frame.querySelector<HTMLElement>(".team-cards");
  const bounds = frame.getBoundingClientRect();
  if (grid && bounds.width && bounds.height && grid.children.length === 5) {
    const g = grid.getBoundingClientRect();
    return Array.from(grid.children, child => {
      const card = child as HTMLElement;
      return { x: (g.left - bounds.left + card.offsetLeft + card.offsetWidth / 2) * W / bounds.width,
        y: (g.top - bounds.top + card.offsetTop + card.offsetHeight / 2) * H / bounds.height,
        w: card.offsetWidth * W / bounds.width, h: card.offsetHeight * H / bounds.height };
    });
  }
  // Same 3+2 grid as Slide 02, for layout-free environments.
  const width = W * .864, gap = width * .0225, col = (width - 5 * gap) / 6;
  const w = 2 * col + gap, h = H * .415 * .4643;
  return [[0,0],[2,0],[4,0],[1,1],[3,1]].map(([c,r]) => ({
    x: W * .068 + c * (col + gap) + w/2,
    y: H * .375 + (r ? H * .415 - h : 0) + h/2, w, h
  }));
}

type Supervisor = { name: string; role: string; color: "gold" | "cyan"; portrait?: string };
const supervisors: Supervisor[] = [
  { name: "Dr. [Name]", role: "Project Supervisor", color: "gold" },
  { name: "Eng. [Name]", role: "Teaching Assistant", color: "cyan" }
];
// Source points: two inside each portrait card; the middle one in the connection.
const origins = [[392,360],[720,486],[1048,360],[392,570],[1048,570]] as const;

function SupervisionCard({person}: {person: Supervisor}) {
  return <article className="sup-card" data-color={person.color}>
    <div className="sup-card-content">
      <div className="sup-portrait">
        {person.portrait ? <img src={person.portrait} alt="" draggable={false} /> :
          <svg viewBox="0 0 240 250" aria-hidden="true">
            <circle cx="120" cy="82" r="48" fill="currentColor" opacity=".28" />
            <path d="M18 250v-19c0-47 33-83 102-83s102 36 102 83v19Z" fill="currentColor" opacity=".24" />
            <path d="M35 245v-14c0-40 28-73 85-73s85 33 85 73v14" fill="none" stroke="currentColor" opacity=".35" />
          </svg>}
        <span className="sup-light" aria-hidden="true" />
      </div>
      <h3>{person.name}</h3>
      <span className="sup-role">{person.role}</span>
    </div>
  </article>;
}

export function SupervisionBridge({targets}: {targets: TeamTarget[]}) {
  const timingStyle = {"--sup-reveal": T.reveal+"ms", "--sup-clear": T.clear+"ms", "--sup-decompose": T.decompose+"ms",
    "--sup-unit-duration": (T.scan-T.decompose)+"ms"} as CSSProperties;
  return <section className="supervision-bridge" aria-labelledby="sup-heading" style={timingStyle}>
    <div className="sup-title">
      <span>ACADEMIC SUPERVISION</span>
      <h2 id="sup-heading">Under the Supervision of</h2>
    </div>
    <div className="sup-pair">
      {supervisors.map(person => <SupervisionCard key={person.color} person={person}/>)}
      <span className="sup-connection" aria-hidden="true"/>
    </div>
    <svg className="sup-units" viewBox="0 0 1440 810" aria-hidden="true">
      {targets.map((target,i) => {
        const [sx,sy] = origins[i], dx = sx-target.x, dy = sy-target.y;
        const style = {"--dx": dx+"px", "--dy":dy+"px",
          "--mx": dx*.46+"px", "--my": (dy*.46 + (i<3?-58:48))+"px",
          "--sx": 42/target.w, "--sy": 28/target.h} as CSSProperties;
        return <g key={i} transform={"translate("+target.x+" "+target.y+")"}>
          <g className="sup-unit" data-origin={i===0||i===3?"gold":"cyan"} style={style}>
            <rect x={-target.w/2} y={-target.h/2} width={target.w} height={target.h} rx="6" className="sup-unit-shell" vectorEffect="non-scaling-stroke"/>
            <path d={"M"+(-target.w/2+12)+" "+(-target.h/2+14)+" H"+(target.w/2-12)} className="sup-unit-edge" vectorEffect="non-scaling-stroke"/>
            <circle r="3" className="sup-unit-core" vectorEffect="non-scaling-stroke"/>
          </g>
        </g>;
      })}
    </svg>
  </section>;
}
