import { memo, type CSSProperties, type RefObject } from "react";
import { Materials } from "../components/Materials";
import { clusterCenters, clusterLinks } from "../../deck";
import { stars, nodes, edges, outline, facPts, tris } from "./geometry";

function Fade({ at, duration = 0.65 }: { at: number; duration?: number }) {
  return (
    <animate
      attributeName="opacity"
      from="0"
      to="1"
      begin={`${at}s`}
      dur={`${duration}s`}
      fill="freeze"
    />
  );
}
const pose = "translate(1020 380) rotate(4) skewY(-4) scale(1.03 1)";
// Invert the shield pose once so launches and destinations share its local SVG coordinates.
const tilt = (4 * Math.PI) / 180,
  cos = Math.cos(tilt),
  sin = Math.sin(tilt);
function toLocal(x: number, y: number) {
  x -= 1020;
  y -= 380;
  const u = cos * x + sin * y;
  return [u / 1.03, -sin * x + cos * y + Math.tan(tilt) * u];
}
function Packet({
  route,
  begin,
  duration,
  repeat = false,
}: {
  route: string;
  begin: number;
  duration: number;
  repeat?: boolean;
}) {
  const count = repeat ? "indefinite" : "1";
  return (
    <g opacity="0" className="packet">
      <animateMotion
        begin={`${begin}s`}
        dur={`${duration}s`}
        rotate="auto"
        repeatCount={count}
        fill="freeze"
      >
        <mpath href={`#${route}`} />
      </animateMotion>
      <animate
        attributeName="opacity"
        begin={`${begin}s`}
        dur={`${duration}s`}
        repeatCount={count}
        values="0;.9;.9;0"
        keyTimes="0;.12;.92;1"
        fill="freeze"
      />
      <ellipse cx="-6" rx="8" ry="1.4" fill="url(#packet-trail)" />
      <circle r="5.8" fill="url(#packet-halo)" />
      <circle r="1.65" fill="#c6ffff" />
    </g>
  );
}

