import { readConsent } from '@/lib/consent/consent';
import { safeSearchTerm } from '@/lib/search/safe-term';

export interface NavClick {
  menu: string;
  label: string;
  href: string;
  industry?: string;
  product?: string;
}

export type DemoEvent =
  'demo_form_view' | 'demo_form_start' | 'demo_step1_complete' | 'demo_booked';

/**
 * Booking funnel events. Never pass anything the visitor typed. `event_id` lets a later
 * server-side copy of the same event be counted once.
 */
export function trackDemo(
  event: DemoEvent,
  detail: { event_id?: string; campaign?: string; industry?: string } = {},
) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...detail });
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

export type EventRegistrationEvent = 'event_register_start' | 'event_register_complete';

/** Event registration funnel. Only the event's slug and type go in, never anything typed. */
export function trackEventRegistration(
  event: EventRegistrationEvent,
  detail: { event_slug: string; event_type: string },
) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...detail });
}

export type ServiceEvent =
  'service_view' | 'service_cta_click' | 'services_form_start' | 'services_form_submit';

/** Services funnel. Only the service's name and the button used go in, never anything typed. */
export function trackService(event: ServiceEvent, detail: { service: string; intent?: string }) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...detail });
}

export type InsightEvent =
  'article_view' | 'scroll_75' | 'toc_click' | 'cta_click' | 'newsletter_signup' | 'asset_download';

/** Insights funnel. Only the article, its topic and the link type go in, never anything typed. */
export function trackInsight(
  event: InsightEvent,
  detail: { article?: string; topic?: string; type?: string; destination?: string } = {},
) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...detail });
}

/**
 * A search that found nothing, to show which pages are missing. Sent only with analytics consent,
 * and only when the words pass the personal data filter.
 */
export function trackEmptySearch(query: string) {
  if (typeof window === 'undefined' || !readConsent()?.analytics) return;
  const term = safeSearchTerm(query);
  if (!term) return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event: 'search_no_results', search_term: term });
}
