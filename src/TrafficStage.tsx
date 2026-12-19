import { memo, type CSSProperties } from "react";
import { classifier, hosts, introLinks, packets, problemLinks, type Link } from "./traffic";

const translate = ([x, y]: readonly [number, number]) => `translate(${x}px, ${y}px)`;
const segment = ({ x1, y1, x2, y2 }: Link) => `M${x1} ${y1}L${x2} ${y2}`;

const corners = (x1: number, y1: number, x2: number, y2: number, s = 26) =>
  [
    `M${x1} ${y1 + s}V${y1}H${x1 + s}`,
    `M${x2 - s} ${y1}H${x2}V${y1 + s}`,
    `M${x2} ${y2 - s}V${y2}H${x2 - s}`,
    `M${x1 + s} ${y2}H${x1}V${y2 - s}`,
  ].join("");

/** Shared, always-mounted traffic network for slides 03 and 04; CSS drives every state. */
export const TrafficStage = memo(function TrafficStage() {
  let hostileIntro = 0;
  return (
    <svg className="world traffic-stage" viewBox="0 0 1440 810" aria-hidden="true">
      <defs>
        <linearGradient id="ml-beam" x1="0" x2="1">
          <stop offset="0" stopColor="#1690b6" stopOpacity="0" />
          <stop offset=".85" stopColor="#1690b6" stopOpacity=".16" />
          <stop offset="1" stopColor="#0d7287" stopOpacity=".55" />
        </linearGradient>
      </defs>

      <g className="ml-layer">
        <path d={corners(600, 150, 1345, 632)} fill="none" stroke="#2789a5" strokeOpacity=".7" strokeWidth="1.4" />
        <rect x="600" y="150" width="745" height="482" fill="none" stroke="#4290b3" strokeOpacity=".35" strokeDasharray="2 8" />
        <g className="ml-scan">
          <rect x="-80" y="151" width="80" height="480" fill="url(#ml-beam)" />
          <line x1="0" y1="151" x2="0" y2="631" stroke="#0d7287" strokeOpacity=".5" />
        </g>
        {hosts.map(({ id, kind, intro: [x, y] }) => (
          <circle
            key={id}
            className={`ml-ring ${kind}`}
            cx={x}
            cy={y}
            r={kind === "attacker" ? 18 : 15}
            pathLength="1"
          />
        ))}
      </g>

      <g className="problem-core">
        <line x1="720" y1="196" x2="720" y2="288" stroke="#d5dee2" strokeOpacity=".5" strokeDasharray="2 6" />
        <line x1="720" y1="356" x2="720" y2="636" stroke="#d5dee2" strokeOpacity=".5" strokeDasharray="2 6" />
        <g transform={`translate(${classifier[0]} ${classifier[1]})`}>
          <circle r="44" fill="#f6f8f9" opacity=".5" />
          <circle className="clf-ring" r="32" fill="none" stroke="#169eb6" strokeOpacity=".55" strokeDasharray="3 7" />
          <path d="M-32 0A32 32 0 0 1 32 0" fill="none" stroke="#169cb6" strokeOpacity=".0" />
          <path d="M0 -19L19 0L0 19L-19 0Z" fill="#f6f8f9" stroke="#0d7187" strokeWidth="1.4" />
          <path d="M0 -19L0 19" stroke="#b64316" strokeOpacity=".75" />
          <circle r="3.6" fill="#0d7c87" />
        </g>
      </g>

      <g className="links">
        {introLinks.map((l, i) => {
          const delay = l.hostile ? 2.8 + hostileIntro++ * 0.08 : 0.8 + i * 0.05;
          return (
            <path
              key={`i${i}`}
              className={`tlink ilink${l.hostile ? " hostile" : ""}`}
              d={segment(l)}
              pathLength="1"
              style={{ "--delay": `${delay}s` } as CSSProperties}
            />
          );
        })}
        {problemLinks.map((l, i) => (
          <path
            key={`p${i}`}
            className={`tlink plink${l.hostile ? " hostile" : ""}`}
            d={segment(l)}
            pathLength="1"
            style={{ "--delay": `${0.5 + i * 0.03}s` } as CSSProperties}
          />
        ))}
      </g>

      <g className="packets">
        {packets.map((p, i) => (
          <circle
            key={i}
            className={`pk pk-${p.slide} ${p.motion}${p.hostile ? " hostile" : ""}`}
            r={p.hostile ? 2.7 : 2.3}
            style={
              {
                "--x1": `${p.x1}px`,
                "--y1": `${p.y1}px`,
                "--x2": `${p.x2}px`,
                "--y2": `${p.y2}px`,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </g>

      <g className="hosts">
        {hosts.map((h, i) => (
          <g
            key={h.id}
            className={`host ${h.kind}`}
            style={
              {
                "--from": translate(h.from),
                "--intro": translate(h.intro),
                "--problem": translate(h.problem),
                "--obj": translate(h.obj),
                "--arch": translate(h.arch),
                "--i": i,
              } as CSSProperties
            }
          >
            <circle className="halo" r="13" />
            <circle className="ring" r="7.5" />
            <circle className="core" r="3.2" />
          </g>
        ))}
      </g>
    </svg>
  );
});
