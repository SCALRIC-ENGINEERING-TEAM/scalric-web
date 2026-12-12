import { getConsentRecord } from '@/lib/consent/consent';
import type { CountryCode } from '@/lib/countries';

/** Keep the values and limits in step with scalric-api `contact.schema.ts`, which enforces them. */
export const CONTACT_TOPICS = [
  { value: 'products', label: 'A product or demo' },
  { value: 'services', label: 'Custom software or AI consultancy' },
  { value: 'support', label: 'Support for an account' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'media', label: 'Media enquiry' },
  { value: 'security', label: 'Security report' },
  { value: 'careers', label: 'Careers' },
  { value: 'other', label: 'Something else' },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]['value'];

export const CONTACT_LIMITS = {
  name: { min: 2, max: 120 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const isContactTopic = (value: string): value is ContactTopic =>
  CONTACT_TOPICS.some((t) => t.value === value);

export interface ContactInput {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  country: CountryCode;
  consent: boolean;
  /** Honeypot: always empty for people. The API drops anything that fills it. */
  website: string;
  /** Where the message was sent from, for reporting. Lowercase letters, numbers and hyphens. */
  source?: string;
  /** The service page the enquiry came from (its address name). */
  service?: string;
  /** Whether the visitor asked to talk or for a written proposal. */
  intent?: 'talk' | 'proposal';
}

export type ContactResult = { ok: true } | { ok: false; unavailable: boolean; message: string };

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL;

/** POST /v1/public/contact on scalric-api (validated, rate limited, spam filtered there). */
export async function submitContact(input: ContactInput): Promise<ContactResult> {
  if (!API_URL) {
    return {
      ok: false,
      unavailable: true,
      message: 'Online sending is not open yet. Your message has not been sent.',
    };
  }
  try {
    const res = await fetch(`${API_URL.replace(/\/$/, '')}/public/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({
        ...input,
        source: input.source ?? 'contact-page',
        cookieConsent: getConsentRecord(),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return { ok: true };
    return {
      ok: false,
      unavailable: res.status >= 500,
      message:
        res.status === 429
          ? 'Too many attempts. Please wait a minute and try again.'
          : 'Your message could not be sent. Please try again.',
    };
  } catch {
    return {
      ok: false,
      unavailable: true,
      message: 'We could not reach the server. Your message has not been sent.',
    };
  }
}
