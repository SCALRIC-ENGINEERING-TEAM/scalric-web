'use client';

import { usePathname } from 'next/navigation';

/** Ad landing pages have one goal, so the site menus and footer stay off them. */
export function HideOnLanding({ children }: { children: React.ReactNode }) {
  return /\/lp\//.test(usePathname()) ? null : children;
}
