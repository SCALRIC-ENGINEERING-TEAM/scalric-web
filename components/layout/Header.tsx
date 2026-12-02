'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { MAIN_NAV, CTA, type NavItem } from '@/lib/site/navigation';
import { localHref, stripCountry } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { Logo } from './Logo';
import { CountrySwitcher } from './CountrySwitcher';
import { ColumnsMenu, IndustriesMenu, ProductsMenu, SimpleMenu } from './MegaMenus';
import { MobileDrawer } from './MobileDrawer';
import { LinkButton } from '@/components/ui/LinkButton';

const HOVER_CLOSE_DELAY = 140;

/**
 * Layer 1 global bar: logo | 7 zones with mega-menus | search | country | trial | demo.
 * Menus open on hover or keyboard (button), close on Escape, outside click or navigation.
 * Every label is a real <a href> so crawlers follow the whole site structure.
 */
export function Header({ country }: { country: CountryCode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = stripCountry(usePathname());

  const close = useCallback(() => setOpenId(null), []);
  const open = (id: string) => {
    clearTimeout(closeTimer.current);
    setOpenId(id);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, HOVER_CLOSE_DELAY);
  };

  useEffect(() => close(), [pathname, close]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onDown = (e: MouseEvent) => !barRef.current?.contains(e.target as Node) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [close]);

  const isActive = (item: NavItem) => pathname === item.href || pathname.startsWith(item.href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div ref={barRef} className="relative mx-auto flex h-16 w-full max-w-site items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo country={country} priority />

        <nav aria-label="Main" className="ml-4 hidden flex-1 lg:block" onMouseLeave={scheduleClose}>
          <ul className="flex items-center">
            {MAIN_NAV.map((item) => {
              const expanded = openId === item.id;
              const wide = item.menu.type === 'products' || item.menu.type === 'industries';
              const active = isActive(item);
              return (
                <li
                  key={item.id}
                  className={wide ? '' : 'relative'}
                  onMouseEnter={() => open(item.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) scheduleClose();
                  }}
                >
                  <div className={`relative flex items-center ${active || expanded ? 'text-brand-700' : 'text-ink-950'}`}>
                    <Link
                      href={localHref(country, item.href)}
                      aria-current={active ? 'page' : undefined}
                      className="py-5 pl-3 text-[0.95rem] font-semibold hover:text-brand-700"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`menu-${item.id}`}
                      aria-label={`${item.label} menu`}
                      onClick={() => (expanded ? close() : open(item.id))}
                      className="rounded p-1.5"
                    >
                      <ChevronDown aria-hidden className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                    {(active || expanded) && <span aria-hidden className="absolute inset-x-3 -bottom-px h-0.5 bg-brand-600" />}
                  </div>

                  {expanded && (
                    <div
                      id={`menu-${item.id}`}
                      className={wide ? 'absolute inset-x-4 top-full sm:inset-x-6 lg:inset-x-8' : 'absolute left-0 top-full'}
                    >
                      {item.menu.type === 'products' && <ProductsMenu country={country} onNavigate={close} />}
                      {item.menu.type === 'industries' && <IndustriesMenu country={country} onNavigate={close} />}
                      {item.menu.type === 'columns' && (
                        <ColumnsMenu country={country} onNavigate={close} columns={item.menu.columns} cta={item.menu.cta} />
                      )}
                      {item.menu.type === 'simple' && <SimpleMenu country={country} onNavigate={close} links={item.menu.links} />}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link
            href={localHref(country, '/search/')}
            aria-label="Search Scalric"
            className="grid size-10 place-items-center rounded-lg text-ink-700 transition-colors hover:bg-surface hover:text-ink-950"
          >
            <Search aria-hidden strokeWidth={1.9} className="size-[1.15rem]" />
          </Link>
          <div className="hidden sm:block">
            <CountrySwitcher country={country} />
          </div>
          {/* Hairline divider: utilities (search, country) on the left, actions on the right. */}
          <span aria-hidden className="mx-1.5 hidden h-6 w-px bg-line sm:block" />
          <div className="hidden xl:block">
            <LinkButton href={localHref(country, CTA.trial.href)} variant="outline-brand" size="sm">
              {CTA.trial.label}
            </LinkButton>
          </div>
          {/* Book a demo is never hidden, on any screen (build brief). */}
          <LinkButton href={localHref(country, CTA.demo.href)} size="sm">
            {CTA.demo.label}
          </LinkButton>
          <button
            type="button"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            aria-expanded={drawer}
            onClick={() => setDrawer((v) => !v)}
            className="grid size-10 place-items-center rounded-lg text-ink-950 hover:bg-surface lg:hidden"
          >
            {drawer ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <MobileDrawer country={country} open={drawer} onClose={() => setDrawer(false)} />
    </header>
  );
}
