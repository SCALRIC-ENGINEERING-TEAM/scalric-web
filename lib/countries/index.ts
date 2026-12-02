export type CountryCode = 'us' | 'uk' | 'au' | 'in';

export interface Country {
  code: CountryCode;
  name: string;
  flag: string;
  locale: string; // BCP 47 for <html lang> and Intl
  hreflang: string;
  currency: 'USD' | 'GBP' | 'AUD' | 'INR';
  pathPrefix: '' | '/uk' | '/au' | '/in';
  phone: string;
  complianceLabel: string;
  spelling: 'us' | 'gb';
}

export const COUNTRIES: Record<CountryCode, Country> = {
  us: {
    code: 'us',
    name: 'United States',
    flag: '🇺🇸',
    locale: 'en-US',
    hreflang: 'en-us',
    currency: 'USD',
    pathPrefix: '',
    phone: '+1 (000) 000-0000',
    complianceLabel: 'HIPAA ready',
    spelling: 'us',
  },
  uk: {
    code: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    locale: 'en-GB',
    hreflang: 'en-gb',
    currency: 'GBP',
    pathPrefix: '/uk',
    phone: '+44 (0) 000 0000',
    complianceLabel: 'UK GDPR ready',
    spelling: 'gb',
  },
  au: {
    code: 'au',
    name: 'Australia',
    flag: '🇦🇺',
    locale: 'en-AU',
    hreflang: 'en-au',
    currency: 'AUD',
    pathPrefix: '/au',
    phone: '+61 (0) 0000 0000',
    complianceLabel: 'Privacy Act 1988 aligned',
    spelling: 'gb',
  },
  in: {
    code: 'in',
    name: 'India',
    flag: '🇮🇳',
    locale: 'en-IN',
    hreflang: 'en-in',
    currency: 'INR',
    pathPrefix: '/in',
    phone: '+91 00000 00000',
    complianceLabel: 'DPDP Act 2023 aligned',
    spelling: 'gb',
  },
};

export const COUNTRY_CODES = Object.keys(COUNTRIES) as CountryCode[];
export const DEFAULT_COUNTRY: CountryCode = 'us';

export function isCountryCode(value: string): value is CountryCode {
  return value in COUNTRIES;
}

/** Canonical path for a country: `/products/` -> `/uk/products/`. Always ends with `/`. */
export function countryPath(country: CountryCode, path = '/'): string {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  const prefix = COUNTRIES[country].pathPrefix;
  if (!prefix) return clean;
  return clean === '/' ? `${prefix}/` : `${prefix}${clean}`;
}
