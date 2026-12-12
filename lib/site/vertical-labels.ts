import type { CountryCode } from '@/lib/countries';

/** Business-type names that people search for differently in each country. */
const BY_COUNTRY: Record<string, Partial<Record<CountryCode, string>>> = {
  'dental-clinics': {
    us: 'Dental offices',
    uk: 'Dental practices',
    au: 'Dental clinics',
    in: 'Dental clinics',
  },
};

export const verticalLabel = (country: CountryCode, slug: string, fallback: string) =>
  BY_COUNTRY[slug]?.[country] ?? fallback;
