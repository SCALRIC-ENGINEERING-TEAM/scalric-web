import {
  Boxes,
  Dumbbell,
  Globe,
  GraduationCap,
  HeartPulse,
  House,
  Plane,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { DEMO_INDUSTRY_OPTIONS, DEMO_LOCATIONS } from '@/lib/api-client/demo';

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  'healthcare-medical': HeartPulse,
  'education-training': GraduationCap,
  'sports-fitness': Dumbbell,
  'travel-tourism': Plane,
  'home-property': House,
  'restaurants-food': UtensilsCrossed,
};

export const INDUSTRY_SELECT = DEMO_INDUSTRY_OPTIONS.map(({ value, label }) => {
  const Icon = INDUSTRY_ICONS[value] ?? Boxes;
  return { value, label, visual: <Icon className="size-5" strokeWidth={1.75} /> };
});

export const LOCATION_SELECT = DEMO_LOCATIONS.map(({ value, label }) => ({
  value,
  label,
  visual:
    value === 'other' ? (
      <Globe className="size-5" strokeWidth={1.75} />
    ) : (
      <CountryFlag code={value} />
    ),
}));
