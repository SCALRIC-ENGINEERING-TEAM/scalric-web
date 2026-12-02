'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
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
import { CTA, PRODUCTS_BAR, type FeaturedCard, type NavColumn, type NavLink } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';
import { IndustryIcon } from '@/components/ui/IndustryIcon';

/*
 * One system for all seven menus:
 *  - header: one line, 13px caps          - row: 76px tall, name 18px medium + 14px grey description
 *  - columns: 32px padding either side of each divider, dividers full height
 *  - links: dark, blue on hover and keyboard focus
 *  - bar: equal cells, always at the bottom
 * Header text and row text start at the same x, so every column lines up.
 */
const PANEL =
  'overflow-hidden rounded-b-2xl border border-t-0 border-line bg-white shadow-[0_28px_56px_-24px_rgb(20_33_61/0.4)]';
const HEADER = 'flex h-10 items-center text-[0.8125rem] font-bold uppercase tracking-[0.1em] text-ink-500';

interface MenuProps {
  country: CountryCode;
  onNavigate: () => void;
}

function Row({
  href,
  title,
  desc,
  icon,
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
  icon?: ReactNode;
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
      className={`group relative -mx-3 flex h-[4.75rem] items-center gap-3.5 rounded-lg px-3 transition-colors hover:bg-surface focus-visible:bg-surface ${
        active ? 'bg-brand-50 hover:bg-brand-50' : ''
      }`}
    >
      {icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-brand-600 ring-1 ring-line">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span
          className={`block text-lg font-medium leading-snug group-hover:text-brand-700 group-focus-visible:text-brand-700 ${
            active ? 'text-brand-700' : 'text-ink-950'
          }`}
        >
          {title}
        </span>
        {desc && <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-ink-500">{desc}</span>}
      </span>
      {/* Arrow only on the active row, absolutely placed so it never changes the text width. */}
      {arrow && active && <ArrowRight aria-hidden className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-brand-700" />}
    </Link>
  );
}

function ViewAll({ href, label, menu, onNavigate }: { href: string; label: string; menu: string; onNavigate: () => void }) {
  return (
    <Link
      href={href}
      onClick={() => {
        trackNavClick({ menu, label, href });
        onNavigate();
      }}
      className="mt-2 inline-flex h-11 items-center gap-1.5 text-sm font-semibold text-ink-950 hover:text-brand-700 focus-visible:text-brand-700"
    >
      {label} <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}

function Bar({ links, country, menu, onNavigate }: { links: NavLink[]; country: CountryCode; menu: string; onNavigate: () => void }) {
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
          className="flex h-14 items-center justify-center gap-2 text-sm font-semibold text-ink-950 hover:bg-white hover:text-brand-700 focus-visible:bg-white focus-visible:text-brand-700"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

function Featured({
  card,
  href,
  secondary,
  menu,
  onNavigate,
}: {
  card: FeaturedCard;
  href: string;
  secondary?: { label: string; href: string };
  menu: string;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl bg-gradient-to-br from-ink-900 to-brand-700 p-6 text-white">
      <div>
        <p className="text-sm font-semibold text-brand-100">{card.eyebrow}</p>
        <p className="mt-3 text-2xl font-extrabold leading-tight text-white">{card.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">{card.text}</p>
      </div>
      <div className="mt-6 space-y-1 border-t border-white/20 pt-4">
        <Link
          href={href}
          onClick={() => {
            trackNavClick({ menu, label: card.cta.label, href });
            onNavigate();
          }}
          className="group flex h-11 items-center gap-1.5 text-sm font-bold text-white hover:underline focus-visible:underline"
        >
          {card.cta.label} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        {secondary && (
          <Link
            href={secondary.href}
            onClick={() => {
              trackNavClick({ menu, label: secondary.label, href: secondary.href });
              onNavigate();
            }}
            className="flex h-11 items-center text-sm font-medium text-white/80 hover:text-white hover:underline focus-visible:underline"
          >
            {secondary.label}
          </Link>
        )}
      </div>
    </div>
  );
}

/**
 * Products: industries | SaaS | AI-native | featured card | bar.
 * Every industry's product lists are in the HTML at all times (hidden, not removed), so crawlers
 * and screen readers always see all 48 product links. Hover or focus only switches which one shows.
 */
export function ProductsMenu({ country, onNavigate }: MenuProps) {
  const [active, setActive] = useState(INDUSTRIES[0]!.slug);
  const L = (href: string) => localHref(country, href);

  return (
    <div className={PANEL}>
      <div className="grid grid-cols-[21rem_1fr_1fr_15rem] px-8 pt-4">
        <div className="pb-4 pr-8">
          <p className={HEADER}>Industries</p>
          {INDUSTRIES.map((i) => (
            <Row
              key={i.slug}
              href={L(industryProductsPath(i))}
              title={i.shortName}
              icon={<IndustryIcon name={i.icon} className="size-5" />}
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
          <ProductPane key={i.slug} industry={i} hidden={i.slug !== active} country={country} onNavigate={onNavigate} />
        ))}
      </div>
      <Bar links={PRODUCTS_BAR} country={country} menu="products" onNavigate={onNavigate} />
    </div>
  );
}

/** One industry's SaaS column, AI-native column and featured card. Same grid cells as the headline row. */
function ProductPane({ industry, hidden, country, onNavigate }: { industry: Industry; hidden: boolean; country: CountryCode; onNavigate: () => void }) {
  const L = (href: string) => localHref(country, href);
  const flagship = industry.products.find((p) => p.flagship) ?? industry.products[0]!;
  const list = (kind: 'saas' | 'ai') => (kind === 'saas' ? saasOf(industry) : aiOf(industry));
  const card: FeaturedCard = {
    eyebrow: `Featured in ${industry.shortName}`,
    title: flagship.name,
    text: flagship.summary,
    cta: { label: `Explore ${flagship.name}`, href: productPath(industry, flagship) },
  };

  return (
    <>
      {(['saas', 'ai'] as const).map((kind) => (
        <div key={kind} hidden={hidden} className="border-l border-line px-8 pb-4">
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
      <div hidden={hidden} className="border-l border-line pb-4 pl-8">
        <div className="h-full pt-2">
          <Featured card={card} href={L(card.cta.href)} secondary={{ label: CTA.demo.label, href: L(CTA.demo.href) }} menu="products" onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
}

/** Industries: industries | business types | featured card | bar. */
export function IndustriesMenu({ country, onNavigate }: MenuProps) {
  const [active, setActive] = useState(INDUSTRIES[0]!.slug);
  const L = (href: string) => localHref(country, href);

  return (
    <div className={PANEL}>
      <div className="grid grid-cols-[21rem_1fr_15rem] px-8 pt-4">
        <div className="pb-4 pr-8">
          <p className={HEADER}>Industries</p>
          {INDUSTRIES.map((i) => (
            <Row
              key={i.slug}
              href={L(industryPath(i))}
              title={i.shortName}
              icon={<IndustryIcon name={i.icon} className="size-5" />}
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
          <IndustryPane key={i.slug} industry={i} hidden={i.slug !== active} country={country} onNavigate={onNavigate} />
        ))}
      </div>
      <Bar
        links={[
          { label: 'All industries', href: '/industries/' },
          { label: 'Pricing', href: '/pricing/' },
          { label: CTA.demo.label, href: CTA.demo.href },
        ]}
        country={country}
        menu="industries"
        onNavigate={onNavigate}
      />
    </div>
  );
}

function IndustryPane({ industry, hidden, country, onNavigate }: { industry: Industry; hidden: boolean; country: CountryCode; onNavigate: () => void }) {
  const L = (href: string) => localHref(country, href);
  const card: FeaturedCard = {
    eyebrow: 'Featured industry',
    title: industry.shortName,
    text: industry.promise,
    cta: { label: `Explore ${industry.shortName}`, href: industryPath(industry) },
  };
  return (
    <>
      <div hidden={hidden} className="border-l border-line px-8 pb-4">
        <p className={HEADER}>Business types</p>
        {industry.verticals.map((v) => (
          <Row
            key={v.slug}
            href={L(verticalPath(industry, v))}
            title={v.name}
            desc={v.blurb}
            menu="industries"
            extra={{ industry: industry.slug }}
            onNavigate={onNavigate}
          />
        ))}
        <ViewAll href={L(industryPath(industry))} label={`${industry.shortName} overview`} menu="industries" onNavigate={onNavigate} />
      </div>
      <div hidden={hidden} className="border-l border-line pb-4 pl-8">
        <div className="h-full pt-2">
          <Featured card={card} href={L(card.cta.href)} secondary={{ label: CTA.demo.label, href: L(CTA.demo.href) }} menu="industries" onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
}

/** Services, Partners, Insights, Events, Company: same rows, headers and bar, 1 or 2 columns. */
export function ColumnsMenu({
  id,
  columns,
  featured,
  bar,
  country,
  onNavigate,
}: MenuProps & { id: string; columns: NavColumn[]; featured?: FeaturedCard; bar: NavLink[] }) {
  const L = (href: string) => localHref(country, href);
  const width = columns.length > 1 ? 'w-[46rem]' : 'w-[26rem]';
  return (
    <div className={`${PANEL} max-w-[calc(100vw-2rem)] ${width}`}>
      <div className="flex px-8 pt-4">
        {columns.map((c, idx) => (
          <div key={c.title} className={`min-w-0 flex-1 pb-4 ${idx > 0 ? 'border-l border-line pl-8' : ''} ${idx < columns.length - 1 ? 'pr-8' : ''}`}>
            <p className={HEADER}>{c.title}</p>
            {c.links.map((l) => (
              <Row key={l.href} href={L(l.href)} title={l.label} desc={l.description} menu={id} onNavigate={onNavigate} />
            ))}
          </div>
        ))}
        {featured && (
          <div className="w-64 shrink-0 border-l border-line pb-4 pl-8 pt-2">
            <Featured card={featured} href={L(featured.cta.href)} menu={id} onNavigate={onNavigate} />
          </div>
        )}
      </div>
      <Bar links={bar} country={country} menu={id} onNavigate={onNavigate} />
    </div>
  );
}
