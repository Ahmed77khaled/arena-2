import type { CSSProperties, ReactNode } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* Node centres, shared with PipelineJourney (1440×810 frame). */
const ARCH: [number, number][] = [
  [134, 310], [634, 310], [1134, 310],
  [134, 465], [634, 465], [1134, 465],
  [134, 620], [634, 620], [1134, 620],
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
  // 03 Feature selection — sliders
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
  { name: "CIC-IDS2017 Dataset", zone: "ml" },
  { name: "Data Preprocessing", zone: "ml" },
  { name: "Feature Selection", zone: "ml" },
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

      <div className="zone-chip ml reveal" style={at(1.15)}>
        <i /> MACHINE LEARNING PIPELINE · NOTEBOOK
      </div>
      <div className="zone-chip app reveal" style={at(1.3)}>
        <i /> DEPLOYED SYSTEM · FASTAPI + REACT
      </div>

      <ol className="arch-nodes">
        {nodes.map((node, i) => {
          const [cx, cy] = ARCH[i];
          return (
            <li
              key={node.name}
              className="arch-node reveal"
              data-zone={node.zone}
              style={{
                ...at(0.9 + i * 0.42),
                left: `calc(${((cx / 1440) * 100).toFixed(4)}% - 2.0833cqw)`,
                top: `calc(${((cy / 810) * 100).toFixed(4)}% - 2.0833cqw)`,
              }}
            >
              <span className="arch-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={S}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[i]}
                </svg>
              </span>
              <span className="arch-label">
                <em>{i + 1}</em>
                <strong>{node.name}</strong>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
