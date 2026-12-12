import type { CSSProperties } from "react";
const at = (s: number) => ({ "--portal-at": s + "s" }) as CSSProperties;
const screenshot = import.meta.env.BASE_URL + "evidence/s20-projector.png";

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
            <div className="portal-capture">
              <img src={screenshot} alt="Recorded SentinalAI projector dashboard: 50 analyzed flows, 10 benign, 40 predicted attacks, 80 percent attack prediction share, traffic mix and top attack categories." width={1440} height={900} draggable={false}/>
              <span className="portal-focus portal-focus-metrics" aria-hidden="true"/>
              <span className="portal-focus portal-focus-charts" aria-hidden="true"/>
            </div>
            <i className="portal-scan" aria-hidden="true"/>
          </div>
        </div>
        <div className="portal-insights">
          <div className="portal-stage portal-kicker" style={at(3.3)}>RECORDED DEMO · 50 SAMPLED FLOWS</div>
          <div className="portal-stage portal-total" style={at(4)}><strong>50</strong><span>Analyzed flows</span></div>
          <div className="portal-stage portal-split" style={at(4.45)}>
            <div><strong className="portal-benign">10</strong><span>Benign predictions</span></div>
            <div><strong className="portal-attacks">40</strong><span>Predicted attacks</span></div>
          </div>
          <div className="portal-stage portal-detail" style={at(5.15)}><strong>18</strong><span>Predicted attack categories</span></div>
          <div className="portal-stage portal-detail" style={at(5.7)}><strong>80%</strong><span>Non-BENIGN prediction share</span></div>
          <div className="portal-stage portal-caveat" style={at(6.15)}>Sample output, not model accuracy.</div>
        </div>
      </div>
      <div className="portal-stage portal-take" style={at(6.45)}><strong>See the threat. Understand the traffic.</strong><span>Actual dashboard capture · XGBoost V4</span></div>
    </div>
  </section>;
}
