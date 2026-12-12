'use client';

import Link from 'next/link';
import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { Check, Send } from 'lucide-react';
import { EMAIL_PATTERN } from '@/lib/api-client/contact';
import { submitLead } from '@/lib/api-client/leads';
import { CONTACT } from '@/lib/site/config';
import type { CountryCode } from '@/lib/countries';

type State = { status: 'idle' | 'sending' | 'done' } | { status: 'error'; message: string };

const noop = () => () => {};
const control =
  'min-h-12 w-full rounded-2xl border bg-white px-4 text-base text-ink-950 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

/** "Don't see your role?" Collects only a name, if offered, and an email address. */
export function TalentForm({
  country,
  privacyHref,
}: {
  country: CountryCode;
  privacyHref: string;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ email?: string; consent?: string }>({});
  const [state, setState] = useState<State>({ status: 'idle' });
  // False in the server HTML, so nothing can be submitted before the checks are running.
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const data = new FormData(e.currentTarget);
    if (data.get('company_website')) return setState({ status: 'done' }); // honeypot
    const email = String(data.get('email') ?? '').trim();
    const name = String(data.get('name') ?? '').trim();
    const found = {
      ...(!EMAIL_PATTERN.test(email) && { email: 'Enter a valid email address.' }),
      ...(!data.get('consent') && { consent: 'Tick the box so we may write to you.' }),
    };
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState({ status: 'sending' });
    const result = await submitLead({
      type: 'talent',
      email,
      ...(name && { name }),
      country,
      source: 'careers-talent-network',
      consent: true,
    });
    setState(result.ok ? { status: 'done' } : { status: 'error', message: result.message });
  }

  if (state.status === 'done') {
    return (
      <p role="status" className="flex items-center gap-3 text-lg font-extrabold text-ink-950">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
          <Check aria-hidden className="size-6" />
        </span>
        Thank you. You are on our talent network list.
      </p>
    );
  }

  const label = 'mb-1.5 block text-sm font-bold text-ink-950';
  return (
    <form ref={formRef} method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name (optional)
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            maxLength={120}
            className={`${control} border-line`}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={`${control} ${errors.email ? 'border-red-600' : 'border-line'}`}
          />
          {errors.email && (
            <p id={`${id}-email-error`} className="mt-1.5 text-sm font-semibold text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>
      <input
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
          <input
            name="consent"
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
          />
          <span>
            I agree that Scalric may keep these details for up to 12 months and email me about
            roles, as set out in the{' '}
            <Link href={privacyHref} className="font-bold text-brand-700 underline">
              applicant privacy notice
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-error`} className="mt-1.5 text-sm font-semibold text-red-700">
            {errors.consent}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={!ready || state.status === 'sending'}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 font-bold text-white hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
      >
        {state.status === 'sending' ? 'Sending…' : 'Join the talent network'}
        <Send aria-hidden className="size-4" />
      </button>
      {state.status === 'error' && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm">
          <p className="font-semibold text-red-800">{state.message}</p>
          <a
            href={`mailto:${CONTACT.careers}?subject=Talent%20network`}
            className="mt-2 inline-block font-bold text-brand-700 underline"
          >
            Email {CONTACT.careers} instead
          </a>
        </div>
      )}
      <noscript>
        <p className="text-sm text-ink-700">
          This form needs JavaScript. You can email{' '}
          <a href={`mailto:${CONTACT.careers}`}>{CONTACT.careers}</a> instead.
        </p>
      </noscript>
    </form>
  );
}
