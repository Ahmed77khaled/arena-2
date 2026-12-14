// S01-B remains an unnumbered opening phase. Enter on the original 1.5x logical clock.
// Hold indefinitely after reveal; only a deliberate cue starts the unchanged
// 2400ms logical exit sequence. Early cue waits for the link to fully reveal.
// Reduced motion holds until the cue, then hands off immediately.
export const SUPERVISION_TIMING = { reveal: 800, fullReveal: 4400, clear: 11250, decompose: 11650, distribute: 12350, team: 13150, scan: 13650 } as const;
