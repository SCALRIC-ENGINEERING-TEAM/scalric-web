import { COMPANY } from '@/lib/site/company-facts';
import { CONTACT, SITE } from '@/lib/site/config';
import { COUNTRIES, countryPath, type CountryCode } from '@/lib/countries';

/** The one Organization description, so name, address and phone never differ between pages. */
export function organizationJsonLd() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/brand/scalric-wordmark-blue.png`,
    description:
      'Scalric builds SaaS and AI-native software for clinics, studios, gyms, hotels, trades and restaurants.',
    slogan: SITE.tagline,
    email: CONTACT.general,
    sameAs: [...Object.values(SITE.social), ...COMPANY.profiles],
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT.general },
      { '@type': 'ContactPoint', contactType: 'customer support', email: CONTACT.general },
      { '@type': 'ContactPoint', contactType: 'recruiting', email: CONTACT.careers },
    ],
    ...(COMPANY.legalName && { legalName: COMPANY.legalName }),
    ...(COMPANY.foundingYear && { foundingDate: String(COMPANY.foundingYear) }),
    ...(COMPANY.founders.length > 0 && {
      founder: COMPANY.founders.map((name) => ({ '@type': 'Person', name })),
    }),
    ...(COMPANY.offices.length > 0 && {
      address: COMPANY.offices.map((o) => ({
        '@type': 'PostalAddress',
        streetAddress: o.address.join(', '),
        addressCountry: o.country === 'uk' ? 'GB' : o.country.toUpperCase(),
      })),
      telephone: COMPANY.offices[0]?.phone,
    }),
  };
}

/** Organization + WebSite JSON-LD. Emitted once, on the homepage (blueprint rule). */
export function homeJsonLd(country: CountryCode) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJsonLd(),
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url + countryPath(country),
        name: SITE.name,
        inLanguage: COUNTRIES[country].locale,
        publisher: { '@id': `${SITE.url}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE.url}${countryPath(country, '/insights/search/')}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}
