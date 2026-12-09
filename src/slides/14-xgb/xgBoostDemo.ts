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
 *  Tree 02 → +0.6  → accumulated +0.4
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
 *  overlays and the SVG stage stay in lock-step. */
export const XGB_TIMING = {
  /** Narration strip: fade-in moments for stages 01–06 … */
  narration: [0.4, 1.8, 3.2, 4.8, 6.2, 7.6] as const,
  /** … and fade-out moments for stages 01–05 (stage 06 holds). */
  narrationOut: [1.5, 2.9, 4.4, 5.9, 7.3] as const,
  busIn: 0.5,
  packet: 0.7,
  initialScore: 1.9,
  tree1: 2.4,
  tree1Branches: 2.65,
  tree1Nodes: 2.9,
  tree1Contribution: 3.2,
  tree1Accumulated: 3.5,
  pulse1to2: 4.2,
  tree2: 4.4,
  tree2Branches: 4.65,
  tree2Nodes: 4.9,
  tree2Contribution: 5.2,
  tree2Accumulated: 5.5,
  pulse2to3: 6.0,
  tree3: 6.2,
  tree3Branches: 6.45,
  tree3Nodes: 6.7,
  tree3Contribution: 7.0,
  tree3Accumulated: 7.3,
  classification: 8.0,
  /** Stage 07: teaching rail, advantages, limitations, role. */
  teaching: 9.0,
  /** Final hold state — everything visible. */
  hold: 9.8,
} as const;
