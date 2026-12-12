'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Bot, Boxes } from 'lucide-react';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import type { Industry } from '@/lib/site/catalog';

interface NamedLink {
  label: string;
  href: string;
}

export interface ShowcaseIndustry {
  slug: string;
  shortName: string;
  name: string;
  icon: Industry['icon'];
  promise: string;
  image: string;
  imageAlt: string;
  hub: NamedLink;
  verticals: NamedLink[];
  saas: NamedLink[];
  ai: NamedLink[];
}

/**
 * Photo tabs over one detail panel. Every panel and link is in the server-rendered HTML;
 * choosing a tab only changes which one shows.
 */
export function IndustryShowcase({ industries }: { industries: ShowcaseIndustry[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, i: number) => {
    const last = industries.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Industries"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {industries.map((industry, i) => {
          const on = i === active;
          return (
            <button
              key={industry.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`industry-tab-${industry.slug}`}
              aria-selected={on}
              aria-controls={`industry-panel-${industry.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-colors duration-200 motion-reduce:transition-none ${
                on ? 'border-brand-600/30 bg-brand-50' : 'border-line hover:border-brand-600/40'
              }`}
            >
              <span className="relative block aspect-[4/3] bg-surface">
                <Image
                  src={industry.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 190px, 33vw"
                  className={`object-cover transition-opacity duration-200 motion-reduce:transition-none ${
                    on ? 'opacity-100' : 'opacity-90 group-hover:opacity-100'
                  }`}
                />
              </span>
              <span className="flex min-h-14 items-center gap-2 px-3 py-2.5">
                <IndustryIcon
                  name={industry.icon}
                  className={`size-4 shrink-0 ${on ? 'text-brand-600' : 'text-ink-500'}`}
                />
                <span
                  className={`text-xs leading-snug sm:text-sm ${on ? 'font-extrabold text-brand-700' : 'font-semibold text-ink-900'}`}
                >
                  {industry.shortName}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {industries.map((industry, i) => (
        <div
          key={industry.slug}
          role="tabpanel"
          id={`industry-panel-${industry.slug}`}
          aria-labelledby={`industry-tab-${industry.slug}`}
          hidden={i !== active}
          className="mt-5 overflow-hidden rounded-2xl border border-line bg-white"
        >
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative min-h-56 bg-surface sm:min-h-72">
              <Image
                src={industry.image}
                alt={industry.imageAlt}
                fill
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 lg:p-9">
              <h4 className="text-2xl font-bold leading-tight text-ink-950 lg:text-3xl">
                {industry.name}
              </h4>
              <p className="mt-2 text-lg leading-relaxed text-ink-700">{industry.promise}</p>

              <ul aria-label="Business types" className="mt-5 flex flex-wrap gap-2">
                {industry.verticals.map((v) => (
                  <li key={v.href}>
                    <Link
                      href={v.href}
                      className="inline-flex min-h-11 items-center rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-700"
                    >
                      {v.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                {[
                  { title: 'SaaS products', Icon: Boxes, items: industry.saas },
                  { title: 'AI-native products', Icon: Bot, items: industry.ai },
                ].map((group) => (
                  <div key={group.title}>
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-700">
                      <group.Icon aria-hidden className="size-4" />
                      {group.title}
                    </p>
                    <ul className="mt-2">
                      {group.items.map((product) => (
                        <li key={product.href}>
                          <Link
                            href={product.href}
                            className="group/item flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 font-semibold text-ink-950 transition-colors hover:text-brand-700"
                          >
                            {product.label}
                            <ArrowUpRight
                              aria-hidden
                              className="size-4 shrink-0 text-brand-600 transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 motion-reduce:transition-none"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href={industry.hub.href}
                className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-600 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-700"
              >
                {industry.hub.label}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
