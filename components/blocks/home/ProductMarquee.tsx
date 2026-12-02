'use client';

import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import type { Industry } from '@/lib/site/catalog';

export interface MarqueeItem {
  href: string;
  name: string;
  icon: Industry['icon'];
  kind: 'saas' | 'ai_native';
}

/**
 * Two rows of product cards drifting in opposite directions (CNCF "projects" pattern).
 * Pure CSS animation; pauses on hover, on keyboard focus, and with the visible button (WCAG 2.2.2).
 * Visitors who prefer reduced motion get a static, horizontally scrollable row instead.
 * The second copy of each row is aria-hidden and unfocusable so assistive tech and Tab order see each product once.
 */
export function ProductMarquee({
  rows,
}: {
  rows: { label: string; items: MarqueeItem[]; reverse?: boolean }[];
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative">
      <div className="space-y-5">
        {rows.map((row) => (
          <section
            key={row.label}
            aria-label={row.label}
            className="marquee group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto"
          >
            <ul
              data-paused={paused}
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
                      className="flex h-40 w-40 flex-col items-center justify-center gap-3.5 rounded-2xl border border-line/70 bg-white px-3 text-center shadow-[0_6px_24px_-12px_rgb(20_33_61/0.25)] transition hover:-translate-y-1 hover:shadow-card"
                    >
                      <span
                        className={`grid size-14 place-items-center rounded-full ${
                          item.kind === 'saas'
                            ? 'bg-saas/12 text-[#116b60]'
                            : 'bg-ai/15 text-[#8a5a00]'
                        }`}
                      >
                        <IndustryIcon name={item.icon} className="size-7" />
                      </span>
                      <span className="text-[0.95rem] font-bold leading-tight text-ink-950">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                )),
              )}
            </ul>
          </section>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume product scrolling' : 'Pause product scrolling'}
        className="mx-auto mt-6 flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-surface motion-reduce:hidden"
      >
        {paused ? (
          <Play aria-hidden className="size-4" />
        ) : (
          <Pause aria-hidden className="size-4" />
        )}
        {paused ? 'Resume' : 'Pause'}
      </button>
    </div>
  );
}
