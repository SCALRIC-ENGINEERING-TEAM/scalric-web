import { SITE } from '@/lib/site/config';
import { COUNTRIES, countryPath, type CountryCode } from '@/lib/countries';

/** Organization + WebSite JSON-LD. Emitted once, on the homepage (blueprint rule). */
export function homeJsonLd(country: CountryCode) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/brand/scalric-wordmark-blue.png`,
        description:
          'Scalric builds SaaS and AI-native software for clinics, studios, gyms, hotels, trades and restaurants.',
        sameAs: Object.values(SITE.social),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url + countryPath(country),
        name: SITE.name,
        inLanguage: COUNTRIES[country].locale,
        publisher: { '@id': `${SITE.url}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE.url}${countryPath(country, '/search/')}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}
