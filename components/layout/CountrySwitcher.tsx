'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COUNTRIES, COUNTRY_CODES, countryPath, type CountryCode } from '@/lib/countries';
import { stripCountry } from '@/lib/countries/href';
import { CountryFlag } from '@/components/ui/CountryFlag';

/**
 * Links to the SAME page in the other country folder. Plain links, never an IP redirect,
 * so crawlers can reach every version. Remembers the choice in a cookie for the banner.
 */
export function CountrySwitcher({
  country,
  align = 'right',
  tone = 'light',
  dropUp = false,
}: {
  country: CountryCode;
  align?: 'left' | 'right';
  /** light: bordered, for the header. dark: for dark backgrounds. plain: no box, reads like a text link. */
  tone?: 'light' | 'dark' | 'plain';
  dropUp?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const page = stripCountry(usePathname());
  const current = COUNTRIES[country];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Country: ${current.name}. Change country`}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-10 items-center gap-1.5 rounded-lg text-sm font-semibold ${
          tone === 'dark'
            ? 'border border-white/20 bg-white/10 px-3 text-white hover:bg-white/20'
            : tone === 'plain'
              ? '-ml-1 px-1 text-ink-950 transition-colors hover:text-brand-600'
              : 'border border-line bg-white px-3 text-ink-700 transition-colors hover:border-ink-500/40 hover:bg-surface hover:text-ink-950'
        }`}
      >
        <CountryFlag code={country} />
        <span>{country.toUpperCase()}</span>
        <ChevronDown
          aria-hidden
          className={`size-3.5 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <ul
          className={`absolute z-50 w-56 rounded-xl border border-line bg-white p-1.5 text-ink-900 shadow-card ${
            dropUp ? 'bottom-full mb-2' : 'mt-2'
          } ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {COUNTRY_CODES.map((code) => (
            <li key={code}>
              <Link
                href={countryPath(code, page)}
                hrefLang={COUNTRIES[code].hreflang}
                onClick={() => {
                  document.cookie = `scalric_country=${code}; path=/; max-age=31536000; samesite=lax`;
                  setOpen(false);
                }}
                aria-current={code === country ? 'true' : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-surface ${
                  code === country
                    ? 'bg-brand-50 font-bold text-brand-700'
                    : 'font-medium text-ink-900'
                }`}
              >
                <CountryFlag code={code} className="h-[1.125rem] w-7" />
                <span className="flex-1">{COUNTRIES[code].name}</span>
                <span aria-hidden className="text-xs font-bold text-ink-500">
                  {code.toUpperCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
