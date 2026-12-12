import { getConsentRecord } from '@/lib/consent/consent';
import type { CountryCode } from '@/lib/countries';
import { INDUSTRIES } from '@/lib/site/catalog';

/** Keep the values and limits in step with scalric-api `demo.schema.ts`, which enforces them. */
export const DEMO_INDUSTRY_OPTIONS = [
  ...INDUSTRIES.map((i) => ({ value: i.slug, label: i.name })),
  { value: 'other', label: 'Other' },
];

export const DEMO_LOCATIONS = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'au', label: 'Australia' },
  { value: 'in', label: 'India' },
  { value: 'other', label: 'Other' },
] as const;

export const DEMO_ROLES = [
  { value: 'owner', label: 'Owner or director' },
  { value: 'manager', label: 'Practice, site or centre manager' },
  { value: 'operations', label: 'Operations' },
  { value: 'it', label: 'IT or systems' },
  { value: 'other', label: 'Something else' },
] as const;

export const DEMO_SIZES = [
  { value: '1', label: 'One location' },
  { value: '2-5', label: '2 to 5 locations' },
  { value: '6-20', label: '6 to 20 locations' },
  { value: '21+', label: 'More than 20' },
] as const;

export const PHONE_PATTERN = /^[+\d][\d ().-]{5,29}$/;

export type DemoLocation = (typeof DEMO_LOCATIONS)[number]['value'];

export interface DemoInput {
  name: string;
  email: string;
  company: string;
  industry: string;
  location: string;
  phone?: string;
  newsletter: boolean;
  country: CountryCode;
  /** Honeypot: always empty for people. */
  website: string;
}

/** What the later steps need. Kept in this tab only (sessionStorage), never in the address bar. */
export interface DemoSession {
  id: string;
  token: string;
  name: string;
  email: string;
  company: string;
  industry: string;
  country: CountryCode;
  slot?: string;
  minutes?: number;
}

const KEY = 'scalric_demo';

export function readDemoSessionRaw(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
}

export function parseDemoSession(raw: string): DemoSession | null {
  try {
    const value = JSON.parse(raw) as DemoSession;
    return typeof value?.id === 'string' && typeof value.token === 'string' ? value : null;
  } catch {
    return null;
  }
}

export function saveDemoSession(session: DemoSession) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // Storage can be blocked. The booking still works; only the summary page is plainer.
  }
}

const SOURCE = /^[a-z0-9-]{1,60}$/;
const TAG = /^[\w .,:+|/-]{1,200}$/;

/** Where the visitor came from, read from the address. Anything odd is dropped. */
function attribution(campaign?: string) {
  const query = new URLSearchParams(window.location.search);
  const pick = (entries: [string, string][]) => {
    const found = entries.flatMap(([key, param]) => {
      const value = query.get(param) ?? '';
      return TAG.test(value) ? [[key, value] as const] : [];
    });
    return found.length > 0 ? Object.fromEntries(found) : undefined;
  };
  const src = query.get('src') ?? '';
  return {
    source: SOURCE.test(src) ? src : campaign ? 'ad-landing' : 'direct',
    campaign,
    utm: pick(['source', 'medium', 'campaign', 'term', 'content'].map((k) => [k, `utm_${k}`])),
    // Click ids identify an ad click, so they go only with marketing consent.
    clickIds: getConsentRecord()?.marketing
      ? pick(['gclid', 'gbraid', 'wbraid'].map((k) => [k, k]))
      : undefined,
  };
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; message: string };

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL?.replace(/\/$/, '');

async function call<T>(path: string, body?: unknown): Promise<ApiResult<T>> {
  if (!API_URL) {
    return { ok: false, status: 0, message: 'Online booking is not open yet.' };
  }
  try {
    const res = await fetch(`${API_URL}/public/demo${path}`, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      credentials: 'omit',
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return { ok: true, data: (await res.json()) as T };
    const message =
      res.status === 429
        ? 'Too many attempts. Please wait a minute and try again.'
        : res.status === 409
          ? 'That time has just gone or cannot be held. Please choose another.'
          : 'Something went wrong on our side. Please try again.';
    return { ok: false, status: res.status, message };
  } catch {
    return { ok: false, status: 0, message: 'We could not reach the server.' };
  }
}

export const requestDemo = (input: DemoInput, campaign?: string) =>
  call<{ id: string; token: string }>('', {
    ...input,
    ...attribution(campaign),
    cookieConsent: getConsentRecord(),
  });

export const fetchDemoSlots = (country: CountryCode) =>
  call<{ timeZone: string; minutes: number; slots: string[] }>(`/slots?country=${country}`);

export const holdDemoSlot = (session: DemoSession, slot: string) =>
  call<{ slot: string }>(`/${encodeURIComponent(session.id)}/slot`, {
    token: session.token,
    slot,
  });

export const sendDemoDetails = (
  session: DemoSession,
  details: { role?: string; locations?: string; tools?: string; notes?: string },
) =>
  call<{ accepted: true }>(`/${encodeURIComponent(session.id)}/details`, {
    token: session.token,
    ...details,
  });
