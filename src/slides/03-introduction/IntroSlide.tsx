import type { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

const points = [
  {
    id: "01",
    tone: "traffic",
    title: "Network Traffic",
    body: "Every online action creates network traffic. We study its patterns, such as speed and size.",
    reveal: 1.1,
  },
  {
    id: "02",
    tone: "intrusion",
    title: "Network Intrusion",
    body: "Some traffic is normal; some tries to disrupt services or gain access.",
    reveal: 2.8,
  },
  {
    id: "03",
    tone: "automate",
    title: "Why Automate",
    body: "Too much traffic to check by hand. Machine learning helps identify suspicious patterns.",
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
      <div className="ml-chip reveal" style={at(3.8)}>
        <i /> <span className="scan-status"><span className="scan-active">ML ANALYZES FLOW FEATURES</span><span className="scan-complete">SCAN COMPLETE</span></span>
      </div>
      <div className="viz-label benign reveal" style={at(1.8)}>
        <i /> Normal traffic (BENIGN)
      </div>
      <div className="viz-label hostile reveal" style={at(2.8)}>
        <i /> Suspicious traffic (ATTACK)
      </div>
      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 03</span> &nbsp;/&nbsp; CONCEPTUAL TRAFFIC MODEL
      </div>
    </section>
  );
}
