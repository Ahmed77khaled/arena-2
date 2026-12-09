// Display-only short names for the team introduction. Full member records,
// portrait IDs and presenter membership remain unchanged in deck.ts.
// Preserve approved presentation topics for later restoration. Presentation topics are visible.
export const showPresentationTopics = true;
export const teamDisplay: Readonly<Record<string, { name: string; role: string }>> = {
  "01": { name: "Abdul Rahman Nasr", role: "Introduction & System Architecture" },
  "02": { name: "Ahmed Elfalah", role: "Dataset & Data Preprocessing" },
  "03": { name: "Amr Elrefaiy", role: "ML Models & Evaluation" },
  "04": { name: "Amr Elmowafy", role: "System Implementation & Live Demo" },
  "05": { name: "Aya Ahmed Mosleh", role: "" },
};
