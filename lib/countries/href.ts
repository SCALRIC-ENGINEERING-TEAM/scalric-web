import { COUNTRY_CODES, COUNTRIES, countryPath, type CountryCode } from './index';

/** `/pricing/#compare` + `uk` -> `/uk/pricing/#compare`. External and mailto links pass through. */
export function localHref(country: CountryCode, href: string): string {
  if (/^(https?:|mailto:|tel:)/.test(href)) return href;
  const hashAt = href.indexOf('#');
  const path = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  return `${countryPath(country, path || '/')}${hash}`;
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
