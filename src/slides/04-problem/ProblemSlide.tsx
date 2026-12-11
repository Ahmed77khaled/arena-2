import type { CSSProperties } from "react";
import { attackCategories } from "../../shared/data/traffic";
import { useCountUp } from "../../shared/hooks/useCountUp";
import { TEACHING_MOTION_RATE } from "../../shared/hooks/motionTiming";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

export function ProblemSlide({ active }: { active: boolean }) {
  const benignShare = useCountUp(active, 75.4, 1, 700, 1200, undefined, TEACHING_MOTION_RATE);
  const attackClasses = useCountUp(active, 26, 0, 1450, 1100, undefined, TEACHING_MOTION_RATE);
  return (
    <section className="problem-slide" aria-labelledby="problem-heading">
      <div className="deck-title reveal" style={at(0.1)}>
        <div className="eyebrow">
          <em /> CLASSIFICATION CHALLENGE
        </div>
        <h2 id="problem-heading">Problem Statement</h2>
      </div>

      <div className="stream-tag reveal" style={at(0.55)}>
        <i /> NORMAL TRAFFIC
      </div>
      <ul className="attack-chips" aria-label="Attack categories">
        {attackCategories.map((category, i) => (
          <li key={category} className="reveal" style={at(0.75 + i * 0.25)}>
            {category}
          </li>
        ))}
      </ul>

      <article className="traffic-panel benign reveal" style={at(0.5)} aria-labelledby="benign-heading">
        <div className="panel-stat">
          <span className="stat-value" aria-hidden="true">
            <span ref={benignShare}>75.4</span>
            <small>%</small>
          </span>
          <span className="sr-only">75.4%</span>
          <span className="stat-label">of the test set</span>
        </div>
        <div className="panel-text">
          <h3 id="benign-heading">Normal Traffic (BENIGN)</h3>
          <ul>
            <li>Everyday user activity.</li>
            <li>75.4% of test traffic.</li>
            <li>Minimize false alarms.</li>
          </ul>
        </div>
      </article>

      <article className="traffic-panel hostile reveal" style={at(1.2)} aria-labelledby="malicious-heading">
        <div className="panel-stat">
          <span className="stat-value" aria-hidden="true">
            <span ref={attackClasses}>26</span>
          </span>
          <span className="sr-only">26</span>
          <span className="stat-label">attack-related labels</span>
        </div>
        <div className="panel-text">
          <h3 id="malicious-heading">Malicious Traffic</h3>
          <ul>
            <li>Floods, scans and botnets.</li>
            <li>Break-in attempts and web attacks.</li>
            <li>Predict the traffic class.</li>
          </ul>
        </div>
      </article>

      <p className="challenge reveal" style={at(2.7)}>
        <span className="challenge-label">Challenge:</span> Identify attack-related traffic while minimizing false alarms.
      </p>
      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 04</span> &nbsp;/&nbsp; CONCEPTUAL SPLIT
      </div>
    </section>
  );
}
