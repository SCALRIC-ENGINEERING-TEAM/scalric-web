import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { currentNavHref, type SectionNavItem } from '@/lib/site/section-nav';

/** A quiet row of links for one part of the site, with the current page underlined. */
export function SectionNav({
  country,
  label,
  items,
  pagePath,
}: {
  country: CountryCode;
  label: string;
  items: readonly SectionNavItem[];
  pagePath: string;
}) {
  const current = currentNavHref(items, pagePath);
  return (
    <nav aria-label={label} className="border-b border-line bg-white">
      <Container>
        <ul className="-mx-4 flex gap-2 overflow-x-auto overflow-y-hidden px-4 sm:mx-0 sm:px-0">
          {items.map((item) => {
            const on = item.href === current;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={localHref(country, item.href)}
                  aria-current={on ? 'page' : undefined}
                  className={`flex min-h-12 items-center border-b-2 px-3 text-sm font-semibold transition-colors first:pl-0 ${
                    on
                      ? 'border-brand-600 text-brand-700'
                      : 'border-transparent text-ink-700 hover:text-brand-700'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
