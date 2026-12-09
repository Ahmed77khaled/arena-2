/* ═══ Slide 12 — Decision Tree: a cinematic, interactive explanation ═════
   Shell: deck title + seed symbol (reused DT identity) + SVG tree + HTML
   overlays for Stage-B callouts, the explanatory panel, Stage-C feature
   conditions, the illustration-only classification, and the final question.
   Choreography is fully automatic and replays on every (re)entry. */

import { CSSProperties } from "react";
import { DecisionTreeViz } from "./DecisionTreeViz";
import { ModelSymbol } from "../../shared/visuals/ModelSymbol";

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
      <div className="dt-seed" style={{ left: pctX(720), top: pctY(180) }}>
        <ModelSymbol kind="dt" />
      </div>

      {/* ── Stage B: structure callouts ── */}
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(2.6), left: pctX(562), top: pctY(112), width: "22%", maxWidth: "none", textAlign: "center" }}>
        Root Node — first question.
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(2.9), left: pctX(72), top: pctY(285), width: pctX(240), maxWidth: "none", textAlign: "left" }}>
        <span className="dt-decision-name">Decision Nodes</span>
        <span className="dt-decision-detail">Ask Yes/No questions</span>
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(3.2), left: pctX(1020), top: pctY(212), width: pctX(300), maxWidth: "none", textAlign: "center" }}>
        Branches — possible answers.
      </div>
      <div className="dt-callout reveal" style={{ ...calloutType, ...at(3.5), left: pctX(126), top: pctY(590), width: "20%", maxWidth: "none", textAlign: "center" }}>
        Leaf Nodes — final class.
      </div>

      {/* User revision: Decision Nodes above Advantages; D49 aligns both panels on one horizontal level, keeping the D48 outward clearance. */}
      <div className="dt-panel dt-comparison dt-advantages reveal" style={{ ...at(3.0), left: pctX(26), top: pctY(350), width: pctX(256) }}>
        <h4>Advantages</h4>
        <ul>
          <li>Easy to follow.</li>
          <li>Shows why it chose a class.</li>
        </ul>
      </div>
      <div className="dt-panel dt-comparison dt-limitations reveal" style={{ ...at(3.0), left: pctX(1158), top: pctY(350), width: pctX(256) }}>
        <h4>Limitations</h4>
        <ul>
          <li>Can memorise training data (overfit).</li>
          <li>Small data changes can alter the tree.</li>
        </ul>
      </div>

      {/* ── Stage C: feature conditions (illustrative) ── */}
      <div className="dt-cond reveal" style={{ ...at(5.8), left: pctX(620), top: pctY(270), width: pctX(200), textAlign: "center" }}>
        RST Flag Count &gt; 0?
      </div>
      <div className="dt-cond reveal" style={{ ...at(7.5), left: pctX(730), top: pctY(365), width: pctX(224), textAlign: "center" }}>
        Bwd Packet Length Max &gt; threshold?
      </div>

      {/* ── Classification result (illustrative only) ── */}
      <div className="dt-class reveal" style={{ ...at(9.0), left: pctX(990), top: pctY(580), width: pctX(360) }}>
        <strong>Illustrative Example → BENIGN</strong>
        <span>Illustrative path — not an actual model prediction.</span>
      </div>

      {/* ── Final cinematic question ── */}
      <div className="dt-question reveal" style={{ ...at(9.4), left: "26%", top: pctY(642), width: "48%" }}>
        What if one tree isn't enough?
      </div>
    </section>
  );
}
