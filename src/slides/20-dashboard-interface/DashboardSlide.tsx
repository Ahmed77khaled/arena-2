import type { CSSProperties } from "react";
const at = (s: number) => ({ "--portal-at": s + "s" }) as CSSProperties;

export function DashboardSlide({ active }: { active: boolean }) {
  return <section className="portal-slide" data-playing={active} aria-labelledby="portal-heading">
    <div className="deck-title reveal" style={{ "--at": ".15s" } as CSSProperties}>
      <div className="eyebrow"><em /> SYSTEM IMPLEMENTATION</div>
      <h2 id="portal-heading">Dashboard Interface</h2>
      <p className="deck-subtitle">From model predictions to readable insights</p>
    </div>
    <div className="slide-figure reveal" style={{ "--at": ".3s" } as CSSProperties}><span>FIG. 20</span></div>
    <div className="portal-body">
      <div className="portal-layout">
        <div className="portal-visual">
          <div className="portal-window">
            <svg className="portal-energy" viewBox="0 0 600 375" aria-hidden="true">
              <defs><radialGradient id="portal20-energy"><stop stopColor="#62e5ff" stopOpacity=".32"/><stop offset="1" stopColor="#62e5ff" stopOpacity="0"/></radialGradient></defs>
              <ellipse cx="300" cy="187.5" rx="240" ry="171" fill="url(#portal20-energy)"/>
              <g fill="none" stroke="#70dcf3" strokeWidth="1.5"><circle cx="300" cy="187.5" r="124" strokeDasharray="36 14 9 14"/><circle cx="300" cy="187.5" r="99" strokeDasharray="8 7"/><circle cx="300" cy="187.5" r="74" opacity=".5"/><path d="M300 115v-30M300 260v30M228 187.5h-30M372 187.5h30M300 146l35 14v32c0 22-35 39-35 39s-35-17-35-39v-32z"/></g>
              <path d="M23 62V23h44M533 23h44v39M23 313v39h44M533 352h44v-39" stroke="#9eeeff" strokeWidth="2" fill="none"/>
            </svg>
            <div className="portal-capture portal-concept">
              <svg className="portal-output-symbol" viewBox="0 0 600 375" role="img" aria-label="Conceptual illustration: network flow predictions become understandable insights, not the application interface.">
                <g fill="none" stroke="#366d82" strokeWidth="1.5"><circle cx="300" cy="178" r="112" strokeDasharray="8 10"/><circle cx="300" cy="178" r="91"/><path d="M105 178h104M391 178h104M300 269v35"/></g>
                <g fill="#0e2d40" stroke="#78d9ed" strokeWidth="2"><circle cx="105" cy="178" r="34"/><circle cx="495" cy="178" r="34"/><circle cx="300" cy="304" r="25"/><circle cx="300" cy="178" r="65"/></g>
                <g fill="none" stroke="#a1edff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M89 178l8 8 23-23"/><path d="M479 190v-24m0 24h32m-24-7 8-9 7 5 8-12"/><path d="M287 307l10 8 16-23"/><path d="M300 139l34 14v30c0 22-34 39-34 39s-34-17-34-39v-30z M283 178l12 12 23-26"/></g>
              </svg>
              <span className="portal-concept-label">CONCEPTUAL VIEW · NOT THE ACTUAL UI</span>
            </div>
            <i className="portal-scan" aria-hidden="true"/>
          </div>
        </div>
        <div className="portal-insights">
          <div className="portal-stage portal-kicker" style={at(3.3)}>WHAT THE USER CAN UNDERSTAND</div>
          <div className="portal-stage portal-output" style={at(4)}><strong>Traffic overview</strong><span>Summarized network flow predictions</span></div>
          <div className="portal-stage portal-output" style={at(4.7)}><strong>Predicted categories</strong><span>BENIGN and attack-related labels</span></div>
          <div className="portal-stage portal-output" style={at(5.4)}><strong>Model confidence</strong><span>Highest predicted class probability</span></div>
          <div className="portal-stage portal-caveat" style={at(6.15)}>Predictions are not confirmed incidents.</div>
        </div>
      </div>
      <div className="portal-stage portal-take" style={at(6.45)}><strong>See the intelligence in action.</strong><span>Actual application revealed in the next slide.</span></div>
    </div>
  </section>;
}
