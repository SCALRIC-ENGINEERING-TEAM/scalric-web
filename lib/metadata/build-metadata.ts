import type { Metadata } from 'next';
import {
  COUNTRIES,
  COUNTRY_CODES,
  DEFAULT_COUNTRY,
  countryPath,
  type CountryCode,
} from '@/lib/countries';
import { SITE } from '@/lib/site/config';

interface BuildMetadataInput {
  country: CountryCode;
  /** Country-less path, e.g. `/products/healthcare-medical/ai-scribe/` */
  path: string;
  title: string;
  description: string;
  /** Country versions that really exist. Missing ones get no hreflang (spec rule). */
  availableIn?: CountryCode[];
  /** For a page repeated across country sites: the one that search engines should keep. */
  canonicalCountry?: CountryCode;
  noindex?: boolean;
  type?: 'website' | 'article';
}

const abs = (path: string) => `${SITE.url}${path}`;

/**
 * Every page's <head> is built here, so canonical, hreflang, Open Graph and
 * robots can never drift between templates.
 */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const { country, path, title, description, noindex = false, type = 'website' } = input;
  const availableIn = input.availableIn ?? COUNTRY_CODES;

  const languages: Record<string, string> = {};
  for (const code of availableIn) {
    languages[COUNTRIES[code].hreflang] = abs(countryPath(code, path));
  }
  // x-default points at the default (US) version when it exists.
  if (availableIn.includes(DEFAULT_COUNTRY)) {
    languages['x-default'] = abs(countryPath(DEFAULT_COUNTRY, path));
  }

  const canonical = abs(countryPath(input.canonicalCountry ?? country, path));

  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    alternates: { canonical, languages },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type,
      siteName: SITE.name,
      title,
      description,
      url: canonical,
      locale: COUNTRIES[country].locale.replace('-', '_'),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
