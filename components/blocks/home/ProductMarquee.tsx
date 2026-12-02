'use client';

import Link from 'next/link';
import { Layers, Package, Sparkles } from 'lucide-react';
import { ProductIcon } from '@/components/ui/ProductIcon';
import type { Industry } from '@/lib/site/catalog';
import { INDUSTRY_COLORS } from '@/lib/site/industry-colors';

export interface MarqueeItem {
  href: string;
  name: string;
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
                        className="ptile flex h-40 w-36 flex-col items-center gap-3 rounded-3xl bg-white px-3 pt-6 text-center shadow-[0_6px_26px_-10px_rgb(20_33_61/0.22)] ring-1 ring-line/50 hover:shadow-[0_14px_32px_-12px_rgb(20_33_61/0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                      >
                        {/* Same top position on every tile. SaaS: solid rounded square. AI-native: circle with a turning ring. */}
                        <span
                          className={`relative grid size-[3.75rem] shrink-0 place-items-center ${
                            item.kind === 'ai_native' ? 'ai-ring rounded-full' : ''
                          }`}
                        >
                          <span
                            className={`relative z-10 grid place-items-center text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] ${
                              item.kind === 'ai_native'
                                ? 'size-[3.35rem] rounded-full'
                                : 'size-[3.75rem] rounded-2xl'
                            }`}
                            style={{
                              backgroundImage: `linear-gradient(145deg, ${INDUSTRY_COLORS[item.icon][0]}, ${INDUSTRY_COLORS[item.icon][1]})`,
                            }}
                          >
                            <ProductIcon slug={item.slug} fallback={Package} className="size-8" />
                          </span>
                          {item.kind === 'ai_native' && (
                            <Sparkles
                              aria-hidden
                              className="ai-spark absolute -right-1.5 -top-1.5 z-20 size-5 rounded-full bg-white p-1 text-[#d97706] shadow"
                              strokeWidth={2.2}
                            />
                          )}
                        </span>
                        {/* Fixed two-line name box, so icons never shift between 1 and 2 line names. */}
                        <span className="flex h-9 items-start justify-center">
                          <span className="line-clamp-2 text-[0.9rem] font-semibold leading-[1.15] text-ink-950">
                            {item.name}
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
