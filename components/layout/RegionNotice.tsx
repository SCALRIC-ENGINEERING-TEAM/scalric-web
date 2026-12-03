'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { COUNTRIES, countryPath, type CountryCode } from '@/lib/countries';
import { stripCountry } from '@/lib/countries/href';
import { CountryFlag } from '@/components/ui/CountryFlag';

interface GeoResponse {
  country: CountryCode | null;
}

const CHOICE_COOKIE = 'scalric_country';

/** "United Kingdom" reads as "the United Kingdom" in a sentence. */
const withArticle = (name: string) => (name.startsWith('United') ? `the ${name}` : name);

/** The country the visitor chose on purpose (by switching, or by saying "stay here"). */
function hasChosenCountry(): boolean {
  return new RegExp(`(?:^|; )${CHOICE_COOKIE}=`).test(document.cookie);
}

function rememberChoice(code: CountryCode) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CHOICE_COOKIE}=${code}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

/**
 * Footer badge: which Scalric site this is and which currency it shows.
 * When the visitor appears to be in another country we serve (by IP at the host, see /api/geo),
 * it offers to switch to that site. It only ever suggests. It never redirects, so every country
 * version stays reachable for visitors and search engines, and a choice is remembered.
 */
export function RegionNotice({ country }: { country: CountryCode }) {
  const current = COUNTRIES[country];
  const page = stripCountry(usePathname());
  const [detected, setDetected] = useState<CountryCode | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (hasChosenCountry()) return; // they already decided: never ask again
    const controller = new AbortController();
    // `?geo=IN` lets us test other countries outside production. The route ignores it in production.
    const forced = new URLSearchParams(location.search).get('geo');
    fetch(`/api/geo/${forced ? `?geo=${encodeURIComponent(forced)}` : ''}`, {
      signal: controller.signal,
      cache: 'no-store',
    })
      .then((res) => (res.ok ? (res.json() as Promise<GeoResponse>) : null))
      .then((data) => {
        if (data?.country) setDetected(data.country);
      })
      .catch(() => {
        /* No suggestion if detection fails. The page works the same. */
      });
    return () => controller.abort();
  }, []);

  const suggestion = detected && detected !== country && !dismissed ? COUNTRIES[detected] : null;

  return (
    <div className="mt-5">
      <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-bold text-ink-700">
        <CountryFlag code={country} />
        {current.name} site · {current.currency}
      </p>

      <div aria-live="polite">
        {suggestion && (
          <div className="mt-3 max-w-xs rounded-xl border border-brand-600/20 bg-brand-50 p-3.5 text-xs leading-relaxed text-ink-900">
            <p>
              It looks like you are in <strong>{withArticle(suggestion.name)}</strong>. The{' '}
              {suggestion.name} site shows prices in {suggestion.currency}.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link
                href={countryPath(suggestion.code, page)}
                hrefLang={suggestion.hreflang}
                onClick={() => rememberChoice(suggestion.code)}
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                Switch to the {suggestion.name} site
              </Link>
              <button
                type="button"
                onClick={() => {
                  rememberChoice(country);
                  setDismissed(true);
                }}
                className="font-medium text-ink-700 underline underline-offset-2 hover:text-ink-950"
              >
                Stay here
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
