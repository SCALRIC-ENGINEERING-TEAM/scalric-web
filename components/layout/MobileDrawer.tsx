'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  INDUSTRIES,
  aiOf,
  industryPath,
  industryProductsPath,
  productPath,
  saasOf,
  verticalPath,
} from '@/lib/site/catalog';
import { MAIN_NAV, CTA, type NavLink, demoHref } from '@/lib/site/navigation';
import { HiringCard } from '@/components/layout/HiringCard';
import { LATEST_INSIGHTS } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';
import { LinkButton } from '@/components/ui/LinkButton';

/** Accordion section. No hover anywhere on mobile: tap to expand. All content stays in the HTML. */
function Accordion({
  label,
  open,
  onToggle,
  level = 0,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  level?: 0 | 1 | 2;
  children: ReactNode;
}) {
  const text =
    level === 0
      ? 'text-xl font-medium text-ink-950'
      : level === 1
        ? 'text-lg font-medium text-ink-800'
        : 'text-xs font-medium uppercase tracking-[0.2em] text-ink-500';
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-3 py-3 text-left ${level === 0 ? 'min-h-14' : 'min-h-12'} ${text}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 text-ink-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        hidden={!open}
        className={level === 0 ? 'pb-3' : level === 1 ? 'border-l border-line pb-2 pl-4' : 'pb-1'}
      >
        {children}
      </div>
    </div>
  );
}

function MobileLink({
  link,
  menu,
  extra,
  quiet = false,
}: {
  link: { label: string; href: string; description?: string };
  /** Utility link ("All products", "Pricing"): blue, medium weight, no description. */
  quiet?: boolean;
  menu: string;
  extra?: { industry?: string; product?: string };
}) {
  return (
    <Link
      href={link.href}
      onClick={() =>
        trackNavClick({ menu: `mobile-${menu}`, label: link.label, href: link.href, ...extra })
      }
      className="-mx-2 block min-h-11 rounded-lg px-2 py-3 hover:bg-surface focus-visible:bg-surface"
    >
      <span
        className={`block leading-snug ${
          quiet ? 'text-base font-medium text-brand-700' : 'text-lg font-semibold text-ink-950'
        }`}
      >
        {link.label}
      </span>
      {link.description && (
        <span className="mt-1 block text-sm font-normal leading-relaxed text-ink-700">
          {link.description}
        </span>
      )}
    </Link>
  );
}

