/** Logical milliseconds; the shared 1.5x clock converts to wall time.
 * D90: preserve D88 start delay, then three real seconds of countdown.
 * Subsequent steps retain their original intervals. */
export const PRE_TIMING = {
  removeStart: 4900,
  removeEnd: 9400,
  conflictReveal: 9500,
  conflictStart: 10000,
  conflictEnd: 10450,
  mergeReveal: 10550,
  cleanedReveal: 10750,
  equationReveal: 11050,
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
