import { COUNTRY_CODES, isCountryCode } from '@/lib/countries';
import { insightsIndex } from '@/lib/search/insights-index';

export const dynamic = 'force-static';
export const revalidate = 3600;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

/** The search index, built ahead of time and served from the cache, never computed per search. */
export async function GET(_request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  if (!isCountryCode(country)) return new Response('Not found', { status: 404 });
  return new Response(JSON.stringify(insightsIndex(country)), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
