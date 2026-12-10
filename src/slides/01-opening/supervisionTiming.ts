// S01-B is an internal opening phase, never a numbered deck slide.
// Logical milliseconds run at MOTION_RATE=1.5: reveal complete at 2.5s,
// fully readable for 6s, then 1.6s to release the team handoff.
// Reduced motion keeps its 6s static hold.
export const SUPERVISION_TIMING = { reveal: 800, clear: 12750, decompose: 13150, distribute: 13850, team: 14650, scan: 15150, staticHold: 6000 } as const;