// Sample the same Bézier path the renderer strokes, including its curved shoulders.
function makeFeeders() {
  const rim = document.createElementNS("http://www.w3.org/2000/svg", "path");
  rim.setAttribute("d", outline);
  const length = rim.getTotalLength(),
    used = new Set<number>();
  return Array.from({ length: 12 }, (_, i) => {
    const fraction = i / 12,
      { x, y } = rim.getPointAtLength(length * fraction);
    const distance = (p: number[]) => Math.hypot(p[0] - x, p[1] - y);
    const candidates = edges
      .flatMap(({ a, b }) => [
        [a, b],
        [b, a],
      ])
      .filter(
        ([a, b]) =>
          !used.has(a.i) &&
          distance(toLocal(a.x, a.y)) > distance(toLocal(b.x, b.y)) + 24 &&
          Math.hypot(...toLocal(b.x, b.y)) > Math.hypot(x, y),
      );
    const [a, b] = candidates.sort(
      (u, v) =>
        distance(toLocal(u[1].x, u[1].y)) - distance(toLocal(v[1].x, v[1].y)),
    )[0];
    used.add(a.i);
    const [ax, ay] = toLocal(a.x, a.y),
      [bx, by] = toLocal(b.x, b.y);
    const bend = Math.min(
      0.23,
      distance([bx, by]) / (3 * Math.hypot(bx - ax, by - ay)),
    );
    const path = `M${ax} ${ay}L${bx} ${by}Q${bx + (bx - ax) * bend} ${by + (by - ay) * bend} ${x} ${y}`;
    const arrival = 4.9 + fraction * 1.45,
      duration = 1.6 + a.k * 0.65;
    return { path, x, y, arrival, duration, begin: arrival - duration };
  });
}
const feeders = makeFeeders();
function Convergence() {
  return (
    <g className="convergence">
      {feeders.map(({ path, x, y, arrival, duration, begin }, i) => (
        <g key={i}>
          <path
            id={`feed-${i}`}
            d={path}
            fill="none"
            stroke="#57c8ff"
            strokeWidth=".8"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              begin={`${begin}s`}
              dur={`${duration + 0.25}s`}
              values="0;.27;.27;0"
              keyTimes="0;.3;.78;1"
            />
          </path>
          <Packet route={`feed-${i}`} begin={begin} duration={duration} />
          <circle cx={x} cy={y} r="2" fill="none" stroke="#99f4ff" opacity="0">
            <animate
              attributeName="r"
              begin={`${arrival - 0.12}s`}
              dur=".5s"
              from="2"
              to="9"
            />
            <animate
              attributeName="opacity"
              begin={`${arrival - 0.12}s`}
              dur=".5s"
              values="0;.72;0"
            />
          </circle>
        </g>
      ))}
    </g>
  );
}
function Shield() {
  return (
    <g transform={pose}>
      <Convergence />
      <g opacity="0">
        <Fade at={5.8} duration={1.1} />
        <path
          d={outline}
          fill="none"
          stroke="#1ba9ff"
          strokeWidth="11"
          filter="url(#shine)"
        />
        {[13, 10, 7, 4].map((x, i) => (
          <path
            key={x}
            d={outline}
            transform={`translate(${x} ${x * 0.28})`}
            fill="#093451"
            stroke={i % 2 ? "#0a507e" : "#3896c4"}
            strokeWidth="2"
          />
        ))}
        <path
          d={outline}
          fill="url(#metal)"
          stroke="#a9faff"
          strokeWidth="1.4"
        />
        <path
          d={outline}
          transform="scale(.954)"
          fill="#073456"
          stroke="#043154"
          strokeWidth="2"
        />
        <path
          d={outline}
          transform="scale(.921)"
          fill="url(#glass)"
          stroke="#68d5ff"
          strokeWidth="1.9"
        />
      </g>
      <path
        d={outline}
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="1"
        fill="none"
        stroke="#99f4ff"
        strokeWidth="1.8"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="1"
          to="0"
          begin="4.9s"
          dur="1.45s"
          fill="freeze"
        />
      </path>
      {tris.map((t, i) => (
        <polygon
          key={i}
          points={t
            .map((j) => facPts[j].map((v) => v * 0.91).join(","))
            .join(" ")}
          opacity="0"
          fill={i % 4 === 0 ? "#47baff" : "#022746"}
          fillOpacity={i % 4 === 0 ? 0.17 : 0.23}
          stroke="#57c8ff"
          strokeOpacity=".34"
          strokeWidth=".7"
        >
          <Fade at={6.25 + i * 0.042} duration={0.52} />
          <animateTransform
            attributeName="transform"
            type="translate"
            from={`${facPts[t[0]][0] * 0.045} ${facPts[t[0]][1] * 0.045}`}
            to="0 0"
            begin={`${6.25 + i * 0.042}s`}
            dur=".52s"
            calcMode="spline"
            keySplines=".2 .7 .3 1"
            fill="freeze"
          />
        </polygon>
      ))}
      {facPts.map(([x, y], i) => (
        <circle
          key={i}
          data-socket={i}
          cx={x * 0.91}
          cy={y * 0.91}
          r={i < 12 ? 1 : 2}
          opacity="0"
          fill="#7be9ff"
        >
          <Fade at={5.8 + i * 0.05} />
        </circle>
      ))}
      <g transform="translate(0 -3)" opacity="0">
        <Fade at={7.92} duration={0.64} />
        <path
          id="glyph"
          d="M-69 -59H-33L60 60H23ZM34 -59H69L18 5L0 -18ZM-23 14L-5 37L-23 60H-60Z"
          fill="url(#x)"
        />
        <use href="#glyph" filter="url(#blur)" opacity=".45">
          <animate
            attributeName="opacity"
            values=".45;1;.45"
            begin="8.06s"
            dur=".94s"
          />
        </use>
      </g>
    </g>
  );
}
export const PersistentNetworkBackground = memo(function PersistentNetworkBackground({
  svgRef,
}: {
  svgRef: RefObject<SVGSVGElement | null>;
}) {
  return (
    <svg
      ref={svgRef}
      className="world"
      viewBox="0 0 1440 810"
      aria-hidden="true"
    >
      <Materials />
      <g opacity="0">
        <Fade at={0} duration={1.55} />
        <ellipse cx="1045" cy="392" rx="540" ry="360" fill="url(#neb)" />
        <rect width="1440" height="810" fill="url(#grid)" />
        <g><animateTransform attributeName="transform" type="translate" begin="10s" dur="29s" values="0 0;-4 3;0 0" repeatCount="indefinite"/>
        {stars.map(([x, y, r, o], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={o} fill="#87d3ff" />
        ))}</g>
      </g>
      <g className="network-mesh">
      <animateTransform attributeName="transform" type="translate" begin="10s" dur="18s" values="0 0;3 -2;0 0" repeatCount="indefinite"/>
      {edges.map(({ a, b, d }, i) => {
        const [start, end] = i % 2 ? [a, b] : [b, a];
        const path = `M${start.x} ${start.y}L${end.x} ${end.y}`;
        return (
          <g key={i}>
            <path
              pathLength="1"
              id={`link-${i}`}
              d={path}
              fill="none"
              stroke="#34a9f6"
              strokeWidth={d < 90 ? 1.2 : 0.75}
              opacity={0.13 + a.k * 0.4}
              strokeDasharray="1"
              strokeDashoffset="1"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="1"
                to="0"
                begin={`${1 + a.k * 1.1}s`}
                dur="1.15s"
                fill="freeze"
              />
              {i % 11 === 0 && (
                <animate
                  attributeName="opacity"
                  begin="3.1s;4.9s;7.85s"
                  dur=".55s"
                  values={`${0.13 + a.k * 0.4};.75;${0.13 + a.k * 0.4}`}
                />
              )}
            </path>
            {i % 15 === 0 && d > 40 && (
              <Packet
                route={`link-${i}`}
                begin={2.1 + b.k}
                duration={1.45 + a.k * 1.2}
                repeat
              />
            )}
          </g>
        );
      })}
      {nodes.map(({ x, y, k, i }) => (
        <g key={i} opacity="0">
          <Fade at={0.2 + k * 0.9} />
          <circle
            cx={x}
            cy={y}
            r={k * 5 + 2}
            fill="#24abff"
            opacity=".6"
            filter="url(#blur)"
          />
          <circle
            cx={x}
            cy={y}
            r={k * 2.1 + 0.8}
            fill={k > 0.6 ? "#c6ffff" : "#3cb4f7"}
          />
        </g>
      ))}
      </g>
      <TeamClusters />
    </svg>
  );
});

