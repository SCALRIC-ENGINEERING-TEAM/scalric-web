import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

/** Shown where there is nothing to read yet. It says so, and offers the list instead of a dead end. */
export function EmptyState({
  country,
  message,
  source,
  links = [],
}: {
  country: CountryCode;
  message: string;
  source: string;
  links?: { label: string; href: string }[];
}) {
  return (
    <div className="grid gap-8 rounded-[2rem] border border-line bg-white p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center">
      <div>
        <span
          aria-hidden
          className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700"
        >
          <Mail className="size-6" strokeWidth={1.75} />
        </span>
        <p className="mt-5 text-xl font-extrabold leading-snug text-ink-950">{message}</p>
        <p className="mt-2 text-ink-700">One short email when we have something worth reading.</p>
        {links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={localHref(country, l.href)}
                  className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:underline"
                >
                  {l.label} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <NewsletterForm country={country} source={source} />
        <p className="mt-2 text-xs text-ink-500">Unsubscribe any time.</p>
      </div>
    </div>
  );
}

export function LinkTiles({
  country,
  items,
}: {
  country: CountryCode;
  items: { label: string; text: string; href: string }[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={localHref(country, item.href)}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-colors hover:border-brand-600"
          >
            <span className="text-xl font-extrabold text-ink-950">{item.label}</span>
            <span className="mt-2 leading-relaxed text-ink-700">{item.text}</span>
            <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-brand-700">
              Open
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Strip({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <Container>{children}</Container>
    </section>
  );
}
