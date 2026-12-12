import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { sitemapPaths } from '@/lib/seo/sitemap-paths';
import { getEvents } from '@/lib/site/events-source';
import { getOpenRoles } from '@/lib/site/roles';
import { SITE } from '@/lib/site/config';

export const revalidate = 3600;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(_request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  if (!isCountryCode(country)) return new Response('Not found', { status: 404 });

  const urls = sitemapPaths(country, await getOpenRoles(country), await getEvents()).map(
    ({ path, countries, lastModified }) => {
      const alternates = countries.map(
        (code) =>
          `<xhtml:link rel="alternate" hreflang="${COUNTRIES[code].hreflang}" href="${escapeXml(SITE.url + countryPath(code, path))}"/>`,
      );
      const modified = lastModified ? `<lastmod>${escapeXml(lastModified)}</lastmod>` : '';
      return `<url><loc>${escapeXml(SITE.url + countryPath(country, path))}</loc>${modified}${alternates.join('')}</url>`;
    },
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