function TeamClusters() {
  return <g className="cluster-layer">
    <g className="team-links" fill="none" stroke="#5fd3ea">
      {clusterLinks.map(({x1,y1,x2,y2},i)=>
        <path key={i} pathLength="1" d={`M${x1} ${y1}L${x2} ${y2}`} strokeOpacity=".5" strokeWidth="1" strokeDasharray="1" strokeDashoffset="1" style={{transitionDelay:`${560+i*90}ms`}}/>
      )}
    </g>
    {[7,19,43,61,30].map((index,i)=>{
    const origin=nodes[index];
    const nearest=nodes.filter(n=>n.i!==index).sort((a,b)=>Math.hypot(a.x-origin.x,a.y-origin.y)-Math.hypot(b.x-origin.x,b.y-origin.y)).slice(0,5);
    const radius=Math.max(...nearest.map(n=>Math.hypot(n.x-origin.x,n.y-origin.y)));
    const points=nearest.map(n=>[(n.x-origin.x)*50/radius,(n.y-origin.y)*50/radius]);
    const target=clusterCenters[i];
    return <g key={index} className="shared-cluster" style={{'--from':`translate(${origin.x}px,${origin.y}px) scale(.26)`, '--to':`translate(${target.x}px,${target.y}px) scale(.88)`, transitionDelay:`${i*40}ms`} as CSSProperties}>
      <circle className="cluster-orbit" r="61" fill="none" stroke="#4592ad" strokeOpacity=".38" strokeDasharray="2 7"/>
      {points.map(([x,y],j)=><g key={j}><path d={`M0 0L${x} ${y}L${points[(j+1)%5].join(' ')}`} stroke="#69d9ed" strokeOpacity=".62" fill="none"/><circle cx={x} cy={y} r={j%2?2.3:3.2} fill="#9ce9f5"/></g>)}
      <circle r="8" fill="url(#packet-halo)"/><circle r="3.2" fill="#c6ffff"/>
    </g>;
  })}</g>;
}

export const OpeningShieldSequence = memo(function OpeningShieldSequence({svgRef}:{svgRef:RefObject<SVGSVGElement|null>}) {
  return (<svg ref={svgRef} className="world shield-layer" viewBox="0 0 1440 810" aria-hidden="true">
      <g transform="translate(1020 620)" opacity="0">
        <Fade at={4} duration={2} />
        <ellipse
          rx="172"
          ry="24"
          fill="#177ffc"
          filter="url(#shine)"
          opacity=".48"
        />
        {[1, 0.81, 0.56, 0.29].map((s, i) => (
          <ellipse
            key={s}
            rx={195 * s}
            ry={28 * s}
            fill="none"
            stroke="#4dc7ff"
            opacity={0.16 + i * 0.06}
            strokeDasharray={i === 1 ? "2 6" : undefined}
          />
        ))}
      </g>
      <Shield />
    </svg>
  );
});
