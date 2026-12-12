import { getConsentRecord } from '@/lib/consent/consent';
import type { CountryCode } from '@/lib/countries';

export interface LeadInput {
  type: 'newsletter' | 'demo' | 'trial' | 'contact' | 'partner' | 'talent';
  email: string;
  name?: string;
  country: CountryCode;
  source: string;
  consent: boolean;
}

export type LeadResult = { ok: true } | { ok: false; message: string };

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL;

/**
 * POST /v1/public/leads on scalric-api (validated, rate limited, spam protected there).
 * Until the API is deployed, NEXT_PUBLIC_SCALRIC_API_URL is unset and this reports it
 * honestly instead of pretending the sign-up worked.
 */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  if (!API_URL) return { ok: false, message: 'Sign-ups are not open yet. Please check back soon.' };
  try {
    const res = await fetch(`${API_URL.replace(/\/$/, '')}/public/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // The cookie-consent record (what was agreed, when) travels with every lead.
      body: JSON.stringify({ ...input, cookieConsent: getConsentRecord() }),
    });
    if (res.ok) return { ok: true };
    return {
      ok: false,
      message:
        res.status === 429
          ? 'Too many attempts. Please try again later.'
          : 'Something went wrong. Please try again.',
    };
  } catch {
    return { ok: false, message: 'We could not reach the server. Please try again.' };
  }
}
