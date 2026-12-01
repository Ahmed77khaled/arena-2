/** Illustrative Random Forest mechanics used by Slide 13.
 *  Every value here is a teaching example; none of it is measured X-IDS
 *  output and none of it comes from the project's experiments. */
export type ExampleLabel = "BENIGN" | "ATTACK";

/** Five fictional classifiers, in tree order, for the same illustrative flow. */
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

/** The shared feature pool the forest may split on. Names only, no values. */
export const FEATURES = [
  "RST FLAG",
  "BWD LEN",
  "PKT RATE",
  "FWD IAT",
  "DST PORT",
  "FLOW DUR",
] as const;

/** Which pool features each tree is allowed to consider (illustrative draws). */
export const FEATURE_DRAWS: readonly (readonly number[])[] = [
  [0, 2, 4],
  [1, 2, 5],
  [0, 3, 5],
  [1, 4, 5],
  [0, 2, 3],
];

/** Row indices of an eight-row training set, sampled with replacement. */
export const BOOTSTRAP_ROWS: readonly (readonly number[])[] = [
  [3, 0, 6, 3],
  [5, 1, 1, 7],
  [2, 6, 4, 2],
  [0, 4, 7, 7],
  [6, 3, 2, 5],
];
