import { memo, type CSSProperties } from "react";
import { classifier, hosts, introLinks, packets, problemLinks, type Link } from "../visuals/traffic";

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
        {/* Proposal 1: the same soft trail is mirrored on the return pass.
            No box shadow or expensive SVG blur filter. */}
        <linearGradient id="ml-beam" x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0" stopColor="#4bdcf5" stopOpacity="0" />
          <stop offset=".35" stopColor="#4bdcf5" stopOpacity=".025" />
          <stop offset=".7" stopColor="#4bdcf5" stopOpacity=".09" />
          <stop offset=".94" stopColor="#70deef" stopOpacity=".23" />
          <stop offset="1" stopColor="#a1f0ff" stopOpacity=".36" />
        </linearGradient>
        <linearGradient id="ml-core-aura" x1="0%" x2="100%">
          <stop offset="0" stopColor="#4bdcf5" stopOpacity="0" />
          <stop offset=".5" stopColor="#4bdcf5" stopOpacity=".23" />
          <stop offset="1" stopColor="#4bdcf5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ml-beam-end-fade" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset=".045" stopColor="white" />
          <stop offset=".955" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="ml-beam-mask" maskUnits="userSpaceOnUse" x="-90" y="150" width="180" height="482">
          <rect x="-90" y="150" width="180" height="482" fill="url(#ml-beam-end-fade)" />
        </mask>
        <clipPath id="ml-beam-bounds" clipPathUnits="userSpaceOnUse">
          <rect x="600" y="150" width="745" height="482" />
        </clipPath>
      </defs>

      <g className="ml-layer">
        <path d={corners(600, 150, 1345, 632)} fill="none" stroke="#4fb8d6" strokeOpacity=".7" strokeWidth="1.4" />
        <rect x="600" y="150" width="745" height="482" fill="none" stroke="#2a5c72" strokeOpacity=".35" strokeDasharray="2 8" />
        <g clipPath="url(#ml-beam-bounds)">
          <g className="ml-scan">
            <g mask="url(#ml-beam-mask)">
              <rect className="ml-trail-forward" x="-60" y="150" width="60" height="482" fill="url(#ml-beam)" />
              <rect className="ml-trail-reverse" x="-60" y="150" width="60" height="482" fill="url(#ml-beam)" transform="scale(-1 1)" />
              <rect x="-9" y="150" width="18" height="482" fill="url(#ml-core-aura)" />
              <line className="ml-beam-core" x1="0" y1="150" x2="0" y2="632" stroke="#bff4ff" strokeWidth="1.8" strokeOpacity=".92" />
            </g>
          </g>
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
        <line x1="720" y1="196" x2="720" y2="288" stroke="#3d6b80" strokeOpacity=".5" strokeDasharray="2 6" />
        <line x1="720" y1="356" x2="720" y2="636" stroke="#3d6b80" strokeOpacity=".5" strokeDasharray="2 6" />
        <g transform={`translate(${classifier[0]} ${classifier[1]})`}>
          <circle r="44" fill="#0a2131" opacity=".5" />
          <circle className="clf-ring" r="32" fill="none" stroke="#7fdff0" strokeOpacity=".55" strokeDasharray="3 7" />
          <path d="M-32 0A32 32 0 0 1 32 0" fill="none" stroke="#5fd8ef" strokeOpacity=".0" />
          <path d="M0 -19L19 0L0 19L-19 0Z" fill="#081a28" stroke="#cdf6ff" strokeWidth="1.4" />
          <path d="M0 -19L0 19" stroke="#ff8a5c" strokeOpacity=".75" />
          <circle r="3.6" fill="#e9fdff" />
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
