'use client';

import { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { trackService } from '@/lib/analytics/track';
import { CONTACT_LIMITS, EMAIL_PATTERN, submitContact } from '@/lib/api-client/contact';
import type { CountryCode } from '@/lib/countries';

type State = { status: 'idle' | 'sending' } | { status: 'error'; message: string };

const control =
  'min-h-14 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink-950 placeholder:text-ink-500 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

/** A short enquiry on each service page, with the service already chosen. */
export function ServiceEnquiryForm({
  country,
  service,
  slug,
  privacyHref,
  thanksHref,
}: {
  country: CountryCode;
  service: string;
  slug: string;
  privacyHref: string;
  thanksHref: string;
}) {
  const router = useRouter();
  const started = useRef(false);
  const id = useId();
  const [state, setState] = useState<State>({ status: 'idle' });
  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackService('services_form_start', { service: slug });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
    const intent = form.get('intent') === 'proposal' ? 'proposal' : 'talk';
    const text = (key: string) => String(form.get(key) ?? '').trim();
    const fail = (message: string) => setState({ status: 'error', message });
    if (text('name').length < CONTACT_LIMITS.name.min) return fail('Enter your name.');
    if (!EMAIL_PATTERN.test(text('email'))) return fail('Enter a valid email address.');
    if (text('message').length < CONTACT_LIMITS.message.min)
      return fail('Tell us a little more about what you need.');
    if (!form.get('consent')) return fail('Tick the box so we may reply to you.');
    setState({ status: 'sending' });
    const company = text('company');
    const result = await submitContact({
      name: text('name'),
      email: text('email'),
      topic: 'services',
      message: `${company ? `Company: ${company}\n\n` : ''}${text('message')}`.slice(
        0,
        CONTACT_LIMITS.message.max,
      ),
      service: slug,
      intent,
      country,
      consent: true,
      website: text('website'),
      source: `service-${slug}`,
    });
    if (result.ok) {
      trackService('services_form_submit', { service: slug, intent });
      router.push(`${thanksHref}?service=${encodeURIComponent(slug)}`);
      return;
    }
    setState({ status: 'error', message: result.message });
  }

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      onFocus={onStart}
      noValidate
      className="space-y-4 rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-8"
    >
      <h3 className="text-xl font-extrabold text-ink-950">Talk to our team</h3>
      <p className="text-sm text-ink-700">
        About: <strong>{service}</strong>. A specialist replies within one business day.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>
      <div>
        <label htmlFor={`${id}-company`} className="mb-1.5 block text-sm font-bold text-ink-950">
          Company (optional)
        </label>
        <input
          id={`${id}-company`}
          name="company"
          autoComplete="organization"
          maxLength={120}
          className={control}
        />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-bold text-ink-950">
          What do you need?
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          maxLength={1500}
          className={`${control} min-h-32`}
        />
        <p className="mt-1 text-xs text-ink-500">
          Please do not include patient details, passwords or card numbers.
        </p>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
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
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          name="intent"
          value="talk"
          disabled={state.status === 'sending'}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {state.status === 'sending' ? 'Sending…' : 'Talk to our team'}
        </button>
        <button
          type="submit"
          name="intent"
          value="proposal"
          disabled={state.status === 'sending'}
          className="inline-flex h-12 items-center justify-center rounded-lg border border-brand-600/40 bg-white px-6 font-semibold text-brand-700 hover:border-brand-600 hover:bg-brand-50 disabled:opacity-60"
        >
          Request a proposal
        </button>
      </div>
      <p className="flex items-center gap-2 text-xs text-ink-500">
        <Lock aria-hidden className="size-3.5" /> Used only to answer you.
      </p>
    </form>
  );
}
