/** Simplified two-class additive-score example, not trained model output.
 * Integer tenths prevent floating-point rounding in the teaching example. */
export const BASE = -10;
export const CORRECTIONS = [8, 6, 6] as const;
export const SCORE_STEPS = CORRECTIONS.reduce<number[]>((scores, delta) => [...scores, scores[scores.length - 1] + delta], [BASE]);
export const FINAL_SCORES = { BENIGN: -SCORE_STEPS[3], PORTSCAN: SCORE_STEPS[3] } as const;
export const EXAMPLE_CLASS = FINAL_SCORES.PORTSCAN > FINAL_SCORES.BENIGN ? "PORTSCAN" : "BENIGN";
export function signedScore(value: number) {
  return (value >= 0 ? "+" : "−") + (Math.abs(value) / 10).toFixed(1);
}
