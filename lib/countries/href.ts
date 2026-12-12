import { COUNTRY_CODES, COUNTRIES, countryPath, type CountryCode } from './index';

/** `/pricing/#compare` + `uk` -> `/uk/pricing/#compare`. External and mailto links pass through. */
export function localHref(country: CountryCode, href: string): string {
  if (/^(https?:|mailto:|tel:)/.test(href)) return href;
  // The query and hash stay exactly as written: only the path takes a country folder and slash.
  const suffixAt = href.search(/[?#]/);
  const path = suffixAt === -1 ? href : href.slice(0, suffixAt);
  const suffix = suffixAt === -1 ? '' : href.slice(suffixAt);
  return `${countryPath(country, path || '/')}${suffix}`;
}

/** Removes a leading country folder so the same page can be linked in another country. */
export function stripCountry(pathname: string): string {
  for (const code of COUNTRY_CODES) {
    const prefix = COUNTRIES[code].pathPrefix;
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return pathname.slice(prefix.length) || '/';
    }
  }
  return pathname || '/';
}
