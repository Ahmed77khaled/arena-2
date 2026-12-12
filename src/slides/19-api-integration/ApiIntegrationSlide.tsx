import type { CSSProperties } from "react";

const at = (s: number) => ({ "--api-at": `${s}s` }) as CSSProperties;

function Rail({ label, delay, reverse = false }: { label: string; delay: number; reverse?: boolean }) {
  return <div className={`api-rail api-stage ${reverse ? "api-reverse" : ""}`} style={at(delay)}>
    <span className="api-rail-label">{label}</span>
    <span className="api-line" aria-hidden="true"><i className="api-pulse" /></span>
  </div>;
}

export function ApiIntegrationSlide({ active }: { active: boolean }) {
  return <section className="api-slide" aria-labelledby="api-heading" data-playing={active}>
    <div className="deck-title reveal" style={{ "--at": ".15s" } as CSSProperties}>
      <div className="eyebrow"><em /> SYSTEM IMPLEMENTATION</div>
      <h2 id="api-heading">API Integration</h2>
      <p className="deck-subtitle">How the application gets a prediction</p>
    </div>
    <div className="slide-figure reveal" style={{ "--at": ".3s" } as CSSProperties}><span>FIG. 19</span></div>
    <div className="api-body">
      <div className="api-context api-stage" style={at(.45)}>
        <span>SCHEMATIC · REQUEST / RESPONSE</span>
        <span className="api-status">Source reviewed · Runtime check pending</span>
      </div>
      <div className="api-journey">
        <div className="api-node api-client api-stage" style={at(.65)}>
          <h3>React Frontend</h3>
          <div className="api-input api-slot api-stage" style={at(1.05)}>
            <svg viewBox="0 0 64 46" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="56" height="10" rx="2"/><rect x="4" y="18" width="56" height="10" rx="2"/><rect x="4" y="32" width="56" height="10" rx="2"/><path d="M12 9h23m-23 14h30m-30 14h19"/></g></svg>
            <strong>Flow record</strong><small>88 fields</small>
          </div>
          <div className="api-output api-slot api-stage" style={at(7.15)}>
            <span className="api-output-mark" aria-hidden="true">↳</span>
            <strong>Prediction</strong><small>Label + confidence</small>
          </div>
        </div>
        <div className="api-links">
          <Rail label="POST /predict" delay={1.55} />
          <Rail label="JSON response" delay={6.35} reverse />
        </div>
        <div className="api-node api-gateway api-stage" style={at(2.25)}>
          <h3>FastAPI</h3><span className="api-role">Backend service</span>
          <div className="api-gate-top api-slot api-stage" style={at(2.65)}>
            <strong>Validate &amp; prepare</strong><small>Saved preprocessing</small>
          </div>
          <div className="api-gate-bottom api-slot api-stage" style={at(5.85)}>
            <strong>Return result</strong><small>Label + confidence</small>
          </div>
        </div>
        <div className="api-links">
          <Rail label="84 ordered features" delay={3.35} />
          <Rail label="Model output" delay={5.15} reverse />
        </div>
        <div className="api-node api-model api-stage" style={at(4.05)}>
          <h3>XGBoost V4</h3>
          <div className="api-model-core api-stage" style={at(4.4)}>
            <svg viewBox="0 0 120 76" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 14 60 38 16 62M60 38 104 14M60 38 104 62"/><circle cx="16" cy="14" r="7"/><circle cx="16" cy="62" r="7"/><circle cx="60" cy="38" r="11"/><circle cx="104" cy="14" r="7"/><circle cx="104" cy="62" r="7"/></g></svg>
            <strong>Run inference</strong><small>Predict &amp; decode</small>
          </div>
        </div>
      </div>
      <div className="api-take api-stage" style={at(7.65)}>
        <strong>One flow in. One prediction back.</strong>
        <span>Illustrative flow, not a live API result.</span>
      </div>
    </div>
  </section>;
}
