import Link from 'next/link';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

export interface Column {
  Icon: LucideIcon;
  topic: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
}

export const underlineLink =
  'inline-flex min-h-11 items-center gap-1.5 font-bold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8 transition-colors hover:text-brand-700';

const GRID = {
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

/** Open columns under a progress line that fills when you point at one. */
export function ProgressColumns({
  country,
  items,
  columns = 4,
}: {
  country: CountryCode;
  items: readonly Column[];
  columns?: keyof typeof GRID;
}) {
  return (
    <ul className={`grid gap-x-6 gap-y-9 ${GRID[columns]}`}>
      {items.map((item) => (
        <li key={item.title} className="group relative flex flex-col pt-6">
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 rounded-full bg-line" />
          <span
            aria-hidden
            className="absolute left-0 top-0 h-1 w-1/3 rounded-full bg-brand-600 transition-all duration-500 group-focus-within:w-full group-hover:w-full motion-reduce:transition-none"
          />
          <p className="flex items-center gap-2 text-sm font-extrabold text-brand-700">
            <item.Icon aria-hidden className="size-5" strokeWidth={1.75} />
            {item.topic}
          </p>
          <h3 className="mt-3 text-lg font-extrabold leading-snug text-ink-950">{item.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-700">{item.text}</p>
          {item.link && (
            <div className="mt-auto pt-3">
              <Link
                href={localHref(country, item.link.href)}
                className={`${underlineLink} text-sm`}
              >
                {item.link.label}
                <ChevronRight aria-hidden className="size-4 text-brand-600" />
              </Link>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
