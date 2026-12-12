'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, industryPath } from '@/lib/site/catalog';
import { SERVICES, servicePath } from '@/lib/site/services-content';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

const TABS = [
  { id: 'need', label: 'By what you need' },
  { id: 'industry', label: 'By industry' },
] as const;

/** Two keyboard-operable tabs: choose by need or by industry. Both lists stay in the HTML. */
export function ServiceTabs({ country }: { country: CountryCode }) {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('need');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const L = (href: string) => localHref(country, href);

  const onKey = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
    setActive(TABS[next]!.id);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a service"
        className="mb-6 flex gap-2 border-b border-line"
      >
        {TABS.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`-mb-px min-h-12 border-b-[3px] px-5 font-bold transition-colors ${
              active === tab.id
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-ink-700 hover:text-brand-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id="panel-need" role="tabpanel" aria-labelledby="tab-need" hidden={active !== 'need'}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug} className="relative">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors focus-within:border-brand-600 hover:border-brand-600">
                <span aria-hidden className="relative block aspect-[16/9] bg-surface">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 360px, 90vw"
                    className="object-cover"
                  />
                </span>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold text-ink-950">
                    <Link
                      href={L(servicePath(s))}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {s.label}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-snug text-ink-700">{s.outcome}</p>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-brand-700">
                    Learn more <ArrowRight aria-hidden className="size-4" />
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        id="panel-industry"
        role="tabpanel"
        aria-labelledby="tab-industry"
        hidden={active !== 'industry'}
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <li key={i.slug} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-colors focus-within:border-brand-600 hover:border-brand-600">
                <h3 className="text-lg font-extrabold text-ink-950">
                  <Link
                    href={L(industryPath(i))}
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {i.shortName}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-snug text-ink-700">{i.promise}</p>
                <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-brand-700">
                  Software, AI and services <ArrowRight aria-hidden className="size-4" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
