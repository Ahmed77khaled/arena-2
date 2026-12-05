/** Phase labels follow the original SVG clock, not a separate timer. */
export function openingPhaseAt(t: number): string {
  return t < 1 ? "Initializing network"
    : t < 2.5 ? "Linking nodes"
    : t < 3.6 ? "Classifying traffic"
    : t < 5 ? "Gathering particles"
    : t < 6.4 ? "Tracing perimeter"
    : t < 7.6 ? "Assembling facets"
    : t < 9 ? "Securing network"
    : "System online";
}
