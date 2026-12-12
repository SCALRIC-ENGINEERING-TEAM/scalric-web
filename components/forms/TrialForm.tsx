'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { Check, Lock } from 'lucide-react';
import { submitLead } from '@/lib/api-client/leads';
import { EMAIL_PATTERN } from '@/lib/api-client/contact';
import type { CountryCode } from '@/lib/countries';

type State = { status: 'idle' | 'sending' | 'done' } | { status: 'error'; message: string };

const control =
  'min-h-14 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink-950 placeholder:text-ink-500 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

export function TrialForm({ country, privacyHref }: { country: CountryCode; privacyHref: string }) {
  const id = useId();
  const [state, setState] = useState<State>({ status: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get('company_website')) return;
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    if (name.length < 2) return setState({ status: 'error', message: 'Enter your name.' });
    if (!EMAIL_PATTERN.test(email))
      return setState({ status: 'error', message: 'Enter a valid email address.' });
    if (!form.get('consent'))
      return setState({ status: 'error', message: 'Tick the box so we may reply to you.' });
    setState({ status: 'sending' });
    const result = await submitLead({
      type: 'trial',
      name,
      email,
      country,
      source: 'trial-page',
      consent: true,
    });
    setState(result.ok ? { status: 'done' } : { status: 'error', message: result.message });
  }

  if (state.status === 'done') {
    return (
      <p
        role="status"
        className="flex items-start gap-3 rounded-2xl bg-brand-50 p-6 font-semibold text-ink-950"
      >
        <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-700" />
        Thank you. We have your request and will reply by email.
      </p>
    );
  }

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="space-y-4 rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-8"
    >
      <h2 className="text-xl font-extrabold text-ink-950">Request a trial</h2>
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-bold text-ink-950">
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          maxLength={120}
          className={control}
        />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-bold text-ink-950">
          Work email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          className={control}
        />
      </div>
      <input
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <label className="flex items-start gap-3 text-sm text-ink-700">
        <input type="checkbox" name="consent" className="mt-1 size-4 accent-brand-600" />
        <span>
          I agree that Scalric may email me about my request.{' '}
          <Link href={privacyHref} className="font-semibold text-brand-700 underline">
            Privacy policy
          </Link>
        </span>
      </label>
      {state.status === 'error' && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={state.status === 'sending'}
        className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {state.status === 'sending' ? 'Sending…' : 'Request a trial'}
      </button>
      <p className="flex items-center gap-2 text-xs text-ink-500">
        <Lock aria-hidden className="size-3.5" /> Used only to answer you.
      </p>
    </form>
  );
}
