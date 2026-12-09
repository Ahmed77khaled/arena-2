/** Illustrative Random Forest data used ONLY to explain the algorithm.
 *
 *  Nothing here comes from the X-IDS project: the five votes are fictional
 *  and every visual that shows them is labelled as an illustrative example.
 *  Training code and hyperparameters deliberately live in the XGBoost
 *  section of the deck, not on this slide.
 */

export type ExampleLabel = "BENIGN" | "ATTACK";

/** The five fictional classifier outputs: 3 BENIGN, 2 ATTACK. */
export const DEMO_PREDICTIONS: readonly ExampleLabel[] = [
  "BENIGN", "ATTACK", "BENIGN", "ATTACK", "BENIGN",
];

export function majorityVote(votes: readonly ExampleLabel[]) {
  if (!votes.length) throw new Error("A vote requires at least one tree");
  const counts = new Map<ExampleLabel, number>();
  for (const vote of votes) counts.set(vote, (counts.get(vote) ?? 0) + 1);
  let label = votes[0];
  let count = 0;
  for (const [candidate, tally] of counts) {
    if (tally > count) {
      label = candidate;
      count = tally;
    }
  }
  return { label, count, total: votes.length };
}

/** Per-tree bootstrap sample glyph: 3 of 6 dots lit — same sample size,
 *  different members, so each tree "sees" a different draw. */
export const SAMPLE_PATTERNS: readonly (readonly boolean[])[] = [
  [true, false, true, false, true, false],
  [false, true, true, true, false, false],
  [true, true, false, false, false, true],
  [false, false, true, true, true, false],
  [true, false, false, false, true, true],
];

/** Per-split random feature subset: 2 of 3 feature pips considered. */
export const FEATURE_SUBSETS: readonly (readonly boolean[])[] = [
  [true, true, false],
  [false, true, true],
  [true, false, true],
  [false, true, true],
  [true, true, false],
];

/** Shared choreography clock (seconds from slide entry) so the HTML
 *  overlays and the SVG stage stay in lock-step. */
export const RF_TIMING = {
  /** Narration strip: fade-in moments for stages 01–04 … */
  narration: [0.45, 2.85, 4.12, 5.95] as const,
  /** … and fade-out moments for stages 01–03 (stage 04 holds). */
  narrationOut: [2.45, 3.75, 5.55] as const,
  busIn: 0.45,
  packet: 0.7,
  seedStem: 1.6,
  seedTree: 1.8,
  seedCaption: 2.75,
  pills: [3.15, 3.35] as const,
  bloom: 3.2,
  dropPacket: 4.15,
  vote: 4.45,
  tally: 5.0,
  conduit: 5.1,
  meter: 6.15,
  result: 7.12,
  question: 7.7,
  shine: 7.95,
} as const;
