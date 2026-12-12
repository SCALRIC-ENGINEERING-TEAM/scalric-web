'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  INDUSTRIES,
  aiOf,
  industryPath,
  industryProductsPath,
  productPath,
  saasOf,
  verticalPath,
  type Industry,
} from '@/lib/site/catalog';
import { HiringCard } from '@/components/layout/HiringCard';
import { LATEST_INSIGHTS } from '@/lib/site/home-content';
import { PRODUCTS_BAR, type NavColumn, type NavLink, demoHref } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import { CTA } from '@/lib/site/navigation';
import type { CountryCode } from '@/lib/countries';

/*
 * One system for all seven menus. Every panel spans the nav container, logo edge to last button,
 * with a first column, content columns, "Featured reads" and a bar, at one shared minimum height.
 * Inside a panel:
 *  - header: 12px caps, 0.08em tracking, 16px above the first row
 *  - row: at least 72px, 18px semibold title + 14px description (max 2 lines)
 *  - dividers: full height, 24px of space either side (48px column gap)
 *  - optional right zone "Featured reads": horizontal cards after a divider
 *  - bar: equal cells at the bottom
 * Header text and row text start at the same x, so every column lines up.
 */
const PANEL =
  'overflow-hidden rounded-b-xl border border-line bg-white shadow-[0_16px_32px_rgb(16_24_40/0.12)]';
// Shared height, so the bar sits in the same place whichever menu is open.
const BODY = 'grid min-h-[34rem] px-8 pt-8';
// 12px caps, 0.08em tracking, 16px of space before the first row.
const HEADER =
  'mb-4 flex h-4 items-center text-xs font-medium uppercase tracking-[0.08em] text-ink-500';

interface MenuProps {
  country: CountryCode;
  onNavigate: () => void;
}

