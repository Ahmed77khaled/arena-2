/* ═══ Slide 11 — Machine Learning Approach ════════════════════════════
   Shell: deck title + figure caption + SVG pipeline + HTML overlays for the
   model cards, count-up numbers, takeaway, baseline note and the cinematic
   question. Choreography is fully automatic; the slide stays readable after. */

import { CSSProperties } from "react";
import { useCountUp } from "../../shared/hooks/useCountUp";
import { MLTrainingFlow } from "./MLTrainingFlow";
import { ModelSymbol, ModelKind } from "../../shared/components/ModelSymbol";

const pctX = (x: number) => `${((x / 1440) * 100).toFixed(4)}%`;
const pctY = (y: number) => `${((y / 810) * 100).toFixed(4)}%`;
const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;
/* Round before formatting so the counter animates through whole numbers only
   (no fractional flicker), while landing exactly on the target value. */
const comma = (n: number) => Math.round(n).toLocaleString("en-US");

type ModelDef = {
  kind: ModelKind;
  title: string;
  sub: string;
  color: string;
  y: number;
};

/* Cards sit below the deck-title band (top >= ~220) so the Decision Tree
   card never collides with the "Machine Learning Approach" heading. */
const MODELS: ModelDef[] = [
  { kind: "dt", title: "DECISION TREE", sub: "class_weight = 'balanced'", color: "#4bdcf5", y: 220 },
  { kind: "rf", title: "RANDOM FOREST", sub: "ensemble of trees", color: "#6b8af0", y: 332 },
  { kind: "xgb", title: "XGBOOST", sub: "boosted sequence", color: "#b48cff", y: 444 },
];

const CARD_X = 680;
const CARD_W = 210;
const CARD_H = 92;

export function MLApproachSlide({ active }: { active: boolean }) {
  const flowsRef = useCountUp(active, 2084722, 0, 1000, 1000, comma);
  const trainRef = useCountUp(active, 1667777, 0, 2300, 900, comma);
  const testRef = useCountUp(active, 416945, 0, 2600, 900, comma);

  return (
    <section className="ml-slide" aria-labelledby="ml-heading">
      <div className="deck-title reveal" style={at(0.15)}>
        <div className="eyebrow">
          <em /> MODELING STRATEGY
        </div>
        <h2 id="ml-heading">Machine Learning Approach</h2>
        <p className="deck-subtitle">Learn on 80% of the data. Test on the other 20%.</p>
      </div>

      <div className="slide-figure reveal" style={at(0.3)}>
        <span>FIG. 11</span>&nbsp;/&nbsp; SUPERVISED LEARNING PIPELINE
      </div>

      <MLTrainingFlow />

      {/* ── Model cards (HTML overlays over the SVG bus) ── */}
      {MODELS.map((m, i) => (
        <div
          key={m.kind}
          className="ml-card reveal"
          style={{
            ...at(3.0 + i * 0.3),
            left: pctX(CARD_X),
            top: pctY(m.y),
            width: `${(CARD_W / 1440) * 100}%`,
            height: `${(CARD_H / 810) * 100}%`,
            borderColor: m.color,
          }}
        >
          <span
            className="ml-card-sym ml-sym-g"
            style={{ "--md": `${3.1 + i * 0.3}s` } as CSSProperties}
          >
            <ModelSymbol kind={m.kind} />
          </span>
          <span className="ml-card-txt">
            <strong style={{ color: m.color }}>{m.title}</strong>
            <em className="ml-mono">{m.sub}</em>
          </span>
        </div>
      ))}

      {/* ── Decision-Tree attention glow (cinematic question anchor) ── */}
      <div
        className="ml-card-glow reveal"
        style={{
          ...at(5.2),
          left: pctX(CARD_X - 6),
          top: pctY(220 - 6),
          width: `${((CARD_W + 12) / 1440) * 100}%`,
          height: `${((CARD_H + 12) / 810) * 100}%`,
        }}
      />

      {/* ── Central dataset counter (Stage A) ── */}
      <div className="ml-core-count" style={{ left: pctX(255), top: pctY(395) }}>
        <span className="ml-count-main reveal" style={at(0.5)} ref={flowsRef}>
          2,084,722
        </span>
        <span className="ml-count-cap reveal" style={at(0.5)}>
          FLOWS
        </span>
      </div>

      {/* ── Feature / class chips (Stage A) ── */}
      <div className="ml-chip reveal" style={{ ...at(1.4), left: pctX(150), top: pctY(488) }}>
        <strong>84</strong> NUMERIC FEATURES
      </div>
      <div className="ml-classlabel reveal" style={{ ...at(1.6), left: pctX(460), top: pctY(488) }}>
        <strong>27</strong> ENCODED CLASSES
      </div>
      <div className="ml-classsub reveal" style={{ ...at(1.8), left: pctX(460), top: pctY(520) }}>
        labels 0–26
      </div>

      {/* ── Split counters (Stage B) ── */}
      <div className="ml-split-count ml-train" style={{ left: pctX(505), top: pctY(356) }}>
        <span className="reveal" style={at(2.3)} ref={trainRef}>
          1,667,777
        </span>
      </div>
      <div className="ml-split-count ml-test" style={{ left: pctX(490), top: pctY(620) }}>
        <span className="reveal" style={at(2.5)} ref={testRef}>
          416,945
        </span>
      </div>

      {/* All closing copy belongs in one aligned band below the test stream. */}
      <div className="ml-summary-band">
        <div className="ml-summary-copy">
          <p className="ml-take reveal" style={at(4.8)}>
            Same Data Split. Fair Model Comparison.
          </p>
          <p className="ml-baseline reveal" style={at(4.2)}>
            Start with one balanced Decision Tree, then compare it with Random Forest and XGBoost.
          </p>
        </div>
        <div className="ml-question reveal" style={at(5.3)}>
          How does a machine make a decision?
        </div>
      </div>
    </section>
  );
}
