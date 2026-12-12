'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import type { Industry } from '@/lib/site/catalog';

export interface ExplorerRow {
  slug: string;
  name: string;
  shortName: string;
  icon: Industry['icon'];
  promise: string;
  count: number;
  saas: number;
  ai: number;
  hubHref: string;
  hubLabel: string;
  image: string;
  imageAlt: string;
  chips: { label: string; href: string }[];
  saasItems: { label: string; href: string }[];
  aiItems: { label: string; href: string }[];
}

const STEP: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One tab per industry above a single panel. Every panel is in the server-rendered HTML and
 * only hidden when inactive, so search engines can reach all the industry and business type links.
 * The tabs advance on their own while on screen: the progress bar on the active tab is the timer.
 * Hover, keyboard focus and the pause button stop it, and reduced motion turns it off.
 * Panels share one grid cell, so the page never jumps when they change.
 */
export function IndustryExplorer({ rows }: { rows: ExplorerRow[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => true);
  const paused = stopped || hovered || focused || !inView;

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + rows.length) % rows.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      className="mt-10 lg:mt-12"
    >
      <div
        role="tablist"
        aria-label="Industries"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-3 lg:grid-cols-6"
      >
        {rows.map((r, i) => {
          const on = i === active;
          return (
            <button
              key={r.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`industry-tab-${r.slug}`}
              aria-selected={on}
              aria-controls={`industry-panel-${r.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative flex min-h-14 items-center gap-2.5 px-3 py-3 text-left text-sm font-semibold leading-snug transition-colors focus-visible:-outline-offset-2 lg:justify-center lg:px-2 ${
                on ? 'text-brand-700' : 'text-ink-700 hover:bg-surface hover:text-ink-950'
              }`}
            >
              <IndustryIcon
                name={r.icon}
                className={`size-[1.125rem] shrink-0 ${on ? 'text-brand-600' : 'text-ink-500'}`}
              />
              {r.shortName}
              {on && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-100">
                  {reduced ? (
                    <span className="block h-full bg-brand-600" />
                  ) : (
                    <span
                      onAnimationEnd={() => setActive((i + 1) % rows.length)}
                      style={{ animationPlayState: paused ? 'paused' : 'running' }}
                      className="tab-progress block h-full bg-brand-600"
                    />
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)]">
        {rows.map((r, i) => (
          <div
            key={r.slug}
            role="tabpanel"
            id={`industry-panel-${r.slug}`}
            aria-labelledby={`industry-tab-${r.slug}`}
            className={`col-start-1 row-start-1 overflow-hidden rounded-2xl border border-line bg-white transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${
              i === active ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          >
            <div className="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-rows-1">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[32rem]">
                <Image
                  src={r.image}
                  alt={r.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 610px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col p-6 lg:p-10">
                <h3 className="text-2xl font-bold leading-snug text-ink-950 lg:text-3xl">
                  {r.name}
                </h3>
                <p className="mt-2 text-lg leading-relaxed text-ink-700">{r.promise}</p>

                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                  Business types
                </p>
                <ul className="mt-2 divide-y divide-line border-y border-line">
                  {r.chips.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className="group flex min-h-12 items-center justify-between gap-4 py-2.5 font-semibold leading-snug text-ink-950 transition-colors hover:text-brand-700"
                      >
                        {c.label}
                        <ArrowRight
                          aria-hidden
                          className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {[
                    { title: 'SaaS products', items: r.saasItems },
                    { title: 'AI-native products', items: r.aiItems },
                  ].map((group) => (
                    <div key={group.title}>
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                        {group.title}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {group.items.slice(0, 4).map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-[0.9375rem] font-semibold text-ink-900 transition-colors hover:text-brand-700 hover:underline"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p className="text-sm font-semibold text-ink-700">
                    {r.count} products: {r.saas} SaaS, {r.ai} AI-native
                  </p>
                  <Link
                    href={r.hubHref}
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                  >
                    {r.hubLabel}
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!reduced && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold text-ink-700 transition-colors hover:text-brand-700"
          >
            {stopped ? (
              <Play aria-hidden className="size-4" />
            ) : (
              <Pause aria-hidden className="size-4" />
            )}
            {stopped ? 'Play' : 'Pause'}
            <span className="sr-only"> automatic industry switching</span>
          </button>
        </div>
      )}
    </div>
  );
}