export function MobileDrawer({ country, open }: { country: CountryCode; open: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string | null>(null);
  /** The drawer starts exactly under the header, whether or not the announcement bar is showing. */

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;
  // Only reached on the client after a tap, so reading the header's position here is safe.
  const top = Math.round(document.querySelector('header')?.getBoundingClientRect().bottom ?? 64);
  const L = (href: string) => localHref(country, href);
  const toggle = (id: string) => {
    setExpanded(expanded === id ? null : id);
    setIndustry(null);
  };

  return (
    <div
      id="mobile-menu"
      style={{ top }}
      className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden bg-white min-[1180px]:hidden"
    >
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-2">
        <div className="divide-y divide-line">
          {MAIN_NAV.map((item) => (
            <Accordion
              key={item.id}
              label={item.label}
              open={expanded === item.id}
              onToggle={() => toggle(item.id)}
            >
              {item.menu.type === 'products' && (
                <>
                  <MobileLink
                    link={{ label: 'All products', href: L('/products/') }}
                    menu="products"
                    quiet
                  />
                  {INDUSTRIES.map((i) => (
                    <Accordion
                      key={i.slug}
                      level={1}
                      label={i.shortName}
                      open={industry === i.slug}
                      onToggle={() => setIndustry(industry === i.slug ? null : i.slug)}
                    >
                      <MobileLink
                        link={{
                          label: `All ${i.shortName} products`,
                          href: L(industryProductsPath(i)),
                        }}
                        menu="products"
                        quiet
                        extra={{ industry: i.slug }}
                      />
                      <p className="mt-3 border-t border-line px-2 pb-1 pt-5 text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
                        SaaS products
                      </p>
                      {saasOf(i).map((p) => (
                        <MobileLink
                          key={p.slug}
                          link={{
                            label: p.name,
                            href: L(productPath(i, p)),
                            description: p.summary,
                          }}
                          menu="products"
                          extra={{ industry: i.slug, product: p.slug }}
                        />
                      ))}
                      <p className="mt-3 border-t border-line px-2 pb-1 pt-5 text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
                        AI-native products
                      </p>
                      {aiOf(i).map((p) => (
                        <MobileLink
                          key={p.slug}
                          link={{
                            label: p.name,
                            href: L(productPath(i, p)),
                            description: p.summary,
                          }}
                          menu="products"
                          extra={{ industry: i.slug, product: p.slug }}
                        />
                      ))}
                    </Accordion>
                  ))}
                  <MobileLink
                    link={{ label: 'Pricing', href: L('/pricing/') }}
                    menu="products"
                    quiet
                  />
                </>
              )}
              {item.menu.type === 'industries' && (
                <>
                  <MobileLink
                    link={{ label: 'All industries', href: L('/industries/') }}
                    menu="industries"
                    quiet
                  />
                  {INDUSTRIES.map((i) => (
                    <Accordion
                      key={i.slug}
                      level={1}
                      label={i.shortName}
                      open={industry === i.slug}
                      onToggle={() => setIndustry(industry === i.slug ? null : i.slug)}
                    >
                      <MobileLink
                        link={{ label: `${i.shortName} overview`, href: L(industryPath(i)) }}
                        menu="industries"
                        quiet
                        extra={{ industry: i.slug }}
                      />
                      {i.verticals.map((v) => (
                        <MobileLink
                          key={v.slug}
                          link={{
                            label: v.name,
                            href: L(verticalPath(i, v)),
                            description: v.blurb,
                          }}
                          menu="industries"
                          extra={{ industry: i.slug }}
                        />
                      ))}
                    </Accordion>
                  ))}
                </>
              )}
              {item.menu.type === 'columns' && (
                <>
                  {item.menu.columns.map((c, idx) => (
                    <div key={c.title}>
                      <p
                        className={`px-2 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-ink-500 ${idx > 0 ? 'mt-3 border-t border-line pt-5' : 'pt-2'}`}
                      >
                        {c.title}
                      </p>
                      {c.links.map((l: NavLink) => (
                        <MobileLink key={l.href} link={{ ...l, href: L(l.href) }} menu={item.id} />
                      ))}
                    </div>
                  ))}
                  {item.menu.featured === 'careers' && (
                    <div className="pt-4">
                      <HiringCard country={country} menu={item.id} />
                    </div>
                  )}
                </>
              )}
            </Accordion>
          ))}
        </div>
        {LATEST_INSIGHTS.length > 0 && (
          <section aria-label="Featured reads" className="py-6">
            <p className="pb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
              Featured reads
            </p>
            <ul className="space-y-3">
              {LATEST_INSIGHTS.slice(0, 3).map((a) => (
                <li key={a.href}>
                  <Link
                    href={L(a.href)}
                    onClick={() =>
                      trackNavClick({ menu: 'mobile-featured', label: a.title, href: a.href })
                    }
                    className="flex gap-4 rounded-xl border border-line p-3 transition hover:border-brand-600/40 focus-visible:border-brand-600/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- local SVG cover art, nothing to optimise */}
                    <img
                      src={a.image}
                      alt=""
                      width={128}
                      height={80}
                      loading="lazy"
                      className="h-20 w-32 shrink-0 rounded-lg object-cover"
                    />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ink-500">
                        {a.type} · {a.industry}
                      </span>
                      <span className="mt-1 text-sm font-semibold leading-snug text-ink-950">
                        {a.title}
                      </span>
                      <span className="mt-auto pt-1 text-xs text-ink-500">{a.readTime}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </nav>
      <div className="grid grid-cols-2 gap-3 border-t border-line bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <LinkButton href={L(CTA.trial.href)} variant="outline-brand" size="lg">
          {CTA.trial.label}
        </LinkButton>
        <LinkButton href={L(demoHref('drawer'))} size="lg">
          {CTA.demo.label}
        </LinkButton>
      </div>
    </div>
  );
}
