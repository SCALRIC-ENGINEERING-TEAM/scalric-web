export interface NavClick {
  menu: string;
  label: string;
  href: string;
  industry?: string;
  product?: string;
}

/**
 * Pushes a `nav_click` event to the Google Tag Manager data layer so we can see which
 * menus, industries and products visitors look for. No-op on the server. Consent is
 * handled by the tag manager (tags wait for consent where required).
 */
export function trackNavClick(payload: NavClick) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event: 'nav_click', ...payload });
}
