'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface FeaturedItem {
  slug: string;
  name: string;
  industry: string;
  kind: string;
  outcome: string;
  href: string;
  image: string;
}

/**
 * A numbered list of the lead products beside one large photograph. Choosing a row changes the
 * photograph and the link under it. Every row, photograph and link is in the server-rendered HTML.
 */
export function FeaturedShowcase({ items }: { items: FeaturedItem[] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    rows.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      <div
        role="tablist"
        aria-label="Lead products"
        aria-orientation="vertical"
        className="border-t border-line"
      >
        {items.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.slug}
              ref={(el) => {
                rows.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`featured-tab-${item.slug}`}
              aria-selected={on}
              aria-controls={`featured-panel-${item.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group relative flex w-full items-start gap-4 border-b border-line py-4 pl-4 pr-2 text-left transition-colors motion-reduce:transition-none ${
                on ? 'bg-brand-50/60' : 'hover:bg-surface'
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 w-0.5 bg-brand-600 transition-opacity motion-reduce:transition-none ${on ? 'opacity-100' : 'opacity-0'}`}
              />
              <span
                aria-hidden
                className={`mt-0.5 w-7 shrink-0 text-sm font-extrabold tabular-nums ${on ? 'text-brand-600' : 'text-ink-500'}`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-[0.12em] text-ink-500">
                  {item.industry} · {item.kind}
                </span>
                <span
                  className={`mt-1 block text-lg leading-snug ${on ? 'font-extrabold text-brand-700' : 'font-bold text-ink-950'}`}
                >
                  {item.name}
                </span>
                <span className="mt-0.5 block leading-snug text-ink-700">{item.outcome}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="order-first min-w-0 lg:sticky lg:top-28 lg:order-none lg:self-start">
        {items.map((item, i) => (
          <div
            key={item.slug}
            role="tabpanel"
            id={`featured-panel-${item.slug}`}
            aria-labelledby={`featured-tab-${item.slug}`}
            hidden={i !== active}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-brand-50">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">
                  {item.industry} · {item.kind}
                </p>
                <p className="mt-1 text-xl font-extrabold text-ink-950">{item.name}</p>
              </div>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-600 bg-white px-5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white motion-reduce:transition-none"
              >
                Learn more about {item.name}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
