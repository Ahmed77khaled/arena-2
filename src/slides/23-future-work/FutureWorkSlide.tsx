import type { CSSProperties } from "react";
import { MOTION_RATE } from "../../shared/hooks/motionTiming";
import { Mark } from "../../shared/visuals/Mark";

const at = (seconds: number) => ({ "--fw-at": `${seconds * MOTION_RATE}s` }) as CSSProperties;

function CurrentSystem() {
  return (
    <div className="fw-origin fw-stage" style={at(0)} aria-label="Current X-IDS system within its evidence boundary">
      <svg className="fw-boundary" viewBox="0 0 220 250" aria-hidden="true">
        <ellipse cx="110" cy="125" rx="100" ry="116" />
        <path className="fw-origin-shield" d="M110 55 150 71v30c0 35-18 61-40 76-22-15-40-41-40-76V71Z" />
        <path className="fw-origin-shield-inner" d="M110 69 138 81v20c0 25-12 44-28 56-16-12-28-31-28-56V81Z" />
      </svg>
      <div className="fw-origin-content">
        <Mark />
        <strong>X-IDS</strong>
        <span>Current system</span>
      </div>
      <span className="fw-origin-tag">EVIDENCE BOUNDARY</span>
    </div>
  );
}

function NetworkGlyph() {
  return (
    <svg className="fw-glyph fw-network-glyph" viewBox="0 0 190 78" aria-hidden="true">
      <g className="fw-glyph-lines">
        <path d="M18 39 43 15 70 39 43 63Z M70 39 96 15 123 39 96 63Z M70 39H96" />
        <path className="fw-glyph-dashed" d="M123 39H166" />
      </g>
      <g className="fw-glyph-nodes">
        <circle cx="18" cy="39" r="5" />
        <circle cx="43" cy="15" r="5" />
        <circle cx="70" cy="39" r="6" />
        <circle cx="43" cy="63" r="5" />
        <circle cx="96" cy="15" r="5" />
        <circle cx="123" cy="39" r="6" />
        <circle cx="96" cy="63" r="5" />
        <circle className="fw-node-external" cx="166" cy="39" r="7" />
      </g>
    </svg>
  );
}

function RareAttackGlyph() {
  return (
    <svg className="fw-glyph fw-rare-glyph" viewBox="0 0 190 78" aria-hidden="true">
      <rect className="fw-sample-boundary" x="7" y="8" width="126" height="62" rx="15" />
      <g className="fw-glyph-nodes">
        <circle cx="24" cy="27" r="5" />
        <circle cx="48" cy="27" r="5" />
        <circle cx="72" cy="27" r="5" />
        <circle cx="96" cy="27" r="5" />
        <circle cx="24" cy="51" r="5" />
        <circle cx="48" cy="51" r="5" />
        <circle cx="72" cy="51" r="5" />
        <circle cx="96" cy="51" r="5" />
        <circle className="fw-node-rare" cx="119" cy="27" r="5.5" />
        <circle className="fw-node-rare fw-node-rare-last" cx="119" cy="51" r="5.5" />
      </g>
      <path className="fw-glyph-arrow" d="M143 39H178m-8-7 8 7-8 7" />
    </svg>
  );
}

function MonitoringGlyph() {
  return (
    <svg className="fw-glyph fw-monitor-glyph" viewBox="0 0 190 78" aria-hidden="true">
      <g className="fw-glyph-lines fw-monitor-lines">
        <path d="M5 18H68M5 39H68M5 60H68M111 18H184M111 39H184M111 60H184" />
      </g>
      <rect className="fw-validation-gate" x="69" y="7" width="40" height="64" rx="7" />
      <path className="fw-validation-mark" d="M78 25H100M78 39H100M78 53H100" />
      <g className="fw-monitor-packets">
        <circle cx="19" cy="18" r="3.5" />
        <circle cx="40" cy="39" r="3.5" />
        <circle cx="57" cy="60" r="3.5" />
      </g>
      <g className="fw-monitor-output">
        <circle cx="122" cy="18" r="3.5" />
        <circle cx="145" cy="39" r="3.5" />
        <circle cx="168" cy="60" r="3.5" />
      </g>
    </svg>
  );
}

export function FutureWorkSlide({ active }: { active: boolean }) {
  return (
    <section className="fw-slide" aria-labelledby="fw-title" data-playing={active}>
      <div className="deck-title fw-title fw-stage" style={at(0)}>
        <div className="eyebrow"><em /> FUTURE RESEARCH / PROPOSED DIRECTIONS</div>
        <h2 id="fw-title">Future Work</h2>
      </div>

      <div className="fw-meta fw-stage" style={at(0.15)}>
        <span className="fw-figure">FIG. 23</span>
        <span className="fw-status">PROPOSED / NOT IMPLEMENTED</span>
      </div>

      <div className="fw-body" role="group" aria-label="Three proposed future research directions expanding outward from the current X-IDS evidence boundary. A longer-term IPS possibility is conditional on validation.">
        <svg className="fw-routes" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
          <path className="fw-route fw-route-trunk" pathLength="1" d="M220 210H280" style={at(0.8)} />
          <path className="fw-route" pathLength="1" d="M280 210C342 210 350 55 430 55H455" style={at(0.9)} />
          <path className="fw-route" pathLength="1" d="M280 210C342 210 365 180 430 180H455" style={at(0.9)} />
          <path className="fw-route" pathLength="1" d="M280 210C342 210 350 305 430 305H455" style={at(0.9)} />
          <circle className="fw-route-node fw-route-node-top" cx="455" cy="55" r="5" />
          <circle className="fw-route-node fw-route-node-middle" cx="455" cy="180" r="5" />
          <circle className="fw-route-node fw-route-node-bottom" cx="455" cy="305" r="5" />
          <path className="fw-ips-route fw-stage" d="M1045 305C1100 305 1090 385 1150 385" style={at(5.5)} />
        </svg>

        <CurrentSystem />

        <div className="fw-lane fw-lane-network fw-stage" style={at(1.7)}>
          <div className="fw-lane-copy">
            <h3>Test on New Networks</h3>
            <p>External validation</p>
          </div>
          <NetworkGlyph />
        </div>

        <div className="fw-lane fw-lane-rare fw-stage" style={at(3)}>
          <div className="fw-lane-copy">
            <h3>Improve Rare-Attack Detection</h3>
            <p>More representative examples</p>
          </div>
          <RareAttackGlyph />
        </div>

        <div className="fw-lane fw-lane-monitor fw-stage" style={at(4.2)}>
          <div className="fw-lane-copy">
            <h3>Real-Time Monitoring</h3>
            <p>Validate live inputs</p>
          </div>
          <MonitoringGlyph />
        </div>

        <div className="fw-ips fw-stage" style={at(5.5)}>
          <span className="fw-ips-kicker">LONG-TERM POSSIBILITY</span>
          <div className="fw-ips-pill">
            <i aria-hidden="true" />
            <span><strong>Explore IPS</strong><small>After validation</small></span>
          </div>
        </div>
      </div>

      <div className="fw-takeaway fw-stage" style={at(6.5)}>
        <span>Validate.</span><span>Improve.</span><span>Extend.</span>
      </div>
    </section>
  );
}
