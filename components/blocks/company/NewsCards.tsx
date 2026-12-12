import Link from 'next/link';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import type { NewsItem } from '@/lib/site/company-facts';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

export const newsPath = (item: NewsItem) => `${COMPANY_PAGES.newsroom.path}${item.slug}/`;

export const formatDate = (country: CountryCode, iso: string) =>
  new Intl.DateTimeFormat(COUNTRIES[country].locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(iso),
  );

export function NewsCards({ country, items }: { country: CountryCode; items: NewsItem[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((n) => (
        <li
          key={n.slug}
          className="group relative flex flex-col rounded-[1.5rem] border border-line bg-white p-6 shadow-card transition-colors hover:border-brand-600"
        >
          <p className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="rounded-full bg-brand-600 px-3 py-1 text-white">{n.type}</span>
            <time dateTime={n.date} className="text-ink-700">
              {formatDate(country, n.date)}
            </time>
          </p>
          <h3 className="mt-4 text-xl font-extrabold leading-snug">
            <Link
              href={localHref(country, newsPath(n))}
              className="after:absolute after:inset-0 group-hover:text-brand-700"
            >
              {n.headline}
            </Link>
          </h3>
          <p className="mt-2 leading-relaxed text-ink-700">{n.subhead}</p>
        </li>
      ))}
    </ul>
  );
}
