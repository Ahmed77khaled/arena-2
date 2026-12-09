/** Illustrative XGBoost data used ONLY to explain gradient boosting.
 *
 *  Nothing here comes from the X-IDS project: the additive scores are
 *  fictional and every visual that shows them is labelled as a teaching
 *  example. The deployed XGBoost classifier handles 27 classes; this
 *  slide shows a simplified two-class toy example.
 */

export type ClassLabel = "BENIGN" | "PORTSCAN";

/** A single sequential-tree contribution step. */
export interface BoostStep {
  /** Which tree index this contribution comes from (1-based display label). */
  tree: number;
  /** Additive contribution of this tree to the illustrated class score. */
  contribution: number;
  /** Accumulated score AFTER this tree's contribution is added. */
  accumulated: number;
}

/** Toy two-class additive scores — not probabilities or actual X-IDS results.
 *
 *  Initial Portscan score: -1.0
 *  Tree 01 → +0.8  → accumulated -0.2
 *  Tree 02 → +0.6  → accumulated +0.4  ← score becomes positive here
 *  Tree 03 → +0.6  → accumulated +1.0
 */
export const INITIAL_SCORE = -1.0;

export const BOOST_STEPS: readonly BoostStep[] = [
  { tree: 1, contribution: 0.8, accumulated: -0.2 },
  { tree: 2, contribution: 0.6, accumulated: 0.4 },
  { tree: 3, contribution: 0.6, accumulated: 1.0 },
];

/** Final illustrative class scores after all three contributions. */
export const FINAL_SCORES: Readonly<Record<ClassLabel, number>> = {
  BENIGN: -1.0,
  PORTSCAN: 1.0,
};

export function predictedClass(scores: Record<ClassLabel, number>): ClassLabel {
  let best: ClassLabel = "BENIGN";
  let bestScore = -Infinity;
  for (const [label, score] of Object.entries(scores) as [ClassLabel, number][]) {
    if (score > bestScore) {
      best = label;
      bestScore = score;
    }
  }
  return best;
}

/** Compute the accumulated score at any step index. */
export function accumulatedScoreAt(stepIndex: number): number {
  if (stepIndex < 0) return INITIAL_SCORE;
  return BOOST_STEPS[Math.min(stepIndex, BOOST_STEPS.length - 1)].accumulated;
}

/** Shared choreography clock (seconds from slide entry) so the HTML
 *  overlays and the SVG stage stay in lock-step.
 *
 *  Tightened from the original to prevent desktop-projector timeout:
 *  total runtime under 9s so every finite CSS animation completes
 *  well before the 30s browser-QA deadline. */
export const XGB_TIMING = {
  /** Narration strip: fade-in moments for stages 01–06 … */
  narration: [0.4, 1.6, 2.8, 4.1, 5.3, 6.5] as const,
  /** … and fade-out moments for stages 01–05 (stage 06 holds). */
  narrationOut: [1.3, 2.5, 3.8, 5.0, 6.2] as const,
  busIn: 0.4,
  packet: 0.6,
  initialScore: 1.5,
  tree1: 2.0,
  tree1Branches: 2.2,
  tree1Nodes: 2.45,
  tree1Contribution: 2.7,
  tree1Accumulated: 2.95,
  pulse1to2: 3.4,
  tree2: 3.55,
  tree2Branches: 3.75,
  tree2Nodes: 3.95,
  tree2Contribution: 4.15,
  tree2Accumulated: 4.35,
  pulse2to3: 4.7,
  tree3: 4.85,
  tree3Branches: 5.05,
  tree3Nodes: 5.25,
  tree3Contribution: 5.45,
  tree3Accumulated: 5.65,
  classification: 6.8,
  /** Stage 07: teaching rail, advantages, limitations, role. */
  teaching: 7.4,
  /** Final hold state — everything visible. */
  hold: 8.2,
} as const;
