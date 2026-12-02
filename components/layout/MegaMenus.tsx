'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, Layers, Tag } from 'lucide-react';
import {
  INDUSTRIES,
  aiOf,
  industryPath,
  productPath,
  saasOf,
  verticalPath,
} from '@/lib/site/catalog';
import { CTA, PRODUCTS_FOOTER_LINKS, type NavColumn, type NavLink } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { IndustryIcon } from '@/components/ui/IndustryIcon';

interface MenuProps {
  country: CountryCode;
  onNavigate: () => void;
}

const panel = 'rounded-b-2xl border border-t-0 border-line bg-white shadow-[0_24px_48px_-24px_rgb(20_33_61/0.35)]';
const linkCls = 'block rounded-md px-2 py-1.5 text-[0.95rem] text-brand-700 hover:bg-brand-50 hover:underline';
const colTitle = 'mb-3 text-xs font-bold uppercase tracking-[0.1em] text-ink-500';

/** Products: 6 industry tabs | 4 SaaS | 4 AI-native | feature card. Hover or focus switches the tab. */
export function ProductsMenu({ country, onNavigate }: MenuProps) {
  const [active, setActive] = useState(INDUSTRIES[0]!.slug);
  const industry = INDUSTRIES.find((i) => i.slug === active) ?? INDUSTRIES[0]!;
  const flagship = industry.products.find((p) => p.flagship) ?? industry.products[0]!;
  const L = (href: string) => localHref(country, href);

  return (
    <div className={panel}>
      <div className="grid grid-cols-[17rem_1fr_1fr_17rem] gap-0 p-6">
        <div role="tablist" aria-label="Products by industry" className="border-r border-line pr-5">
          <p className={colTitle}>Products by industry</p>
          {INDUSTRIES.map((i) => {
            const on = i.slug === active;
            return (
              <Link
                key={i.slug}
                href={L(`/products/#${i.slug}`)}
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setActive(i.slug)}
                onFocus={() => setActive(i.slug)}
                onClick={onNavigate}
                className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold ${
                  on ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-surface'
                }`}
              >
                <IndustryIcon name={i.icon} className="size-5 shrink-0" />
                <span className="flex-1">{i.shortName}</span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            );
          })}
        </div>

        <div className="border-r border-line px-6">
          <p className={colTitle}>{industry.shortName} · SaaS products</p>
          <ul>
            {saasOf(industry).map((p) => (
              <li key={p.slug}>
                <Link href={L(productPath(industry, p))} onClick={onNavigate} className={linkCls}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-r border-line px-6">
          <p className={colTitle}>{industry.shortName} · AI-native products</p>
          <ul>
            {aiOf(industry).map((p) => (
              <li key={p.slug}>
                <Link href={L(productPath(industry, p))} onClick={onNavigate} className={linkCls}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="pl-6">
          <Link
            href={L(productPath(industry, flagship))}
            onClick={onNavigate}
            className="group flex h-full flex-col justify-between rounded-xl bg-gradient-to-br from-ink-900 to-brand-700 p-5 text-white"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand-100">Featured</p>
              <p className="mt-2 text-xl font-extrabold leading-tight text-white">{flagship.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{flagship.summary}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              Explore product <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-line rounded-b-2xl border-t border-line bg-surface">
        {[
          { icon: Layers, link: PRODUCTS_FOOTER_LINKS[0]! },
          { icon: Tag, link: PRODUCTS_FOOTER_LINKS[1]! },
          { icon: ArrowLeftRight, link: PRODUCTS_FOOTER_LINKS[2]! },
        ].map(({ icon: Icon, link }) => (
          <Link
            key={link.href}
            href={L(link.href)}
            onClick={onNavigate}
            className="flex items-center justify-center gap-2.5 py-3.5 text-sm font-semibold text-ink-900 hover:text-brand-700"
          >
            <Icon aria-hidden className="size-5" /> {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Industries: 6 groups, each with its 3 verticals, plus a "not sure" prompt. */
export function IndustriesMenu({ country, onNavigate }: MenuProps) {
  const L = (href: string) => localHref(country, href);
  return (
    <div className={panel}>
      <div className="grid grid-cols-3 gap-x-8 gap-y-6 p-6">
        {INDUSTRIES.map((i) => (
          <div key={i.slug}>
            <Link
              href={L(industryPath(i))}
              onClick={onNavigate}
              className="mb-2 flex items-center gap-2.5 font-bold text-ink-950 hover:text-brand-700"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <IndustryIcon name={i.icon} className="size-[1.1rem]" />
              </span>
              {i.shortName}
            </Link>
            <ul>
              {i.verticals.map((v) => (
                <li key={v.slug}>
                  <Link href={L(verticalPath(i, v))} onClick={onNavigate} className={linkCls}>
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-b-2xl border-t border-line bg-surface px-6 py-3.5 text-sm">
        <span className="text-ink-500">Not sure which fits your business?</span>
        <Link href={L(CTA.demo.href)} onClick={onNavigate} className="font-semibold text-brand-700 hover:underline">
          Book a demo and we will help <ArrowRight aria-hidden className="ml-1 inline size-4" />
        </Link>
      </div>
    </div>
  );
}

export function ColumnsMenu({ columns, cta, country, onNavigate }: MenuProps & { columns: NavColumn[]; cta?: NavLink }) {
  const L = (href: string) => localHref(country, href);
  return (
    <div className={`${panel} w-[34rem]`}>
      <div className="grid grid-cols-2 gap-8 p-6">
        {columns.map((c) => (
          <div key={c.title}>
            <p className={colTitle}>{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={L(l.href)} onClick={onNavigate} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {cta && (
        <div className="rounded-b-2xl border-t border-line bg-surface px-6 py-3.5">
          <Link href={L(cta.href)} onClick={onNavigate} className="text-sm font-semibold text-brand-700 hover:underline">
            {cta.label} <ArrowRight aria-hidden className="ml-1 inline size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function SimpleMenu({ links, country, onNavigate }: MenuProps & { links: NavLink[] }) {
  return (
    <div className={`${panel} w-64 p-3`}>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={localHref(country, l.href)} onClick={onNavigate} className={`${linkCls} px-3 py-2`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
