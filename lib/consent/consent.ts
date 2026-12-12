/**
 * Visitor consent: one small first-party cookie plus Google Consent Mode v2 signals.
 *
 * - Everything non-essential is DENIED until the visitor chooses, in every country.
 * - The cookie stores the choice, a policy version and a timestamp, so we can prove what was agreed.
 *   Format: `scalric_consent=v2.a{0|1}.m{0|1}.t{unix seconds}` (a = analytics, m = marketing).
 * - A new CONSENT_VERSION asks everyone again (for example when we add a new kind of tag).
 * - Choices last 6 months, then the notice returns.
 * - Withdrawing consent also deletes the tracking cookies that were already set.
 */
export const CONSENT_COOKIE = 'scalric_consent';
export const CONSENT_VERSION = 2;
export const CONSENT_EVENT_OPEN = 'scalric:open-consent';
const CONSENT_EVENT_CHANGE = 'scalric:consent-updated';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 182;

/** Matches the stored value. Update together with CONSENT_VERSION. */
const VALUE_PATTERN = /(?:^|; )scalric_consent=(v2\.a([01])\.m([01])\.t(\d+))/;

export interface Consent {
  analytics: boolean;
  marketing: boolean;
}

/** What was agreed, and when. Sent with every lead and application. */
export interface ConsentRecord extends Consent {
  version: number;
  /** ISO 8601 time of the choice. */
  timestamp: string;
}

function parse(source: string): RegExpMatchArray | null {
  return source.match(VALUE_PATTERN);
}

/** Raw stored value, or '' when the visitor has not chosen (or chose under an older version). */
export function readConsentRaw(): string {
  if (typeof document === 'undefined') return '';
  return parse(document.cookie)?.[1] ?? '';
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT_CHANGE, onChange);
  return () => window.removeEventListener(CONSENT_EVENT_CHANGE, onChange);
}

export function readConsent(): ConsentRecord | null {
  if (typeof document === 'undefined') return null;
  const m = parse(document.cookie);
  if (!m) return null;
  return {
    analytics: m[2] === '1',
    marketing: m[3] === '1',
    version: CONSENT_VERSION,
    timestamp: new Date(Number(m[4]) * 1000).toISOString(),
  };
}

/** Same as readConsent: the record to attach to leads and applications. */
export const getConsentRecord = readConsent;

/** Cookie names that tools set for analytics and for advertising. Only first-party ones can be removed here. */
const ANALYTICS_COOKIES = [/^_ga/, /^_gid$/, /^_gat/];
const MARKETING_COOKIES = [/^_gcl_/, /^_fb[pc]$/];

function expireCookie(name: string) {
  const parts = location.hostname.split('.');
  const domains = new Set<string | undefined>([undefined, location.hostname]);
  // Also try the parent domain, because tools often set cookies there (".example.com").
  if (parts.length > 2) domains.add(`.${parts.slice(-2).join('.')}`);
  for (const domain of domains) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}`;
  }
}

/** Deletes tracking cookies for any purpose the visitor has not allowed. */
function clearTrackingCookies(c: Consent) {
  const names = document.cookie.split('; ').map((pair) => pair.split('=')[0] ?? '');
  for (const name of names) {
    const analytics = ANALYTICS_COOKIES.some((re) => re.test(name));
    const marketing = MARKETING_COOKIES.some((re) => re.test(name));
    if ((analytics && !c.analytics) || (marketing && !c.marketing)) expireCookie(name);
  }
}

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/** Saves the choice, updates Consent Mode v2, removes revoked cookies and tells the page and the tag manager. */
export function saveConsent(c: Consent) {
  const seconds = Math.floor(Date.now() / 1000);
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie =
    `${CONSENT_COOKIE}=v${CONSENT_VERSION}.a${c.analytics ? 1 : 0}.m${c.marketing ? 1 : 0}.t${seconds}` +
    `; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;

  const w = window as DataLayerWindow;
  const state = (v: boolean) => (v ? 'granted' : 'denied');
  w.gtag?.('consent', 'update', {
    analytics_storage: state(c.analytics),
    ad_storage: state(c.marketing),
    ad_user_data: state(c.marketing),
    ad_personalization: state(c.marketing),
  });
  // A named event lets tags fire (or stop) as soon as the choice changes.
  (w.dataLayer ??= []).push({
    event: 'consent_update',
    consent_analytics: c.analytics,
    consent_marketing: c.marketing,
  });

  clearTrackingCookies(c);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT_CHANGE, { detail: c }));
}

/**
 * Inline script for <head>: sets Consent Mode v2 defaults to denied BEFORE any tag can load,
 * then re-applies a saved choice straight away so returning visitors never see the notice flash.
 */
export const CONSENT_BOOTSTRAP = String.raw`(function(){window.dataLayer=window.dataLayer||[];function g(){dataLayer.push(arguments)}window.gtag=g;g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});var m=document.cookie.match(/(?:^|; )scalric_consent=v2\.a([01])\.m([01])\.t\d+/);if(m){var a=m[1]==='1'?'granted':'denied',k=m[2]==='1'?'granted':'denied';g('consent','update',{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k})}})();`;
