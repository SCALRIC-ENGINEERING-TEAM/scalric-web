'use client';

import { useEffect, useState } from 'react';

export interface CapabilityTab {
  id: string;
  label: string;
}

/**
 * Pill bar that stays under the header while the three rows scroll past.
 * Plain anchor links, so it works without JavaScript; the script only highlights the row in view.
 */
export function CapabilityTabs({ tabs }: { tabs: CapabilityTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? '');

  useEffect(() => {
    const rows = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [tabs]);

  return (
    <nav
      aria-label="Run, grow and manage"
      className="sticky top-20 z-30 mx-auto mt-10 w-fit rounded-full border border-line bg-white/95 p-1.5 shadow-[0_10px_30px_-14px_rgb(20_33_61/0.35)] backdrop-blur"
    >
      <ul className="flex items-center gap-1">
        {tabs.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              aria-current={active === t.id ? 'true' : undefined}
              className={`block rounded-full px-5 py-2.5 text-[0.95rem] font-bold transition-colors sm:px-7 ${
                active === t.id
                  ? 'bg-ink-950 text-white'
                  : 'text-ink-700 hover:bg-surface hover:text-ink-950'
              }`}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
