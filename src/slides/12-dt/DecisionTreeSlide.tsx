/* ═══ Slide 12 — Decision Tree: a cinematic, interactive explanation ═════
   Shell: deck title + seed symbol (reused DT identity) + SVG tree + HTML
   overlays for Stage-B callouts, the explanatory panel, Stage-C feature
   conditions, the illustration-only classification, and the final question.
   Choreography is fully automatic and replays on every (re)entry. */

import { CSSProperties } from "react";
import { DecisionTreeViz } from "./DecisionTreeViz";
import { ModelSymbol } from "../../shared/components/ModelSymbol";

const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;
const pctY = (y: number) => `${((y / 810) * 100).toFixed(4)}%`;
const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
// C12-02: keep existing callout anchors and increase legibility in both display modes.
const calloutType: CSSProperties = {
  fontFamily: "Arial, sans-serif", fontSize: "max(9px, 1.5cqw)",
  fontWeight: 700, lineHeight: 1.15, letterSpacing: 0,
};

export function DecisionTreeSlide({ active }: { active: boolean }) {
  return (
    <section className="dt-slide" aria-labelledby="dt-heading">
      <div className="deck-title reveal" style={at(0.2)}>
        <div className="eyebrow">
          <em /> MODEL EXPLANATION
        </div>
        <h2 id="dt-heading">Decision Tree</h2>
        <p className="deck-subtitle">One Tree. One Decision.</p>
      </div>

      <DecisionTreeViz />

      {/* Seed: the small cyan DT symbol expands into the root. */}
      <div className="dt-seed" style={{ left: pctX(640), top: pctY(180) }}>
        <ModelSymbol kind="dt" />
      </div>

      {/* ── Stage B: structure callouts ── */}
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(2.6), left: pctX(482), top: pctY(112), width: "22%", maxWidth: "none", textAlign: "center" }}>
        Root Node — first question.
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(2.9), left: pctX(82), top: pctY(340), width: "15%" }}>
        Decision Nodes — ask yes/no questions.
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(3.2), left: pctX(790), top: pctY(228), width: "22%", maxWidth: "none", textAlign: "center" }}>
        Branches — possible answers.
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(3.5), left: pctX(75), top: pctY(602), width: "20%", textAlign: "center" }}>
        Leaf Nodes — final class.
      </div>

      {/* C12-03: matched side columns, outside the tree's central lane.
          Keep all original copy until the separately approved text-reduction step. */}
      <div className="dt-panel dt-comparison dt-advantages reveal" style={{ ...at(3.0), left: pctX(72), top: pctY(220), width: pctX(256) }}>
        <h4>Advantages</h4>
        <ul>
          <li>Easy to follow.</li>
          <li>Shows why it chose a class.</li>
        </ul>
      </div>
      <div className="dt-panel dt-comparison dt-limitations reveal" style={{ ...at(3.0), left: pctX(1112), top: pctY(220), width: pctX(256) }}>
        <h4>Limitations</h4>
        <ul>
          <li>Can memorise training data (overfit).</li>
          <li>Small data changes can alter the tree.</li>
        </ul>
        <p className="dt-def">
          A tree asks simple questions about traffic until it reaches a decision.
        </p>
        <p className="dt-role">Role in X-IDS: baseline model.</p>
      </div>

      {/* ── Stage C: feature conditions (illustrative) ── */}
      <div className="dt-cond reveal" style={{ ...at(5.8), left: pctX(508), top: pctY(250) }}>
        RST Flag Count &gt; 0?
      </div>
      <div className="dt-cond reveal" style={{ ...at(7.5), left: pctX(790), top: pctY(266), width: "max-content", textAlign: "center" }}>
        Bwd Packet Length Max &gt; threshold?
      </div>

      {/* ── Classification result (illustrative only) ── */}
      <div className="dt-class reveal" style={{ ...at(9.0), left: pctX(905), top: pctY(580), width: "27%" }}>
        <strong>Illustrative Example → BENIGN</strong>
        <span>Illustrative path — not an actual model prediction.</span>
      </div>

      {/* ── Final cinematic question ── */}
      <div className="dt-question reveal" style={{ ...at(9.4), left: "30%", top: pctY(642), width: "40%" }}>
        What if one tree isn't enough?
      </div>
    </section>
  );
}
