/** Five fictional classifier outputs used solely to explain majority voting. */
export type ExampleLabel = "BENIGN" | "ATTACK";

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
