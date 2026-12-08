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

/* Stage name (technical) → plain-language purpose → preserved technical
   fact. Understanding first, terminology second. */
const stages = [
  {
    n: "01",
    title: "Analyze",
    purpose: "Understand the traffic",
    detail: "CIC-IDS2017 flow records",
  },
  {
    n: "02",
    title: "Extract",
    purpose: "Find the useful clues",
    detail: "84 numeric flow features",
  },
  {
    n: "03",
    title: "Train",
    purpose: "Train and compare models",
    detail: "Decision Tree · Random Forest · XGBoost",
  },
  {
    n: "04",
    title: "Detect",
    purpose: "Tell normal from attacks",
    detail: "BENIGN + 26 attack classes",
  },
  {
    n: "05",
    title: "Deliver",
    purpose: "Explain results clearly",
    detail: "CSV upload → FastAPI → React dashboard",
  },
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
              left: `calc(${((OBJ_X[i] / 1440) * 100).toFixed(4)}% - 8.15%)`,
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
            <div className="obj-copy">
              <h3>{stage.title}</h3>
            <p className="obj-purpose">{stage.purpose}</p>
            <span className="obj-detail">{stage.detail}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="obj-takeaway reveal" style={at(4.55)}>
        <p>
          Turn millions of network flows into{" "}
          <strong>clear, trustworthy answers</strong> — automatically.
        </p>
      </div>
    </section>
  );
}
