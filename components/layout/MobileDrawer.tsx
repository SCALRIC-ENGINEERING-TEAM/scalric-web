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
import { MAIN_NAV, CTA, type NavLink } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';
import { CountrySwitcher } from './CountrySwitcher';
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
      ? 'text-lg font-bold text-ink-950'
      : level === 1
        ? 'text-base font-semibold text-ink-900'
        : 'text-sm font-bold uppercase tracking-wide text-ink-500';
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex min-h-12 w-full items-center justify-between gap-3 py-2 text-left ${text}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        hidden={!open}
        className={level === 0 ? 'pb-2' : level === 1 ? 'border-l border-line pb-1 pl-3' : 'pb-1'}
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
}: {
  link: { label: string; href: string; description?: string };
  menu: string;
  extra?: { industry?: string; product?: string };
}) {
  return (
    <Link
      href={link.href}
      onClick={() =>
        trackNavClick({ menu: `mobile-${menu}`, label: link.label, href: link.href, ...extra })
      }
      className="block min-h-11 rounded-md px-2 py-2 text-base text-ink-950 hover:bg-brand-50 hover:text-brand-700"
    >
      {link.label}
      {link.description && (
        <span className="block text-sm leading-snug text-ink-500">{link.description}</span>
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
      className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden bg-white lg:hidden"
    >
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-2">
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
                        extra={{ industry: i.slug }}
                      />
                      <p className="px-2 pt-2 text-xs font-bold uppercase tracking-wide text-ink-500">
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
                      <p className="px-2 pt-2 text-xs font-bold uppercase tracking-wide text-ink-500">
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
                  <MobileLink link={{ label: 'Pricing', href: L('/pricing/') }} menu="products" />
                </>
              )}
              {item.menu.type === 'industries' && (
                <>
                  <MobileLink
                    link={{ label: 'All industries', href: L('/industries/') }}
                    menu="industries"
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
                  {item.menu.columns.map((c) => (
                    <div key={c.title}>
                      <p className="px-2 pt-2 text-xs font-bold uppercase tracking-wide text-ink-500">
                        {c.title}
                      </p>
                      {c.links.map((l: NavLink) => (
                        <MobileLink key={l.href} link={{ ...l, href: L(l.href) }} menu={item.id} />
                      ))}
                    </div>
                  ))}
                </>
              )}
            </Accordion>
          ))}
        </div>
        <div className="py-5">
          <CountrySwitcher country={country} align="left" />
        </div>
      </nav>
      <div className="grid grid-cols-2 gap-3 border-t border-line bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <LinkButton href={L(CTA.trial.href)} variant="outline-brand" size="lg">
          {CTA.trial.label}
        </LinkButton>
        <LinkButton href={L(CTA.demo.href)} size="lg">
          {CTA.demo.label}
        </LinkButton>
      </div>
    </div>
  );
}
