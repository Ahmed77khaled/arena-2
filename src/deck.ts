export const plannedSlideCount = 24;
export const slides = [
  { id: 'opening', title: 'Opening', transition: 'gather' },
  { id: 'team', title: 'Our Team', transition: 'distribute' },
  { id: 'intro', title: 'Introduction', transition: 'reorganize' },
  { id: 'problem', title: 'Problem Statement', transition: 'split' },
  { id: 'objectives', title: 'Project Objectives', transition: 'expand' },
  { id: 'architecture', title: 'System Architecture', transition: 'morph' },
  { id: 'dataset', title: 'Dataset Overview', transition: 'accumulate' },
  { id: 'preprocessing', title: 'Data Preprocessing', transition: 'morph' },
  { id: 'features', title: 'Features (X) and Target (y)', transition: 'split' },
  { id: 'imbalance', title: 'Target Classes and Imbalance', transition: 'distribute' },
  { id: 'ml', title: 'Machine Learning Approach', transition: 'gather' },
  { id: 'dt', title: 'Decision Tree', transition: 'gather' },
  { id: 'rf', title: 'Random Forest', transition: 'distribute' },
  { id: 'xgb', title: 'XGBoost', transition: 'gather' },
  { id: 'comparison', title: 'Model Comparison', transition: 'reorganize' },
  { id: 'confusion', title: 'Confusion Matrix', transition: 'reorganize' },
  { id: 'importance', title: 'Feature Importance', transition: 'distribute' },
  { id: 'integration', title: 'Model Integration', transition: 'gather' },
  { id: 'api', title: 'API Integration', transition: 'reorganize' },
  { id: 'dashboard', title: 'Dashboard Interface', transition: 'expand' },
  { id: 'demo', title: 'System Demonstration', transition: 'reorganize' },
  { id: 'limitations', title: 'Limitations', transition: 'reorganize', number: 22 },
  { id: 'future-work', title: 'Future Work', transition: 'distribute', number: 23 },
  { id: 'conclusion', title: 'Conclusion', transition: 'gather', number: 24 },
] as const;

// Draft navigation visits built slides only; retain final numbering across gaps.
// The closing card is a navigation stop, not a numbered academic slide.
export const presentationSlides = [...slides, {id:'closing',title:'Thank You',transition:'gather'}] as const;
export const closingPosition = presentationSlides.length - 1;
export const slideNumbers = slides.map((slide, index) => 'number' in slide ? slide.number : index + 1);
export function slideNumber(position: number) { return slideNumbers[position]; }

export type Member = {
  id: string;
  name: string;
  /** Original project role and responsibilities. */
  role: string;
  isPresenter: boolean;
};

export const members: Member[] = [
  { id: '01', name: 'Abdul Rahman Nasr Aboelhamayel', role: 'Team Lead: Introduction, Problem & Architecture', isPresenter: true },
  { id: '02', name: 'Ahmed Khaled Elfalah', role: 'Data Engineering & ML Strategy Lead', isPresenter: true },
  { id: '03', name: 'Amr Yasser Elrefaiy', role: 'ML Models & Evaluation Specialist', isPresenter: true },
  { id: '04', name: 'Amr Hossam Elmowafy', role: 'FastAPI Backend & Future Work / IPS', isPresenter: true },
  { id: '05', name: 'Aya Ahmed Mosleh', role: 'React Frontend & Dashboard Demo', isPresenter: false },
];

/* 3 + 2 layout in the 1440×810 frame, shared by the CSS grid and the SVG clusters. */
const left = 98;
const column = 184;
const gap = 28;
const rowCenters = [382, 562];
const slots = [
  [0, 0], [2, 0], [4, 0],
  [1, 1], [3, 1],
] as const;
export const clusterCenters = slots.map(([col, row]) => ({
  x: left + col * (column + gap) + 80,
  y: rowCenters[row],
}));
const cardWidth = 2 * column + gap;
const trim = 60;
const segment = (a: number, b: number, bridge: boolean) => {
  const p = clusterCenters[a];
  const q = clusterCenters[b];
  if (bridge) return { x1: p.x - 80 + cardWidth, y1: p.y, x2: q.x - trim, y2: q.y };
  const len = Math.hypot(q.x - p.x, q.y - p.y);
  const ux = (q.x - p.x) / len;
  const uy = (q.y - p.y) / len;
  return { x1: p.x + ux * trim, y1: p.y + uy * trim, x2: q.x - ux * trim, y2: q.y - uy * trim };
};
/* Bridges cross only the gutter into the next cluster, so no link runs over card text. */
export const clusterLinks = [
  segment(0, 1, true), segment(1, 2, true), segment(3, 4, true),
  segment(0, 3, false), segment(1, 4, false),
];
