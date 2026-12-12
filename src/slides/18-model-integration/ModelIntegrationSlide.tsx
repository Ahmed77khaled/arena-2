import type { CSSProperties } from "react";
import { projectResults, verifiedIntegration } from "../../shared/data/projectResults";

const at = (seconds: number) => ({ "--mi-at": `${seconds}s` }) as CSSProperties;

const genericParts = [
  { label: "Trained Model", description: "Keeps the patterns learned in training", reveal: 6.02 },
  { label: "Input Rules", description: "Prepare new inputs the same way", reveal: 6.72 },
  { label: "Class Mapping", description: "Gives the model’s output a readable label", reveal: 7.42 },
];

const savedV4Parts = [
  { label: "XGBoost V4", description: "Saved trained classifier", reveal: 6.02 },
  { label: "Preprocessing Adapter", description: "Prepares and orders model inputs", reveal: 6.72 },
  { label: "Label Encoder", description: "Decodes class IDs into labels", reveal: 7.42 },
];

function TrainingFlow() {
  return (
    <svg className="mi-training-flow" viewBox="0 0 216 86" aria-hidden="true">
      <g className="mi-flow-line">
        <path d="M54 19H74L100 43M54 43H100M54 67H74L100 43M100 43H133m-9-7 9 7-9 7" />
        <path d="M160 27 181 43 160 59M181 43 201 29m-20 14 20 14" />
      </g>
      <g className="mi-example">
        <rect x="9" y="12" width="45" height="14" rx="3" />
        <rect x="9" y="36" width="45" height="14" rx="3" />
        <rect x="9" y="60" width="45" height="14" rx="3" />
      </g>
      <path className="mi-sample-marks" d="M16 19h14m-14 24h14m-14 24h14" />
      <path className="mi-sample-tags" d="M36 19h10m-10 24h10m-10 24h10" />
      <g className="mi-pattern">
        <circle cx="160" cy="27" r="5" /><circle cx="160" cy="59" r="5" />
        <circle cx="181" cy="43" r="7" /><circle cx="201" cy="29" r="5" /><circle cx="201" cy="57" r="5" />
      </g>
    </svg>
  );
}

export function ModelIntegrationSlide({ active }: { active: boolean }) {
  const evidence = verifiedIntegration(projectResults);
  // Pinned saved-V4 source description, not a verified rebuilt runtime claim.
  const savedV4 = projectResults.status === "pending" && !evidence;
  const parts = savedV4 ? savedV4Parts : genericParts;

  return (
    <section className="mi-slide" aria-labelledby="mi-heading" data-playing={active} data-verified={!!evidence} data-saved-v4={savedV4}>
      <div className="deck-title reveal" style={{ "--at": "0.15s" } as CSSProperties}>
        <div className="eyebrow"><em /> SYSTEM IMPLEMENTATION</div>
        <h2 id="mi-heading">Model Integration</h2>
        <p className="deck-subtitle">How X-IDS reuses what the model learned</p>
      </div>
      <div className="slide-figure reveal" style={{ "--at": "0.3s" } as CSSProperties}><span>FIG. 18</span></div>

      <div className="mi-body">
        <div className="mi-context mi-stage" style={at(.45)}>
          <span className="mi-status">{evidence ? "Compatibility evidence verified" : savedV4 ? "V4 source reviewed · Runtime check pending" : "Implementation evidence pending"}</span>
        </div>

        <div className="mi-main">
          <div className="mi-domain mi-training mi-stage" style={at(.65)}>
            <span className="mi-kicker">Offline Training</span>
            <h3>Learn from labeled network data</h3>
            <TrainingFlow />
            <div className="mi-flow-caption"><span>Labeled examples</span><span>Learned patterns</span></div>
          </div>

          <div className="mi-link mi-stage" style={at(1.28)} aria-hidden="true">
            <span>Save</span><span className="mi-rail" /><span className="mi-packet" />
          </div>

          <div className="mi-package mi-stage" style={at(1.7)}>
            <div className="mi-package-heading">
              <h3>Saved Model Package</h3>
              <span>Schematic</span>
            </div>
            <div className="mi-tray">
              <div className="mi-lid" aria-hidden="true"><span /></div>
              <ol className="mi-parts" aria-label="Conceptual parts of the saved model package">
                {parts.map((part) => (
                  <li className="mi-part mi-stage" key={part.label} style={at(part.reveal)}>
                    <span className="mi-part-tab" aria-hidden="true" />
                    <div><strong>{part.label}</strong><small>{part.description}</small></div>
                  </li>
                ))}
              </ol>
            </div>
            <small className="mi-schematic-note">{savedV4 ? "Schematic grouping of separate saved files." : "These parts may be stored together or separately."}</small>
          </div>

          <div className="mi-link mi-stage" style={at(7.85)} aria-hidden="true">
            <span>Load</span><span className="mi-rail" /><span className="mi-packet" />
          </div>

          <div className="mi-domain mi-runtime mi-stage" style={at(8.03)}>
            <span className="mi-kicker">Application</span>
            <h3>Reuse for new traffic</h3>
            <ol className="mi-inference" aria-label="How a new prediction is made">
              <li className="mi-stage" style={at(8.33)}>{savedV4 ? "New flow · 88 fields" : "New traffic"}</li>
              <li className="mi-stage" style={at(8.83)}>{savedV4 ? "84 ordered features" : "Saved model"}</li>
              <li className="mi-stage" style={at(9.33)}>{savedV4 ? <><span>V4 → decoded label</span><small>27 possible classes</small></> : "Prediction"}</li>
            </ol>
          </div>
        </div>

        <div className="mi-take mi-stage" style={at(9.85)}>
          <strong>Train once. Reuse for new predictions.</strong>
          <span>Next, how the application serves predictions.</span>
        </div>
      </div>
    </section>
  );
}
