import {
  Dumbbell,
  GraduationCap,
  HeartPulse,
  House,
  Plane,
  UtensilsCrossed,
  type LucideProps,
} from 'lucide-react';
import type { Industry } from '@/lib/site/catalog';

const ICONS = {
  'heart-pulse': HeartPulse,
  'graduation-cap': GraduationCap,
  dumbbell: Dumbbell,
  plane: Plane,
  house: House,
  'utensils-crossed': UtensilsCrossed,
} as const;

export function IndustryIcon({ name, ...props }: { name: Industry['icon'] } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden strokeWidth={1.75} {...props} />;
}
