'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { ProductPreview } from '@/components/ui/ProductPreview';
import type { Industry } from '@/lib/site/catalog';

export interface MarqueeItem {
  href: string;
  name: string;
  summary: string;
  /** Product slug, used to pick this product's own icon. */
  slug: string;
  icon: Industry['icon'];
  industryName: string;
}

/**
 * Two rows of product cards drifting in opposite directions (CNCF "projects" pattern).
 * Pure CSS animation; pauses on hover and on keyboard focus.
 * Visitors who prefer reduced motion get a static, horizontally scrollable row instead.
 * The second copy of each row is aria-hidden and unfocusable so assistive tech and Tab order see each product once.
 */
export function ProductMarquee({
  rows,
}: {
  rows: {
    label: string;
    blurb?: string;
    /** Closing words of the blurb, set in the brand colour. */
    accent?: string;
    /** The jobs this kind of product covers. */
    detail: string;
    /** Index page for this kind of product. */
    href: string;
    items: MarqueeItem[];
    reverse?: boolean;
  }[];
}) {
  return (
    <div className="relative">
      <div className="space-y-14 lg:space-y-16">
        {rows.map((row) => (
          <section key={row.label} aria-label={row.label}>
            <div className="mx-auto mb-6 flex max-w-site flex-col items-start gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
              <div className="flex min-w-0 items-center gap-5">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 lg:size-12"
                >
                  {row.reverse ? (
                    <Sparkles className="size-5 lg:size-6" strokeWidth={1.5} />
                  ) : (
                    <Layers className="size-5 lg:size-6" strokeWidth={1.5} />
                  )}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold leading-snug text-ink-950 lg:text-2xl">
                    {row.blurb ?? row.label}
                    {row.accent && <span className="text-brand-700"> {row.accent}</span>}
                  </h3>
                  <p className="mt-2 leading-snug text-ink-500">{row.detail}</p>
                </div>
              </div>
              <Link
                href={row.href}
                className="group/all inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-brand-600 bg-white px-5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white motion-reduce:transition-none"
              >
                View all {row.items.length} {row.label}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
            <div className="marquee group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
              <ul
                className={`marquee-track flex w-max gap-6 ${row.reverse ? 'marquee-reverse' : ''}`}
              >
                {[0, 1].map((copy) =>
                  row.items.map((item) => (
                    <li
                      key={`${copy}-${item.href}`}
                      aria-hidden={copy === 1 || undefined}
                      className={copy === 1 ? 'motion-reduce:hidden' : ''}
                    >
                      <Link
                        href={item.href}
                        tabIndex={copy === 1 ? -1 : undefined}
                        className="group/card flex h-[17.5rem] w-64 flex-col overflow-hidden rounded-xl border border-line bg-white text-left transition-colors hover:border-brand-600 focus-visible:border-brand-600 focus-visible:outline-none motion-reduce:transition-none"
                      >
                        <span className="block h-40 shrink-0 overflow-hidden border-b border-line">
                          <ProductPreview slug={item.slug} industry={item.icon} />
                        </span>
                        <span className="flex flex-1 flex-col px-4 pb-3.5 pt-3.5">
                          <span className="flex items-start justify-between gap-2">
                            <span className="line-clamp-1 text-[0.9375rem] font-bold leading-snug text-ink-950">
                              {item.name}
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="mt-0.5 size-4 shrink-0 text-ink-500 group-hover/card:text-brand-600"
                            />
                          </span>
                          <span className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-ink-700">
                            {item.summary}
                          </span>
                          <span className="mt-auto text-xs font-semibold text-ink-500">
                            {item.industryName}
                          </span>
                        </span>
                      </Link>
                    </li>
                  )),
                )}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
