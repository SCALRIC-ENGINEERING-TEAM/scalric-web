'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Boxes,
  Building2,
  CalendarDays,
  Newspaper,
  Search,
  Wrench,
} from 'lucide-react';
import { SearchField } from '@/components/ui/SearchField';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { DEFAULT_COUNTRY, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

const POPULAR = [
  { label: 'Products', text: 'SaaS and AI-native software', href: '/products/', Icon: Boxes },
  {
    label: 'Industries',
    text: 'Built for your kind of business',
    href: '/industries/',
    Icon: Building2,
  },
  { label: 'Services', text: 'Engineering, AI and design', href: '/services/', Icon: Wrench },
  { label: 'Insights', text: 'Guides, reports and terms', href: '/insights/', Icon: Newspaper },
  { label: 'Events', text: 'Webinars and workshops', href: '/events/', Icon: CalendarDays },
];

/** Shown for any address that has no page. Offers a way forward instead of a dead end. */
export function NotFoundContent() {
  const first = usePathname().split('/')[1] ?? '';
  const country = isCountryCode(first) ? first : DEFAULT_COUNTRY;
  const L = (href: string) => localHref(country, href);

  return (
    <section aria-labelledby="nf-h1" className="bg-surface py-14 lg:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
            Error 404
          </p>
          <h1
            id="nf-h1"
            className="mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl"
          >
            We could not find <span className="text-brand-600">that page</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            The address may have changed or been typed wrongly. Search the site, pick a section
            below, or head back to the home page.
          </p>
          <SearchField
            action={L('/insights/search/')}
            id="nf-q"
            label="Search Scalric"
            className="mt-6"
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={L('/')} size="lg" arrow>
              Go to the home page
            </LinkButton>
            <LinkButton href={L('/contact/')} size="lg" variant="outline">
              Contact us
            </LinkButton>
          </div>
        </div>

        <ul className="mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          {POPULAR.map(({ label, text, href, Icon }) => (
            <li key={href} className="border-b border-line">
              <Link href={L(href)} className="group flex items-center gap-4 py-4">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink-950 group-hover:text-brand-700">
                    {label}
                  </span>
                  <span className="block text-sm text-ink-500">{text}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
