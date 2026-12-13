/** Logical milliseconds; the shared 1.5x clock converts to wall time.
 * D88: one extra real second before removal, then four real seconds of countdown.
 * Subsequent steps retain their original intervals. */
export const PRE_TIMING = {
  removeStart: 4900,
  removeEnd: 10900,
  conflictReveal: 11000,
  conflictStart: 11500,
  conflictEnd: 11950,
  mergeReveal: 12050,
  cleanedReveal: 12250,
  equationReveal: 12550,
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
