import type { Industry } from './catalog';

/** One hue per industry (light to deep), used by product marks, industry cards and menus. */
export const INDUSTRY_COLORS: Record<Industry['icon'], [string, string]> = {
  'heart-pulse': ['#14b8a6', '#0f766e'],
  'graduation-cap': ['#6366f1', '#3730a3'],
  dumbbell: ['#fb923c', '#c2410c'],
  plane: ['#38bdf8', '#0369a1'],
  house: ['#f59e0b', '#92400e'],
  'utensils-crossed': ['#fb7185', '#be123c'],
};
