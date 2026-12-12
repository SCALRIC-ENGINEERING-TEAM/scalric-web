'use client';

import { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { EMAIL_PATTERN } from '@/lib/api-client/contact';
import { DEMO_INDUSTRY_OPTIONS } from '@/lib/api-client/demo';
import { registerForEvent } from '@/lib/api-client/events';
import { trackEventRegistration } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';

const control =
  'min-h-12 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-base text-ink-950 placeholder:text-ink-500 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

type Errors = Partial<Record<'firstName' | 'lastName' | 'email' | 'company' | 'industry', string>>;

/** Short on purpose: fewer fields mean more people finish. Everything else can be asked later. */
export function EventRegisterForm({
  country,
  eventSlug,
  eventType,
  thanksHref,
  privacyHref,
  recordingPromise,
}: {
  country: CountryCode;
  eventSlug: string;
  eventType: string;
  thanksHref: string;
  privacyHref: string;
  recordingPromise: boolean;
}) {
  const id = useId();
  const router = useRouter();
  const started = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  const field = (name: keyof Errors) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] && (
      <p
        id={`${id}-${name}-error`}
        role="alert"
        className="mt-1 text-sm font-semibold text-[#b42323]"
      >
        {errors[name]}
      </p>
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) ?? '').trim();
    const next: Errors = {};
    if (!value('firstName')) next.firstName = 'Enter your first name.';
    if (!value('lastName')) next.lastName = 'Enter your last name.';
    if (!EMAIL_PATTERN.test(value('email'))) next.email = 'Enter a valid work email address.';
    if (value('company').length < 2) next.company = 'Enter your company name.';
    if (!DEMO_INDUSTRY_OPTIONS.some((o) => o.value === value('industry')))
      next.industry = 'Choose your industry.';
    setErrors(next);
    setProblem('');
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    const result = await registerForEvent({
      eventSlug,
      firstName: value('firstName'),
      lastName: value('lastName'),
      email: value('email'),
      company: value('company'),
      industry: value('industry'),
      country,
      marketing: form.get('marketing') === 'on',
      website: value('company_website'),
    });
    if (result.ok) {
      trackEventRegistration('event_register_complete', {
        event_slug: eventSlug,
        event_type: eventType,
      });
      router.push(thanksHref);
      return;
    }
    setBusy(false);
    setProblem(result.message);
  }

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        trackEventRegistration('event_register_start', {
          event_slug: eventSlug,
          event_type: eventType,
        });
      }}
      noValidate
      className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-card"
    >
      <h2 className="text-xl font-extrabold text-ink-950">Register for free</h2>
      {recordingPromise && (
        <p className="-mt-2 text-sm text-ink-700">
          Cannot make it live? Register and we will send you the recording.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first`} className="mb-1.5 block text-sm font-bold text-ink-950">
            First name
          </label>
          <input
            id={`${id}-first`}
            name="firstName"
            autoComplete="given-name"
            maxLength={80}
            className={control}
            {...field('firstName')}
          />
          {error('firstName')}
        </div>
        <div>
          <label htmlFor={`${id}-last`} className="mb-1.5 block text-sm font-bold text-ink-950">
            Last name
          </label>
          <input
            id={`${id}-last`}
            name="lastName"
            autoComplete="family-name"
            maxLength={80}
            className={control}
            {...field('lastName')}
          />
          {error('lastName')}
        </div>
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
          {...field('email')}
        />
        {error('email')}
      </div>
      <div>
        <label htmlFor={`${id}-company`} className="mb-1.5 block text-sm font-bold text-ink-950">
          Company
        </label>
        <input
          id={`${id}-company`}
          name="company"
          autoComplete="organization"
          maxLength={120}
          className={control}
          {...field('company')}
        />
        {error('company')}
      </div>
      <div>
        <label htmlFor={`${id}-industry`} className="mb-1.5 block text-sm font-bold text-ink-950">
          Industry
        </label>
        <select
          id={`${id}-industry`}
          name="industry"
          defaultValue=""
          className={control}
          {...field('industry')}
        >
          <option value="" disabled>
            Choose one
          </option>
          {DEMO_INDUSTRY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error('industry')}
      </div>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-snug text-ink-700">
        <input
          type="checkbox"
          name="marketing"
          className="mt-0.5 size-5 shrink-0 accent-[#1155d9]"
        />
        Send me occasional emails about Scalric products and events. Optional.
      </label>
      {problem && (
        <p role="alert" className="text-sm font-semibold text-[#b42323]">
          {problem}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-brand-600 px-5 text-base font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {busy ? 'Registering…' : 'Register'}
      </button>
      <p className="flex items-start gap-2 text-xs leading-snug text-ink-500">
        <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        <span>
          We use your details to run this event and send you the joining details. See our{' '}
          <Link href={privacyHref} className="underline">
            privacy policy
          </Link>
          .
        </span>
      </p>
    </form>
  );
}
