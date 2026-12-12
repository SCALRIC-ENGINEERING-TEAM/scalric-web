'use client';

import Link from 'next/link';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { ProductPreview } from '@/components/ui/ProductPreview';
import type { Industry } from '@/lib/site/catalog';
import { INDUSTRY_COLORS } from '@/lib/site/industry-colors';

export interface MarqueeItem {
  href: string;
  name: string;
  summary: string;
  /** Product slug, used to pick this product's own icon. */
  slug: string;
  icon: Industry['icon'];
  kind: 'saas' | 'ai_native';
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
  rows: { label: string; blurb?: string; items: MarqueeItem[]; reverse?: boolean }[];
}) {
  return (
    <div className="relative">
      <div className="space-y-5">
        {rows.map((row) => (
          <section key={row.label} aria-label={row.label}>
            {/* Row header: a boxed label, a hairline running across the page, then the count. */}
            <div
              className="mx-auto mb-4 flex max-w-site items-center gap-4 px-4 sm:px-6 lg:px-8"
              style={{ '--row-hue': row.reverse ? '#d97706' : '#0d9488' } as React.CSSProperties}
            >
              <p
                className={`flex shrink-0 items-center gap-3 rounded-2xl border bg-white py-2 pl-2 pr-4 shadow-[0_6px_20px_-12px_rgb(20_33_61/0.3)] ${
                  row.reverse ? 'border-amber-300/70' : 'border-teal-300/70'
                }`}
              >
                <span
                  aria-hidden
                  className={`grid size-10 place-items-center rounded-xl text-white ${
                    row.reverse
                      ? 'bg-gradient-to-br from-amber-400 to-amber-600'
                      : 'bg-gradient-to-br from-teal-500 to-teal-700'
                  }`}
                >
                  {row.reverse ? <Sparkles className="size-5" /> : <Layers className="size-5" />}
                </span>
                <span className="flex flex-col">
                  <span className="text-[0.7rem] font-semibold uppercase leading-none tracking-[0.18em] text-[color:var(--row-hue)]">
                    {row.reverse ? 'AI-native' : 'SaaS'}
                  </span>
                  <span className="mt-1.5 text-base font-semibold leading-none text-ink-950">
                    {row.blurb ?? row.label}
                  </span>
                </span>
              </p>
              <span
                aria-hidden
                className="h-px flex-1 bg-gradient-to-r from-[color:var(--row-hue)] via-line to-transparent"
              />
              <span
                aria-hidden
                className="size-1.5 shrink-0 rounded-full bg-[color:var(--row-hue)]"
              />
              <p className="shrink-0 text-sm text-ink-500">
                <span className="mr-1 text-2xl font-extrabold tabular-nums text-ink-950">
                  {row.items.length}
                </span>
                products
              </p>
            </div>
            <div className="marquee group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
              <ul
                className={`marquee-track flex w-max gap-5 ${row.reverse ? 'marquee-reverse' : ''}`}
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
                        style={
                          { '--tile-hue': INDUSTRY_COLORS[item.icon][0] } as React.CSSProperties
                        }
                        className="ptile group/card flex h-[17.5rem] w-64 flex-col overflow-hidden rounded-3xl bg-white text-left shadow-[0_6px_26px_-10px_rgb(20_33_61/0.22)] ring-1 ring-line/60 hover:shadow-[0_14px_32px_-12px_rgb(20_33_61/0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                      >
                        <span className="block h-36 shrink-0 overflow-hidden border-b border-line/60">
                          <ProductPreview slug={item.slug} industry={item.icon} kind={item.kind} />
                        </span>
                        <span className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
                          <span className="flex items-start justify-between gap-2">
                            <span className="line-clamp-1 text-base font-bold leading-snug text-ink-950">
                              {item.name}
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="mt-0.5 size-4 shrink-0 text-ink-500 transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-brand-600"
                            />
                          </span>
                          <span className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-ink-500">
                            {item.summary}
                          </span>
                          <span
                            className={`mt-auto inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider ${
                              item.kind === 'ai_native'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-teal-50 text-teal-700'
                            }`}
                          >
                            {item.kind === 'ai_native' ? (
                              <Sparkles aria-hidden className="size-3" />
                            ) : (
                              <Layers aria-hidden className="size-3" />
                            )}
                            {item.kind === 'ai_native' ? 'AI-native' : 'SaaS'}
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
