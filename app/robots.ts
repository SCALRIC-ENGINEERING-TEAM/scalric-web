import type { MetadataRoute } from 'next';
import { COUNTRY_CODES, countryPath } from '@/lib/countries';
import { SITE } from '@/lib/site/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: COUNTRY_CODES.map((c) => `${SITE.url}${countryPath(c, '/')}sitemap.xml`),
  };
}
