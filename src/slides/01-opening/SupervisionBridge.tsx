import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { SUPERVISION_TIMING as T } from "./supervisionTiming";
import "./SupervisionBridge.css";

export type TeamTarget = { x: number; y: number; w: number; h: number };
const W = 1440, H = 810;
// The actual mounted grid determines the destinations. Offset geometry ignores
// the outgoing/incoming CSS transforms, and normalizes to the SVG viewBox.
export function measureTeamTargets(frame: HTMLElement): TeamTarget[] {
  const grid = frame.querySelector<HTMLElement>(".team-cards");
  const fw = frame.clientWidth, fh = frame.clientHeight;
  if (grid && fw && fh && grid.children.length === 5) {
    // Sum offset-parent coordinates rather than using transformed DOMRects:
    // the inactive slide is scaled/translated before the handoff.
    let gx = 0, gy = 0, node: HTMLElement | null = grid;
    while (node && node !== frame) {
      gx += node.offsetLeft; gy += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    if (node === frame) return Array.from(grid.children, child => {
      const card = child as HTMLElement;
      return { x: (gx + card.offsetLeft + card.offsetWidth / 2) * W / fw,
        y: (gy + card.offsetTop + card.offsetHeight / 2) * H / fh,
        w: card.offsetWidth * W / fw, h: card.offsetHeight * H / fh };
    });
  }
  // Responsive fallback matches the two CSS grid geometries.
  const desktop = typeof window === "undefined" || window.matchMedia("(min-width: 951px)").matches;
  const left = desktop ? .048 : .068, top = desktop ? .325 : .375;
  const height = desktop ? .52 : .415, row = desktop ? .475 : .4643;
  const width = W * (1 - 2*left), gap = width * (desktop ? .018 : .0225), col = (width - 5 * gap) / 6;
  const w = 2 * col + gap, h = H * height * row;
  return [[0,0],[2,0],[4,0],[1,1],[3,1]].map(([c,r]) => ({
    x: W * left + c * (col + gap) + w/2,
    y: H * top + (r ? H * height - h : 0) + h/2, w, h
  }));
}

type Supervisor = { name: string; role: string; color: "gold" | "cyan"; portrait?: string };
const supervisors: Supervisor[] = [
  { name: "Dr. Lamiaa Elmenshawy", role: "Project Supervisor", color: "gold", portrait: new URL("./portraits/lamiaa-menshawy.webp", import.meta.url).href },
  { name: "Eng. Aml Yasser", role: "Teaching Assistant", color: "cyan", portrait: new URL("./portraits/aml-yasser.webp", import.meta.url).href }
];
// Retain the actual image nodes across bridge unmounts and replays.
const portraitNodes = new Map<string, HTMLImageElement>();
function getPortraitNode(src: string) {
  let image = portraitNodes.get(src);
  if (!image) {
    image = new Image();
    image.alt = "";
    image.draggable = false;
    image.loading = "eager";
    image.decoding = "sync";
    image.src = src;
    portraitNodes.set(src, image);
  }
  return image;
}
// Decode the same nodes that will be displayed, not disposable preload copies.
export function preloadSupervisionPortraits() {
  for (const person of supervisors) {
    if (person.portrait) void getPortraitNode(person.portrait).decode().catch(() => {});
  }
}
// Source points: two inside each portrait card; the middle one in the connection.
const origins = [[392,360],[720,486],[1048,360],[392,570],[1048,570]] as const;

function SupervisionCard({person}: {person: Supervisor}) {
  const portraitRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const host = portraitRef.current;
    if (!host || !person.portrait) return;
    const image = getPortraitNode(person.portrait);
    host.prepend(image);
    return () => { if (image.parentNode === host) image.remove(); };
  }, [person.portrait]);
  return <article className="sup-card" data-color={person.color}>
    <div className="sup-card-content">
      <div className="sup-portrait" ref={portraitRef}>
        {person.portrait ? null :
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

export function SupervisionBridge({targets, exiting}: {targets: TeamTarget[]; exiting: boolean}) {
  const timingStyle = {"--sup-reveal": T.reveal+"ms", "--sup-clear": "0ms", "--sup-decompose": (T.decompose-T.clear)+"ms",
    "--sup-unit-duration": (T.scan-T.decompose)+"ms"} as CSSProperties;
  return <section className="supervision-bridge" data-supervision-phase={exiting ? "exiting" : "holding"} aria-labelledby="sup-heading" style={timingStyle}>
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
