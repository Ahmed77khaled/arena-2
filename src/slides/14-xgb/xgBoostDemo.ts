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

/** Shared choreography clock (seconds from slide entry) for the
 *  five-scene "From Error to Detection" cinematic story.
 *
 *  Scene 01 (0-2s): Initial prediction with error visualization
 *  Scene 02 (2-3.5s): Error analysis, gradient signals
 *  Scene 03 (3.5-7s): Sequential tree building with improvement
 *  Scene 04 (7-8s): Training → Prediction transition, MODEL READY
 *  Scene 05 (8-10s): Live detection, score indicator, classification
 *
 *  Total runtime 10s to prevent timeout and allow smooth animation. */
export const XGB_TIMING = {
  /** Scene 01: Initial prediction and error visualization */
  scene01Start: 0.3,
  errorMatrix: 0.6,
  errorHighlight: 1.2,

  /** Scene 02: Gradient signals */
  scene02Start: 2.0,
  gradientSignal1: 2.3,
  gradientSignal2: 2.8,

  /** Scene 03: Sequential tree building */
  tree1: 3.5,
  tree1Branches: 3.7,
  tree1Nodes: 3.9,
  tree1Contribution: 4.2,
  tree1Accumulated: 4.4,
  gradient1to2: 4.7,

  tree2: 4.9,
  tree2Branches: 5.1,
  tree2Nodes: 5.3,
  tree2Contribution: 5.5,
  tree2Accumulated: 5.7,
  gradient2to3: 6.0,

  tree3: 6.2,
  tree3Branches: 6.4,
  tree3Nodes: 6.6,
  tree3Contribution: 6.8,
  tree3Accumulated: 7.0,

  /** Scene 04: Training → Prediction transition */
  scene04Start: 7.3,
  modelReady: 7.6,
  newFlow: 7.9,

  /** Scene 05: Live detection and classification */
  scoreIndicator: 8.2,
  markerInitial: 8.4,
  markerStep1: 8.7,
  markerStep2: 9.0,
  markerStep3: 9.3,
  classification: 9.6,

  /** Supporting content: advantages, limitations, role */
  supporting: 10.0,
  hold: 10.5,
} as const;