function Row({
  href,
  title,
  desc,
  active = false,
  arrow = false,
  menu,
  extra,
  onNavigate,
  onEnter,
}: {
  href: string;
  title: string;
  desc?: string;
  active?: boolean;
  arrow?: boolean;
  menu: string;
  extra?: { industry?: string; product?: string };
  onNavigate: () => void;
  onEnter?: () => void;
}) {
  return (
    <Link
      href={href}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onClick={() => {
        trackNavClick({ menu, label: title, href, ...extra });
        onNavigate();
      }}
      aria-current={active ? 'true' : undefined}
      className={`group relative -mx-3 flex min-h-[72px] items-center py-1.5 rounded-lg px-3 transition-colors hover:bg-surface focus-visible:bg-surface ${
        active ? 'bg-brand-50 hover:bg-brand-50' : ''
      }`}
    >
      <span className={`min-w-0 flex-1 ${arrow ? 'pr-6' : ''}`}>
        <span
          className={`block text-lg font-semibold leading-snug group-hover:text-brand-700 group-focus-visible:text-brand-700 ${
            active ? 'text-brand-700' : 'text-ink-950'
          }`}
        >
          {title}
        </span>
        {desc && (
          <span className="line-clamp-2 block text-sm font-normal leading-snug text-ink-700">
            {desc}
          </span>
        )}
      </span>
      {/* Arrow only on the active row, absolutely placed so it never changes the text width. */}
      {arrow && (
        <ArrowRight
          aria-hidden
          className={`absolute right-3 top-1/2 size-4 -translate-y-1/2 text-brand-700 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </Link>
  );
}

function ViewAll({
  href,
  label,
  menu,
  onNavigate,
}: {
  href: string;
  label: string;
  menu: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={() => {
        trackNavClick({ menu, label, href });
        onNavigate();
      }}
      className="mt-1 inline-flex h-11 items-center gap-1.5 text-sm font-semibold text-ink-950 hover:text-brand-700 focus-visible:text-brand-700"
    >
      {label} <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}

function Bar({
  links,
  country,
  menu,
  onNavigate,
}: {
  links: NavLink[];
  country: CountryCode;
  menu: string;
  onNavigate: () => void;
}) {
  return (
    <div
      className="grid divide-x divide-line border-t border-line bg-surface"
      style={{ gridTemplateColumns: `repeat(${links.length}, minmax(0, 1fr))` }}
    >
      {links.map((l) => (
        <Link
          key={l.href + l.label}
          href={localHref(country, l.href)}
          onClick={() => {
            trackNavClick({ menu, label: l.label, href: l.href });
            onNavigate();
          }}
          className="flex h-14 items-center justify-center text-sm font-semibold text-ink-950 hover:bg-white hover:text-brand-700 focus-visible:bg-white focus-visible:text-brand-700"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/**
 * Right-hand zone after a divider: three horizontal cards (thumbnail, caps label, title, meta).
 * Reads from the same list as the home page. Dates are left out until real articles are published.
 */
function FeaturedReads({ country, menu, onNavigate }: MenuProps & { menu: string }) {
  if (LATEST_INSIGHTS.length === 0) return null;
  return (
    <div className="border-l border-line pb-6 pl-6">
      <p className={HEADER}>Featured reads</p>
      <ul className="space-y-3">
        {LATEST_INSIGHTS.slice(0, 3).map((a) => {
          return (
            <li key={a.href}>
              <Link
                href={localHref(country, a.href)}
                onClick={() => {
                  trackNavClick({ menu, label: a.title, href: a.href });
                  onNavigate();
                }}
                className="group flex gap-3 rounded-lg border border-line bg-white p-2.5 transition hover:border-brand-600/40 hover:shadow-sm focus-visible:border-brand-600/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- local SVG cover art, nothing to optimise */}
                <img
                  src={a.image}
                  alt=""
                  width={96}
                  height={76}
                  loading="lazy"
                  className="h-[4.75rem] w-24 shrink-0 rounded-md object-cover"
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink-500">
                    {a.type} · {a.industry}
                  </span>
                  <span className="mt-1 line-clamp-3 text-sm font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {a.title}
                  </span>
                  <span className="mt-auto pt-1.5 text-xs font-medium text-ink-500">
                    {a.readTime}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <ViewAll
        href={localHref(country, '/insights/')}
        label="All insights"
        menu={menu}
        onNavigate={onNavigate}
      />
    </div>
  );
}

/**
 * Products: industries | SaaS | AI-native | featured reads | bar.
 * Every industry's product lists are in the HTML at all times (hidden, not removed), so crawlers
 * and screen readers always see all 48 product links. Hover or focus only switches which one shows.
 */
export function ProductsMenu({ country, onNavigate }: MenuProps) {
  const [active, setActive] = useState(INDUSTRIES[0]!.slug);
  const L = (href: string) => localHref(country, href);

  return (
    <div className={PANEL}>
      <div className={`${BODY} grid-cols-[17.5rem_minmax(0,1fr)_minmax(0,1fr)_20rem]`}>
        <div className="pb-6 pr-6">
          <p className={HEADER}>Industries</p>
          {INDUSTRIES.map((i) => (
            <Row
              key={i.slug}
              href={L(industryProductsPath(i))}
              title={i.shortName}
              desc={i.promise}
              active={i.slug === active}
              arrow
              menu="products"
              extra={{ industry: i.slug }}
              onNavigate={onNavigate}
              onEnter={() => setActive(i.slug)}
            />
          ))}
        </div>

        {INDUSTRIES.map((i) => (
          <ProductPane
            key={i.slug}
            industry={i}
            hidden={i.slug !== active}
            country={country}
            onNavigate={onNavigate}
          />
        ))}

        <FeaturedReads country={country} menu="products" onNavigate={onNavigate} />
      </div>
      <Bar links={PRODUCTS_BAR} country={country} menu="products" onNavigate={onNavigate} />
    </div>
  );
}

/** One industry's SaaS column and AI-native column. */
function ProductPane({
  industry,
  hidden,
  country,
  onNavigate,
}: {
  industry: Industry;
  hidden: boolean;
  country: CountryCode;
  onNavigate: () => void;
}) {
  const L = (href: string) => localHref(country, href);
  const list = (kind: 'saas' | 'ai') => (kind === 'saas' ? saasOf(industry) : aiOf(industry));

  return (
    <>
      {(['saas', 'ai'] as const).map((kind) => (
        <div key={kind} hidden={hidden} className="border-l border-line px-6 pb-6">
          <p className={HEADER}>{kind === 'saas' ? 'SaaS products' : 'AI-native products'}</p>
          {list(kind).map((p) => (
            <Row
              key={p.slug}
              href={L(productPath(industry, p))}
              title={p.name}
              desc={p.summary}
              menu="products"
              extra={{ industry: industry.slug, product: p.slug }}
              onNavigate={onNavigate}
            />
          ))}
          <ViewAll
            href={L(`${industryProductsPath(industry)}#${kind === 'saas' ? 'saas' : 'ai-native'}`)}
            label={kind === 'saas' ? 'View all SaaS products' : 'View all AI-native products'}
            menu="products"
            onNavigate={onNavigate}
          />
        </div>
      ))}
    </>
  );
}

