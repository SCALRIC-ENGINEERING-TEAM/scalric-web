import { newsPath } from '@/components/blocks/company/NewsCards';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import { newsFor } from '@/lib/site/company-facts';
import { SITE } from '@/lib/site/config';
import { COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';

export const revalidate = 3600;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(_request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  if (!isCountryCode(country)) return new Response('Not found', { status: 404 });
  const page = COMPANY_PAGES.newsroom;
  const items = newsFor(country).map((n) => {
    const url = escapeXml(SITE.url + countryPath(country, newsPath(n)));
    return `<item><title>${escapeXml(n.headline)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(n.date).toUTCString()}</pubDate><description>${escapeXml(n.subhead)}</description></item>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.name} news</title><link>${escapeXml(SITE.url + countryPath(country, page.path))}</link><description>${escapeXml(page.description)}</description>${items.join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
