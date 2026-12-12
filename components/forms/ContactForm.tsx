'use client';

import { useId, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Check, Lock, Send } from 'lucide-react';
import { TopicSelect } from '@/components/forms/TopicSelect';
import {
  CONTACT_LIMITS,
  CONTACT_TOPICS,
  EMAIL_PATTERN,
  isContactTopic,
  submitContact,
} from '@/lib/api-client/contact';
import { CONTACT } from '@/lib/site/config';
import type { CountryCode } from '@/lib/countries';

type Field = 'name' | 'email' | 'topic' | 'message' | 'consent';
type Errors = Partial<Record<Field, string>>;
type State =
  | { status: 'idle' | 'sending' | 'done' }
  | { status: 'error'; message: string; mailto: string | null };

const noop = () => () => {};
/** `?topic=security` preselects a topic. Only known values are ever used. */
const topicFromUrl = () => {
  const value = new URLSearchParams(window.location.search).get('topic') ?? '';
  return isContactTopic(value) ? value : '';
};

function validate(data: FormData): Errors {
  const text = (key: string) => String(data.get(key) ?? '').trim();
  const { name, message } = CONTACT_LIMITS;
  const errors: Errors = {};
  if (text('name').length < name.min) errors.name = 'Enter your name.';
  if (!EMAIL_PATTERN.test(text('email'))) errors.email = 'Enter a valid email address.';
  if (!isContactTopic(text('topic'))) errors.topic = 'Choose a topic.';
  if (text('message').length < message.min) {
    errors.message = `Write at least ${message.min} characters.`;
  }
  if (!data.get('consent')) errors.consent = 'Tick the box so we may reply to you.';
  return errors;
}

const control =
  'min-h-14 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink-950 transition-colors placeholder:text-ink-500 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

export function ContactForm({
  country,
  privacyHref,
}: {
  country: CountryCode;
  privacyHref: string;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ status: 'idle' });
  const [length, setLength] = useState(0);
  // False in the server HTML, so nothing can be submitted before the checks are running.
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const initialTopic = useSyncExternalStore(noop, topicFromUrl, () => '');
  const [chosen, setChosen] = useState<string | null>(null);
  const topicValue = chosen ?? initialTopic;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${first}"], [name="${first}"]`)
        ?.focus();
      return;
    }
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const topic = text('topic');
    if (!isContactTopic(topic)) return;
    setState({ status: 'sending' });
    const result = await submitContact({
      name: text('name'),
      email: text('email'),
      topic,
      message: text('message'),
      country,
      consent: true,
      website: text('website'),
    });
    if (result.ok) return setState({ status: 'done' });
    const to = topic === 'careers' ? CONTACT.careers : CONTACT.general;
    const label = CONTACT_TOPICS.find((t) => t.value === topic)?.label ?? 'Enquiry';
    setState({
      status: 'error',
      message: result.message,
      mailto: result.unavailable
        ? `mailto:${to}?subject=${encodeURIComponent(label)}&body=${encodeURIComponent(`${text('message')}\n\n${text('name')}`)}`
        : null,
    });
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-600 text-white">
          <Check aria-hidden className="size-8" />
        </span>
        <p className="mt-4 text-2xl font-extrabold text-ink-950">Message received</p>
        <p className="mt-2 text-ink-700">Thank you. We will reply to the email address you gave.</p>
      </div>
    );
  }

  const field = (name: Field) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    className: `${control} ${errors[name] ? 'border-red-600' : 'border-line'}`,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
        {errors[name]}
      </p>
    );
  const label = 'mb-1.5 block text-sm font-bold text-ink-950';

  return (
    // method="post" keeps typed details out of the address bar if the script never loads.
    <form ref={formRef} method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input
            {...field('name')}
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name.max}
            required
          />
          {error('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Work email
          </label>
          <input
            {...field('email')}
            type="email"
            autoComplete="email"
            maxLength={CONTACT_LIMITS.email.max}
            required
          />
          {error('email')}
        </div>
      </div>
      <div>
        <label id={`${id}-topic-label`} htmlFor={`${id}-topic`} className={label}>
          Topic
        </label>
        <TopicSelect
          id={`${id}-topic`}
          labelId={`${id}-topic-label`}
          value={topicValue}
          onChange={(value) => {
            setChosen(value);
            setErrors((found) => ({ ...found, topic: undefined }));
          }}
          invalid={Boolean(errors.topic)}
          describedBy={errors.topic ? `${id}-topic-error` : undefined}
        />
        {error('topic')}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Message
        </label>
        <textarea
          {...field('message')}
          rows={5}
          maxLength={CONTACT_LIMITS.message.max}
          onChange={(e) => setLength(e.target.value.length)}
          placeholder="What do you run, and what is slowing you down?"
          required
        />
        <p className="mt-1 flex justify-between gap-4 text-xs text-ink-700">
          <span>Do not include passwords, card, identity or patient details.</span>
          <span className="shrink-0 tabular-nums">
            {length}/{CONTACT_LIMITS.message.max}
          </span>
        </p>
        {error('message')}
      </div>
      {/* Honeypot. Hidden from people and assistive tech. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div>
        <label className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm leading-relaxed text-ink-900">
          <input
            name="consent"
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
          />
          <span>
            I agree that Scalric may use these details to reply to me, as described in the{' '}
            <Link href={privacyHref} className="font-bold text-brand-700 underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {error('consent')}
      </div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-ink-700">
          <Lock aria-hidden className="size-4 shrink-0 text-brand-600" />
          Used only to answer you.
        </p>
        <button
          type="submit"
          disabled={!ready || state.status === 'sending'}
          className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-8 font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
        >
          {state.status === 'sending' ? 'Sending…' : 'Send message'}
          <Send aria-hidden className="size-4" />
        </button>
      </div>
      {state.status === 'error' && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm">
          <p className="font-semibold text-red-800">{state.message}</p>
          {state.mailto && (
            <a href={state.mailto} className="mt-2 inline-block font-bold text-brand-700 underline">
              Send it from your email app instead
            </a>
          )}
        </div>
      )}
      <noscript>
        <p className="text-sm text-ink-700">
          This form needs JavaScript. You can email{' '}
          <a href={`mailto:${CONTACT.general}`}>{CONTACT.general}</a> instead.
        </p>
      </noscript>
    </form>
  );
}
