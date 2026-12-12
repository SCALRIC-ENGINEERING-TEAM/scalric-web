import { getConsentRecord } from '@/lib/consent/consent';
import type { CountryCode } from '@/lib/countries';

export interface EventRegistrationInput {
  eventSlug: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  industry: string;
  country: CountryCode;
  marketing: boolean;
  /** Honeypot: always empty for people. */
  website: string;
}

export type EventRegistrationResult = { ok: true } | { ok: false; message: string };

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL?.replace(/\/$/, '');

const TAG = /^[\w .,:+|/-]{1,200}$/;

/** Where the visitor came from, read from the address. Anything odd is dropped. */
function utm() {
  const query = new URLSearchParams(window.location.search);
  const found = ['source', 'medium', 'campaign', 'term', 'content'].flatMap((key) => {
    const value = query.get(`utm_${key}`) ?? '';
    return TAG.test(value) ? [[key, value] as const] : [];
  });
  return found.length > 0 ? Object.fromEntries(found) : undefined;
}

/**
 * POST /v1/public/events/registrations on scalric-api (validated, rate limited, spam protected
 * there). Until the API is deployed, NEXT_PUBLIC_SCALRIC_API_URL is unset and this says so
 * instead of pretending the registration worked.
 */
export async function registerForEvent(
  input: EventRegistrationInput,
): Promise<EventRegistrationResult> {
  if (!API_URL)
    return { ok: false, message: 'Registration is not open yet. Please check back soon.' };
  try {
    const res = await fetch(`${API_URL}/public/events/registrations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({
        ...input,
        source: 'event-page',
        utm: utm(),
        cookieConsent: getConsentRecord(),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return { ok: true };
    return {
      ok: false,
      message:
        res.status === 429
          ? 'Too many attempts. Please wait a minute and try again.'
          : 'Something went wrong on our side. Please try again.',
    };
  } catch {
    return { ok: false, message: 'We could not reach the server. Please try again.' };
  }
}
