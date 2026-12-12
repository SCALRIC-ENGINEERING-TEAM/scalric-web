'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { MAIN_NAV, CTA, type NavItem, demoHref } from '@/lib/site/navigation';
import { localHref, stripCountry } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';
import { Logo } from './Logo';
import { CountrySwitcher } from './CountrySwitcher';
import { ColumnsMenu, IndustriesMenu, ProductsMenu } from './MegaMenus';
import { MobileDrawer } from './MobileDrawer';
import { LinkButton } from '@/components/ui/LinkButton';

/** Hover intent: open after 100 ms, close after 250 ms so a diagonal move into the panel never drops it. */
const OPEN_DELAY = 100;
const CLOSE_DELAY = 250;

/**
 * Layer 1 global bar: logo | 7 zones with mega-menus | search | country | trial | demo.
 * - Every menu panel is in the server-rendered HTML (hidden, not removed), so crawlers see all links.
 * - Mouse: hover intent. Keyboard: Down opens, arrows move, Esc closes and returns focus to the trigger.
 * - A dimmed overlay sits behind an open menu; clicking it closes the menu.
 */
export function Header({ country }: { country: CountryCode }) {
  const pathname = stripCountry(usePathname());
  // A menu or the drawer counts as open only on the page it was opened on, so navigating
  // closes both with no effect needed.
  const [openState, setOpenState] = useState<{ id: string; path: string } | null>(null);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const openId = openState?.path === pathname ? openState.id : null;
  const drawer = drawerPath === pathname;
  const setOpenId = (id: string | null) => setOpenState(id ? { id, path: pathname } : null);
  const setDrawer = (v: boolean) => setDrawerPath(v ? pathname : null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const barRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const close = useCallback(() => setOpenState(null), []);
  const openNow = (id: string) => {
    clearTimeout(timer.current);
    setOpenId(id);
  };
  /** Open after a short delay, or instantly when another menu is already open. */
  const openIntent = (id: string) => {
    clearTimeout(timer.current);
    if (openId) return setOpenId(id);
    timer.current = setTimeout(() => setOpenId(id), OPEN_DELAY);
  };
  const closeIntent = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(close, CLOSE_DELAY);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !openId) return;
      triggers.current[openId]?.focus(); // return focus to the trigger
      close();
    };
    const onDown = (e: MouseEvent) => !barRef.current?.contains(e.target as Node) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [close, openId]);

  const isActive = (item: NavItem) => pathname === item.href || pathname.startsWith(item.href);

  /** Arrow keys move through the visible links of an open panel. */
  function onPanelKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]')).filter(
      (a) => a.offsetParent !== null,
    );
    if (!links.length) return;
    e.preventDefault();
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? links.length - 1
          : e.key === 'ArrowDown'
            ? Math.min(i + 1, links.length - 1)
            : Math.max(i - 1, 0);
    links[next]?.focus();
  }

  function onTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, id: string) {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    openNow(id);
    setTimeout(() => {
      const first = Array.from(
        document.getElementById(`menu-${id}`)?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [],
      ).find((a) => a.offsetParent !== null);
      first?.focus();
    }, 60);
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div
          ref={barRef}
          className="relative mx-auto flex h-16 w-full max-w-site items-center gap-2 px-3 min-[360px]:px-4 sm:gap-3 sm:px-6 lg:px-8"
        >
          <Logo country={country} priority />

          <nav
            aria-label="Main"
            className="ml-3 hidden flex-1 min-[1180px]:block"
            onMouseLeave={closeIntent}
          >
            <ul className="flex items-center">
              {MAIN_NAV.map((item) => {
                const expanded = openId === item.id;
                const active = isActive(item);
                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => openIntent(item.id)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeIntent();
                    }}
                  >
                    <div
                      className={`relative flex items-center ${active || expanded ? 'text-brand-700' : 'text-ink-950'}`}
                    >
                      <Link
                        href={localHref(country, item.href)}
                        aria-current={active ? 'page' : undefined}
                        onClick={() =>
                          trackNavClick({ menu: 'main', label: item.label, href: item.href })
                        }
                        className="py-5 pl-2 text-[0.95rem] font-semibold hover:text-brand-700"
                      >
                        {item.label}
                      </Link>
                      <button
                        ref={(el) => {
                          triggers.current[item.id] = el;
                        }}
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={expanded}
                        aria-controls={`menu-${item.id}`}
                        aria-label={`${item.label} menu`}
                        onClick={() => (expanded ? close() : openNow(item.id))}
                        onKeyDown={(e) => onTriggerKeyDown(e, item.id)}
                        className="rounded p-1"
                      >
                        <ChevronDown
                          aria-hidden
                          className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {(active || expanded) && (
                        <span
                          aria-hidden
                          className="absolute inset-x-2 -bottom-px z-20 h-0.5 bg-brand-600"
                        />
                      )}
                    </div>

                    {/* Always in the HTML. `hidden` only hides it visually, so links stay crawlable. */}
                    <div
                      id={`menu-${item.id}`}
                      hidden={!expanded}
                      onKeyDown={onPanelKeyDown}
                      // Every panel spans the container, logo edge to last button.
                      className="absolute left-4 right-4 top-full z-10 sm:left-6 sm:right-6 lg:left-8 lg:right-8"
                    >
                      {item.menu.type === 'products' && (
                        <ProductsMenu country={country} onNavigate={close} />
                      )}
                      {item.menu.type === 'industries' && (
                        <IndustriesMenu country={country} onNavigate={close} />
                      )}
                      {item.menu.type === 'columns' && (
                        <ColumnsMenu
                          id={item.id}
                          label={item.label}
                          href={item.href}
                          intro={item.menu.intro}
                          country={country}
                          onNavigate={close}
                          columns={item.menu.columns}
                          bar={item.menu.bar}
                          featured={item.menu.featured}
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2 min-[1180px]:ml-0">
            <Link
              href={localHref(country, '/insights/search/')}
              aria-label="Search Scalric"
              className="grid size-9 place-items-center rounded-lg text-ink-700 sm:size-10 transition-colors hover:bg-surface hover:text-ink-950"
            >
              <Search aria-hidden strokeWidth={1.9} className="size-[1.15rem]" />
            </Link>
            <div className="hidden sm:block">
              <CountrySwitcher country={country} />
            </div>
            {/* Hairline divider: utilities (search, country) on the left, actions on the right. */}
            <span aria-hidden className="hidden h-6 w-px bg-line sm:block" />
            <div className="hidden xl:block">
              <LinkButton
                href={localHref(country, CTA.trial.href)}
                variant="outline-brand"
                size="sm"
              >
                {CTA.trial.label}
              </LinkButton>
            </div>
            {/* Book a demo is never hidden, on any screen (build brief). */}
            <LinkButton
              href={localHref(country, demoHref('nav'))}
              size="sm"
              className="max-[359px]:px-2.5 max-[359px]:text-xs"
            >
              {CTA.demo.label}
            </LinkButton>
            <button
              type="button"
              aria-label={drawer ? 'Close menu' : 'Open menu'}
              aria-expanded={drawer}
              onClick={() => setDrawer(!drawer)}
              className="grid size-9 place-items-center rounded-lg text-ink-950 hover:bg-surface sm:size-10 min-[1180px]:hidden"
            >
              {drawer ? (
                <X aria-hidden className="size-6" />
              ) : (
                <Menu aria-hidden className="size-6" />
              )}
            </button>
          </div>
        </div>

        {/* Dims the page behind an open menu; click to close. Out of flow, so it never shifts layout. */}
        {openId && (
          <div
            aria-hidden
            onClick={close}
            className="absolute inset-x-0 top-full z-0 hidden h-screen bg-[rgb(10_20_40/0.35)] min-[1180px]:block"
          />
        )}
      </header>

      {/* Outside <header>: its backdrop blur would otherwise become the containing block for this fixed drawer. */}
      <MobileDrawer country={country} open={drawer} />
    </>
  );
}
