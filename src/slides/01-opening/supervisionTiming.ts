// S01-B is an internal opening phase, never a numbered deck slide.
// Logical milliseconds run at MOTION_RATE=1.5: reveal complete at 2.5s,
// fully readable for 5s, then 1.6s to release the team handoff.
// Reduced motion keeps its 5s static hold.
export const SUPERVISION_TIMING = { reveal: 800, clear: 11250, decompose: 11650, distribute: 12350, team: 13150, scan: 13650, staticHold: 5000 } as const;
