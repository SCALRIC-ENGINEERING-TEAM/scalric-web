import { NextResponse } from 'next/server';
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from '@/lib/countries';

/**
 * Tells the page which Scalric country site best matches the visitor.
 *
 * - The country comes from the IP headers the host adds at the edge (Vercel: x-vercel-ip-country,
 *   Cloudflare: cf-ipcountry). We never look the IP up ourselves, never send it to anyone and never store it.
 * - Where those headers do not exist (local development), the browser's language region is used
 *   as a weaker signal, for example en-IN means India.
 * - Outside production, `?geo=IN` forces a country so every case can be tested.
 * - The answer only ever drives a suggestion in the footer. Visitors are never redirected,
 *   so search engines can always reach every country version.
 */
export const dynamic = 'force-dynamic';

/** ISO country code from the host / browser -> our country folder. */
const BY_ISO: Record<string, CountryCode> = {
  US: 'us',
  GB: 'uk',
  UK: 'uk',
  AU: 'au',
  IN: 'in',
};

type Source = 'ip' | 'language' | 'override' | 'none';

function detect(request: Request): {
  country: CountryCode | null;
  iso: string | null;
  source: Source;
} {
  const url = new URL(request.url);

  const override = process.env.NODE_ENV !== 'production' ? url.searchParams.get('geo') : null;
  if (override) {
    const iso = override.toUpperCase();
    return { country: BY_ISO[iso] ?? null, iso, source: 'override' };
  }

  const headers = request.headers;
  const ip = (
    headers.get('x-vercel-ip-country') ??
    headers.get('cf-ipcountry') ??
    ''
  ).toUpperCase();
  if (/^[A-Z]{2}$/.test(ip) && ip !== 'XX' && ip !== 'T1') {
    return { country: BY_ISO[ip] ?? null, iso: ip, source: 'ip' };
  }

  // No IP header (local development): fall back to the language region, e.g. "en-IN,en;q=0.9".
  const region = headers
    .get('accept-language')
    ?.split(',')[0]
    ?.match(/-([A-Za-z]{2})\b/)?.[1]
    ?.toUpperCase();
  if (region) return { country: BY_ISO[region] ?? null, iso: region, source: 'language' };

  return { country: null, iso: null, source: 'none' };
}

export function GET(request: Request) {
  const { country, iso, source } = detect(request);
  const body = {
    country,
    iso,
    source,
    name: country ? COUNTRIES[country].name : null,
    currency: country ? COUNTRIES[country].currency : null,
    served: COUNTRY_CODES,
  };
  // Depends on who is asking, so it must never be cached or shared.
  return NextResponse.json(body, { headers: { 'Cache-Control': 'private, no-store' } });
}
