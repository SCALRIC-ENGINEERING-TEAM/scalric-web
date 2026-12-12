'use client';

import { useId, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { trackInsight } from '@/lib/analytics/track';
import { submitLead } from '@/lib/api-client/leads';
import type { CountryCode } from '@/lib/countries';

type State =
  { status: 'idle' | 'sending' } | { status: 'done' } | { status: 'error'; message: string };

export function NewsletterForm({
  country,
  source = 'footer-newsletter',
}: {
  country: CountryCode;
  /** Where the sign-up happened, for reporting. Lowercase letters, numbers and hyphens. */
  source?: string;
}) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const inputId = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get('company_website')) return; // honeypot: bots fill hidden fields
    setState({ status: 'sending' });
    const result = await submitLead({
      type: 'newsletter',
      email: String(form.get('email') ?? '').trim(),
      country,
      source,
      consent: true,
    });
    if (result.ok) trackInsight('newsletter_signup', { type: source });
    setState(result.ok ? { status: 'done' } : { status: 'error', message: result.message });
  }

  if (state.status === 'done') {
    return (
      <p
        role="status"
        className="flex items-center gap-2 rounded-lg bg-saas/10 px-4 py-3 text-sm font-semibold text-[#116b60]"
      >
        <Check aria-hidden className="size-4" /> You are subscribed. Thank you.
      </p>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Work email address
      </label>
      <div className="flex overflow-hidden rounded-lg bg-white">
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="min-w-0 flex-1 px-3.5 py-3 text-sm text-ink-950 placeholder:text-ink-500 focus:outline-none"
        />
        {/* Honeypot. Hidden from people and assistive tech. */}
        <input
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />
        <button
          type="submit"
          disabled={state.status === 'sending'}
          aria-label="Subscribe to the newsletter"
          className="grid w-12 place-items-center bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-60"
        >
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
      {state.status === 'error' && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-600">
          {state.message}
        </p>
      )}
    </form>
  );
}
