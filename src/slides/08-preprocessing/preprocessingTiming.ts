/** Logical milliseconds; the shared 1.5x clock converts to wall time. */
export const PRE_TIMING = {
  removeStart: 3400,
  removeEnd: 6100,
  conflictReveal: 6200,
  conflictStart: 6700,
  conflictEnd: 7150,
  mergeReveal: 7250,
  cleanedReveal: 7450,
  equationReveal: 7750,
} as const;

export function remainingRowsAt(ms: number): number {
  const t = PRE_TIMING;
  if (ms < t.removeStart) return 2_099_976;
  if (ms < t.removeEnd) {
    // Linear countdown: make the removal of 15,253 rows visibly readable.
    const progress = (ms - t.removeStart) / (t.removeEnd - t.removeStart);
    return 2_099_976 - Math.floor(15_253 * progress);
  }
  if (ms < t.conflictEnd) return 2_084_723;
  return 2_084_722;
}
