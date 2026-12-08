import type { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/* Simple meaning first, scientific term second — written for an audience
   with no networking or security background. */
const points = [
  {
    id: "01",
    tone: "traffic",
    title: "Network Traffic",
    body: "Every login, call or download between devices is one network flow.",
    reveal: 1.1,
  },
  {
    id: "02",
    tone: "intrusion",
    title: "Network Intrusion",
    body: "Most flows are normal; an intrusion hides an attack inside them.",
    reveal: 2.8,
  },
  {
    id: "03",
    tone: "automate",
    title: "Why Automate",
    body: "Millions of flows pass daily. Machine learning learns normal, flags the rest.",
    reveal: 3.8,
  },
];

export function IntroSlide() {
  return (
    <section className="intro-slide" aria-labelledby="intro-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> NETWORK SECURITY CONTEXT
        </div>
        <h2 id="intro-heading">Introduction</h2>
      </div>
      <ol className="intro-points">
        {points.map((p) => (
          <li key={p.id} className={`reveal ${p.tone}`} style={at(p.reveal)}>
            <span className="point-index">{p.id}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="intro-takeaway reveal" style={at(3.9)}>
        <p>
          X-IDS watches this traffic <strong>automatically</strong> — and flags
          the attacks.
        </p>
      </div>
      <div className="ml-chip reveal" style={at(3.8)}>
        <i /> <span className="scan-status"><span className="scan-active">ML ANALYSIS LAYER</span><span className="scan-complete">SCAN COMPLETE</span></span>
      </div>
      <div className="viz-label benign reveal" style={at(1.8)}>
        <i /> Normal traffic (BENIGN)
      </div>
      <div className="viz-label hostile reveal" style={at(2.8)}>
        <i /> Malicious traffic: bursts, floods, scans
      </div>
      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 03</span> &nbsp;/&nbsp; CONCEPTUAL TRAFFIC MODEL
      </div>
    </section>
  );
}
