import type { CSSProperties, ReactNode } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* Journey stage x positions, shared with PipelineJourney (1440-wide frame). */
const OBJ_X = [198, 459, 721, 984, 1246];

const S = 1.7; // stroke weight for the custom icon set

const icons: ReactNode[] = [
  // 01 Analyse — magnifier over a flow waveform
  <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.4 15.4 20.5 20.5" />
    <path d="M7.3 11.6 9.2 8.6l1.9 4 2.1-4.6 1.7 3.6" />
  </>,
  // 02 Extract — funnel
  <path d="M4 5h16l-6 7v6.5l-4-2.2V12z" />,
  // 03 Train — decision tree
  <>
    <circle cx="12" cy="5" r="2" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
    <path d="M12 7v3.6M12 10.6 6.9 16.2M12 10.6l5.1 5.6" />
  </>,
  // 04 Detect — shield with alert pulse
  <>
    <path d="M12 3.2l7 2.7v5.4c0 4.3-2.9 8-7 9.7-4.1-1.7-7-5.4-7-9.7V5.9z" />
    <path d="M8.4 12.2h1.9l1.3-2.5 1.7 4.3 1.3-2.6h1.6" />
  </>,
  // 05 Deliver — dashboard window with upload
  <>
    <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
    <path d="M3.5 9.2h17" />
    <path d="M12 16.6v-5.2M9.7 13.7 12 11.4l2.3 2.3" />
  </>,
];

const stages = [
  { n: "01", title: "Analyze", desc: "Study real-world traffic records (CIC-IDS2017)." },
  { n: "02", title: "Extract", desc: "Use 84 measurements to describe each flow." },
  { n: "03", title: "Train", desc: "Compare three machine learning models." },
  { n: "04", title: "Detect", desc: "Identify normal traffic or one of 26 attack types." },
  { n: "05", title: "Deliver", desc: "Show predictions in an easy-to-use dashboard." },
];

export function ObjectivesSlide() {
  return (
    <section className="obj-slide" aria-labelledby="obj-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> PROJECT ROADMAP
        </div>
        <h2 id="obj-heading">Project Objectives</h2>
      </div>

      <div className="obj-meta reveal" style={at(0.55)}>
        <span>DOMAIN: ARTIFICIAL INTELLIGENCE &amp; CYBERSECURITY</span>
        <span>CATEGORY: MACHINE LEARNING – CLASSIFICATION</span>
      </div>

      <ol className="obj-stages">
        {stages.map((stage, i) => (
          <li
            key={stage.n}
            className="obj-stage reveal"
            style={{
              ...at(0.5 + i * 0.75),
              left: `calc(${((OBJ_X[i] / 1440) * 100).toFixed(4)}% - 9%)`,
            }}
          >
            <span className="stage-pill">{stage.n}</span>
            <span className="stage-icon" aria-hidden="true">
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
            <h3>{stage.title}</h3>
            <p>{stage.desc}</p>
          </li>
        ))}
      </ol>
      <div className="obj-takeaway reveal" style={at(3.8)}>
        <strong>From raw network data to a clear security decision.</strong>
        <span>Upload a CSV file and view the predicted traffic class.</span>
      </div>
    </section>
  );
}
