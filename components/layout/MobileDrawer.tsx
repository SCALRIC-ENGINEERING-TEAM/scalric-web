'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { INDUSTRIES, industryPath } from '@/lib/site/catalog';
import { MAIN_NAV, CTA, type NavLink } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { CountrySwitcher } from './CountrySwitcher';
import { LinkButton } from '@/components/ui/LinkButton';

/** Accordion links per zone. Products and Industries list the six industry hubs. */
function linksFor(id: string): NavLink[] {
  const item = MAIN_NAV.find((n) => n.id === id)!;
  if (item.menu.type === 'products') {
    return [
      { label: 'All products', href: '/products/' },
      ...INDUSTRIES.map((i) => ({ label: i.shortName, href: `/products/#${i.slug}` })),
      { label: 'Pricing', href: '/pricing/' },
    ];
  }
  if (item.menu.type === 'industries') return INDUSTRIES.map((i) => ({ label: i.shortName, href: industryPath(i) }));
  if (item.menu.type === 'columns') return item.menu.columns.flatMap((c) => c.links);
  return item.menu.links;
}

export function MobileDrawer({ country, open, onClose }: { country: CountryCode; open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(onClose, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;
  const L = (href: string) => localHref(country, href);

  return (
    <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-hidden bg-white lg:hidden">
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-2">
        <ul className="divide-y divide-line">
          {MAIN_NAV.map((item) => {
            const isOpen = expanded === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold text-ink-950"
                >
                  {item.label}
                  <ChevronDown aria-hidden className={`size-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <ul className="pb-3 pl-1">
                    {linksFor(item.id).map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={L(l.href)} className="block rounded-md px-2 py-2.5 text-base text-brand-700 hover:bg-brand-50">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        <div className="py-5">
          <CountrySwitcher country={country} align="left" />
        </div>
      </nav>
      <div className="grid grid-cols-2 gap-3 border-t border-line bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <LinkButton href={L(CTA.trial.href)} variant="outline" size="lg">
          {CTA.trial.label}
        </LinkButton>
        <LinkButton href={L(CTA.demo.href)} size="lg">
          {CTA.demo.label}
        </LinkButton>
      </div>
    </div>
  );
}
