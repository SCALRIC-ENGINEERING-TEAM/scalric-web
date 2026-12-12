/**
 * Real-world facts about the company, in one place. Anything not yet confirmed is left empty and
 * the page block that needs it stays hidden, so nothing invented can ever be published.
 * The admin (scalric-api) will fill the people, news and jobs lists.
 */
import { CONTACT } from './config';
import type { CountryCode } from '@/lib/countries';

export interface Office {
  country: CountryCode;
  /** One line per address line, exactly as used everywhere else (footer, directories). */
  address: string[];
  phone: string;
  hours: string;
  timeZone: string;
  mapUrl: string;
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  /** Two sentences for the card. */
  summary: string;
  /** Full biography, one entry per paragraph. */
  bio: string[];
  expertise: string[];
  /** 4:5 portrait. Same crop and background for everyone. */
  photo: string;
  linkedin: string;
  sameAs?: string[];
  writing?: { title: string; href: string }[];
}

export const NEWS_TYPES = ['Press release', 'Product news', 'Company news', 'Coverage'] as const;

export interface NewsItem {
  slug: string;
  type: (typeof NEWS_TYPES)[number];
  headline: string;
  subhead: string;
  /** ISO date. */
  date: string;
  location: string;
  author: string;
  /** Paragraphs. The key facts go in the first. */
  body: string[];
  quote?: { text: string; name: string; role: string };
  related: { label: string; href: string }[];
  /** Leave out to publish on every country site; set for local news only. */
  countries?: CountryCode[];
}

export interface Coverage {
  outlet: string;
  title: string;
  date: string;
  url: string;
}

export interface Role {
  slug: string;
  title: string;
  team: string;
  location: string;
  /** The country the job is in. Its site holds the one canonical page and the job markup. */
  locationCountry: CountryCode;
  type: 'Full time' | 'Part time' | 'Contract' | 'Internship';
  remote: 'On site' | 'Hybrid' | 'Remote';
  /** Only when we can publish it, and it must match the page text. */
  salary?: { currency: string; min: number; max: number; per: 'YEAR' | 'MONTH' | 'HOUR' };
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  benefits?: string[];
  datePosted: string;
  /** The role disappears, with its job markup, after this date. */
  validThrough: string;
  countries: CountryCode[];
}

export const COMPANY: {
  legalName: string | null;
  foundingYear: number | null;
  founders: string[];
  offices: Office[];
  /** Official profiles beyond the social links, for example Crunchbase. */
  profiles: string[];
} = { legalName: null, foundingYear: null, founders: [], offices: [], profiles: [] };

/** A named person, once someone has agreed to be listed. The email is always shown. */
export const MEDIA_CONTACT: { name: string | null; phone: string | null; email: string } = {
  name: null,
  phone: null,
  email: CONTACT.general,
};

/** Only people who exist and have agreed to be listed. */
export const LEADERS: Person[] = [];
export const ADVISERS: Person[] = [];
export const NEWS: NewsItem[] = [];
export const COVERAGE: Coverage[] = [];
export const ROLES: Role[] = [];
export const TEAM_VOICES: { name: string; role: string; quote: string; photo: string }[] = [];
export const BENEFITS: Partial<Record<CountryCode, string[]>> = {};
export const DATA_REGIONS: Partial<Record<CountryCode, string>> = {};
export const SUPPORT_LINKS: { label: string; href: string }[] = [];

/** A newsroom with one or two old items hurts trust, so the zone is listed from three. */
export const NEWSROOM_MINIMUM = 3;
export const NEWSROOM_LIVE = NEWS.length >= NEWSROOM_MINIMUM;

export const newsFor = (country: CountryCode) =>
  NEWS.filter((n) => !n.countries || n.countries.includes(country)).sort((a, b) =>
    b.date.localeCompare(a.date),
  );

/** Roles still open today. Closed ones lose their page and their job markup together. */
export const openRoles = (country: CountryCode, today = new Date()) =>
  ROLES.filter(
    (r) => r.countries.includes(country) && r.validThrough >= today.toISOString().slice(0, 10),
  );
