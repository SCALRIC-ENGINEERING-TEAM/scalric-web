/**
 * Visitor consent: one small first-party cookie plus Google Consent Mode v2 signals.
 * Default is DENIED for every non-essential purpose until the visitor chooses
 * (UK, Australia and India: "decline non-essential by default"; applied everywhere to be safe).
 * Cookie format: `scalric_consent=v1.a{0|1}.m{0|1}` (a = analytics, m = marketing), 6 months.
 */
export const CONSENT_COOKIE = 'scalric_consent';
export const CONSENT_EVENT_OPEN = 'scalric:open-consent';
const MAX_AGE = 60 * 60 * 24 * 182;

export interface Consent {
  analytics: boolean;
  marketing: boolean;
}

/** Raw stored value (`v1.a1.m0`), or '' when the visitor has not chosen yet. For useSyncExternalStore. */
export function readConsentRaw(): string {
  if (typeof document === 'undefined') return '';
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(v1\.a[01]\.m[01])`));
  return m ? m[1]! : '';
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener('scalric:consent-updated', onChange);
  return () => window.removeEventListener('scalric:consent-updated', onChange);
}

export function readConsent(): Consent | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=v1\.a([01])\.m([01])`));
  return m ? { analytics: m[1] === '1', marketing: m[2] === '1' } : null;
}

/** Saves the choice, tells the tag manager (Consent Mode v2) and lets other code react. */
export function saveConsent(c: Consent) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=v1.a${c.analytics ? 1 : 0}.m${c.marketing ? 1 : 0}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  const g = (v: boolean) => (v ? 'granted' : 'denied');
  w.gtag?.('consent', 'update', {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.marketing),
    ad_user_data: g(c.marketing),
    ad_personalization: g(c.marketing),
  });
  window.dispatchEvent(new CustomEvent('scalric:consent-updated', { detail: c }));
}

/**
 * Inline script for <head>: sets Consent Mode v2 defaults to denied BEFORE any tag loads,
 * then re-applies a saved choice straight away so returning visitors never flash a banner.
 */
export const CONSENT_BOOTSTRAP = `(function(){window.dataLayer=window.dataLayer||[];function g(){dataLayer.push(arguments)}window.gtag=g;g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=v1\.a([01])\.m([01])/);if(m){var a=m[1]==='1'?'granted':'denied',k=m[2]==='1'?'granted':'denied';g('consent','update',{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k})}})();`;