/** Industries: industries | business types | featured reads | bar. */
export function IndustriesMenu({ country, onNavigate }: MenuProps) {
  const [active, setActive] = useState(INDUSTRIES[0]!.slug);
  const L = (href: string) => localHref(country, href);

  return (
    <div className={PANEL}>
      <div className={`${BODY} grid-cols-[17.5rem_minmax(0,1fr)_20rem]`}>
        <div className="pb-6 pr-6">
          <p className={HEADER}>Industries</p>
          {INDUSTRIES.map((i) => (
            <Row
              key={i.slug}
              href={L(industryPath(i))}
              title={i.shortName}
              desc={i.promise}
              active={i.slug === active}
              arrow
              menu="industries"
              extra={{ industry: i.slug }}
              onNavigate={onNavigate}
              onEnter={() => setActive(i.slug)}
            />
          ))}
        </div>

        {INDUSTRIES.map((i) => (
          <div key={i.slug} hidden={i.slug !== active} className="border-l border-line px-6 pb-6">
            <p className={HEADER}>Business types</p>
            {i.verticals.map((v) => (
              <Row
                key={v.slug}
                href={L(verticalPath(i, v))}
                title={v.name}
                desc={v.blurb}
                menu="industries"
                extra={{ industry: i.slug }}
                onNavigate={onNavigate}
              />
            ))}
            <ViewAll
              href={L(industryPath(i))}
              label={`${i.shortName} overview`}
              menu="industries"
              onNavigate={onNavigate}
            />
          </div>
        ))}

        <FeaturedReads country={country} menu="industries" onNavigate={onNavigate} />
      </div>
      <Bar
        links={[
          { label: 'All industries', href: '/industries/' },
          { label: 'Pricing', href: '/pricing/' },
          { label: CTA.demo.label, href: demoHref('menu') },
        ]}
        country={country}
        menu="industries"
        onNavigate={onNavigate}
      />
    </div>
  );
}

/**
 * Services, Partners, Insights, Events, Company. Same column grid as Products: what the section is,
 * then two columns of links (a single list flows into both), then featured reads.
 */
export function ColumnsMenu({
  id,
  label,
  href,
  intro,
  columns,
  bar,
  featured,
  country,
  onNavigate,
}: MenuProps & {
  id: string;
  label: string;
  href: string;
  intro: string;
  columns: NavColumn[];
  bar: NavLink[];
  featured?: 'careers';
}) {
  const L = (h: string) => localHref(country, h);
  const single = columns.length === 1;
  return (
    <div className={PANEL}>
      <div className={`${BODY} grid-cols-[17.5rem_minmax(0,1fr)_minmax(0,1fr)_20rem]`}>
        <div className="pb-6 pr-6">
          <p className={HEADER}>{label}</p>
          <p className="text-lg font-semibold leading-snug text-ink-950">{intro}</p>
          <div className="mt-3">
            <ViewAll href={L(href)} label={`${label} overview`} menu={id} onNavigate={onNavigate} />
          </div>
        </div>

        {columns.map((c) => (
          <div
            key={c.title}
            className={`border-l border-line px-6 pb-6 ${single ? 'col-span-2' : ''}`}
          >
            <p className={HEADER}>{c.title}</p>
            <div className={single ? 'grid grid-cols-2 content-start gap-x-12' : ''}>
              {c.links.map((l) => (
                <Row
                  key={l.href}
                  href={L(l.href)}
                  title={l.label}
                  desc={l.description}
                  menu={id}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        ))}

        {featured === 'careers' ? (
          <div className="border-l border-line pb-6 pl-6">
            <p className={HEADER}>Featured</p>
            <div className="h-[calc(100%-2rem)]">
              <HiringCard country={country} menu={id} onNavigate={onNavigate} />
            </div>
          </div>
        ) : (
          <FeaturedReads country={country} menu={id} onNavigate={onNavigate} />
        )}
      </div>
      <Bar links={bar} country={country} menu={id} onNavigate={onNavigate} />
    </div>
  );
}
