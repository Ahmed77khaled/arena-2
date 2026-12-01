import type { CSSProperties } from "react";
import { attackCategories } from "../../shared/data/traffic";
import { useCountUp } from "../../shared/hooks/useCountUp";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

export function ProblemSlide({ active }: { active: boolean }) {
  const benignShare = useCountUp(active, 75.3, 1, 700, 1200);
  const attackClasses = useCountUp(active, 26, 0, 800, 1100);
  return (
    <section className="problem-slide" aria-labelledby="problem-heading">
      <div className="deck-title reveal" style={at(0.1)}>
        <div className="eyebrow">
          <em /> CLASSIFICATION CHALLENGE
        </div>
        <h2 id="problem-heading">Problem Statement</h2>
      </div>

      <div className="stream-tag reveal" style={at(0.55)}>
        <i /> BENIGN STREAM
      </div>
      <ul className="attack-chips" aria-label="Attack categories">
        {attackCategories.map((category, i) => (
          <li key={category} className="reveal" style={at(0.75 + i * 0.1)}>
            {category}
          </li>
        ))}
      </ul>

      <article className="traffic-panel benign reveal" style={at(0.5)} aria-labelledby="benign-heading">
        <div className="panel-stat">
          <span className="stat-value" aria-hidden="true">
            <span ref={benignShare}>75.3</span>
            <small>%</small>
          </span>
          <span className="sr-only">75.3%</span>
          <span className="stat-label">of the test set</span>
        </div>
        <div className="panel-text">
          <h3 id="benign-heading">BENIGN Traffic</h3>
          <ul>
            <li>Normal user and service activity.</li>
            <li>Majority class: 75.3% of the test set.</li>
            <li>Must not be flagged by mistake.</li>
          </ul>
        </div>
      </article>

      <article className="traffic-panel hostile reveal" style={at(0.6)} aria-labelledby="malicious-heading">
        <div className="panel-stat">
          <span className="stat-value" aria-hidden="true">
            <span ref={attackClasses}>26</span>
          </span>
          <span className="sr-only">26</span>
          <span className="stat-label">attack classes</span>
        </div>
        <div className="panel-text">
          <h3 id="malicious-heading">Malicious Traffic</h3>
          <ul>
            <li>DoS / DDoS, Portscan, Botnet, Infiltration.</li>
            <li>Brute force (FTP/SSH) and web attacks.</li>
            <li>Detecting the category matters: 26 attack classes.</li>
          </ul>
        </div>
      </article>

      <p className="challenge reveal" style={at(1.1)}>
        <span className="challenge-label">Challenge:</span> tell them apart, and name the attack, at scale.
      </p>
      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 04</span> &nbsp;/&nbsp; CONCEPTUAL SPLIT
      </div>
    </section>
  );
}
