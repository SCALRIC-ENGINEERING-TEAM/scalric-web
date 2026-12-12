'use client';

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Boxes, Check, Globe, Loader2, Lock } from 'lucide-react';
import { SelectBox } from '@/components/forms/SelectBox';
import { INDUSTRY_SELECT, LOCATION_SELECT } from '@/components/forms/demo/options';
import { SlotCalendar } from '@/components/forms/demo/SlotCalendar';
import { trackDemo } from '@/lib/analytics/track';
import { CONTACT_LIMITS, EMAIL_PATTERN } from '@/lib/api-client/contact';
import {
  DEMO_INDUSTRY_OPTIONS,
  PHONE_PATTERN,
  fetchDemoSlots,
  holdDemoSlot,
  parseDemoSession,
  readDemoSessionRaw,
  requestDemo,
  saveDemoSession,
  type DemoSession,
} from '@/lib/api-client/demo';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { CONTACT } from '@/lib/site/config';

type Field = 'name' | 'email' | 'company' | 'industry' | 'location' | 'phone';
type Errors = Partial<Record<Field, string>>;

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|icloud|live|aol|protonmail|proton)\./i;
const PHONE_EXAMPLE: Record<CountryCode, string> = {
  us: '+1 555 000 0000',
  uk: '+44 7700 000000',
  au: '+61 400 000 000',
  in: '+91 90000 00000',
};

const noop = () => () => {};
const knownIndustry = (value: string) => DEMO_INDUSTRY_OPTIONS.some((o) => o.value === value);
const fromUrl = (key: string) => new URLSearchParams(window.location.search).get(key) ?? '';

function validate(data: FormData): Errors {
  const text = (key: string) => String(data.get(key) ?? '').trim();
  const errors: Errors = {};
  if (text('name').length < 2) errors.name = 'Enter your first and last name.';
  if (!EMAIL_PATTERN.test(text('email'))) errors.email = 'Enter a valid email address.';
  if (text('company').length < 2) errors.company = 'Enter your company or practice name.';
  if (!knownIndustry(text('industry'))) errors.industry = 'Choose your industry.';
  if (!text('location')) errors.location = 'Choose your country.';
  if (text('phone') && !PHONE_PATTERN.test(text('phone'))) {
    errors.phone = 'Use digits, spaces and an optional + at the start.';
  }
  return errors;
}

const control =
  'min-h-[3.25rem] w-full rounded-xl border bg-white px-4 py-2.5 text-base text-ink-950 transition-colors placeholder:text-ink-500 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';
const primary =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-55';
const label = 'mb-1.5 flex items-baseline justify-between text-sm font-bold text-ink-950';

/** Book a demo: who you are, then a time. The optional questions come after, on the next page. */
export function DemoBooking({
  country,
  privacyHref,
  thanksHref,
  defaultIndustry = '',
  campaign,
  heading = 'Book your demo',
}: {
  country: CountryCode;
  privacyHref: string;
  thanksHref: string;
  defaultIndustry?: string;
  campaign?: string;
  heading?: string;
}) {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  // False in the server HTML, so nothing can be submitted before the checks are running.
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const urlIndustry = useSyncExternalStore(
    noop,
    () => (knownIndustry(fromUrl('industry')) ? fromUrl('industry') : ''),
    () => '',
  );
  const changing = useSyncExternalStore(
    noop,
    () => fromUrl('change') === '1',
    () => false,
  );
  const storedRaw = useSyncExternalStore(noop, readDemoSessionRaw, () => '');

  const [created, setCreated] = useState<DemoSession | null>(null);
  const session = created ?? (changing ? parseDemoSession(storedRaw) : null);
  const [picked, setPicked] = useState<{ industry?: string; location?: string }>({});
  const industry = picked.industry ?? (urlIndustry || defaultIndustry);
  const location = picked.location ?? country;
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  useEffect(() => trackDemo('demo_form_view', { campaign }), [campaign]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackDemo('demo_form_start', { campaign });
  };

  const focusTitle = () => requestAnimationFrame(() => titleRef.current?.focus());

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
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
    setBusy(true);
    setProblem('');
    const result = await requestDemo(
      {
        name: text('name'),
        email: text('email'),
        company: text('company'),
        industry: text('industry'),
        location: text('location'),
        phone: text('phone') || undefined,
        newsletter: Boolean(data.get('newsletter')),
        country,
        website: text('website'),
      },
      campaign,
    );
    setBusy(false);
    if (!result.ok) return setProblem(result.message);
    const next: DemoSession = {
      ...result.data,
      name: text('name'),
      email: text('email'),
      company: text('company'),
      industry: text('industry'),
      country,
    };
    saveDemoSession(next);
    setCreated(next);
    trackDemo('demo_step1_complete', { event_id: next.id, campaign, industry: next.industry });
    focusTitle();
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
      <p id={`${id}-${name}-error`} className="mt-1 text-sm font-semibold text-red-700">
        {errors[name]}
      </p>
    );
  const choose = (name: 'industry' | 'location') => (value: string) => {
    setPicked((p) => ({ ...p, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const step = session ? 2 : 1;

  return (
    <div className="rounded-2xl border border-line bg-white shadow-[0_30px_60px_-30px_rgb(17_85_217/0.45)]">
      <div className="rounded-t-2xl border-b border-line px-5 pb-4 pt-5 sm:px-6">
        <h2
          ref={titleRef}
          tabIndex={-1}
          className="text-2xl font-extrabold leading-tight text-ink-950 outline-none"
        >
          {step === 1 ? heading : 'Choose a time'}
        </h2>
        <ol aria-label="Booking steps" className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold">
          {['Your details', 'Your time'].map((name, i) => (
            <li
              key={name}
              aria-current={step === i + 1 ? 'step' : undefined}
              className={`border-t-4 pt-1.5 ${step >= i + 1 ? 'border-brand-600 text-brand-700' : 'border-line text-ink-500'}`}
            >
              {i + 1}. {name}
              {step > i + 1 && <Check aria-label="done" className="ml-1 inline size-3.5" />}
            </li>
          ))}
        </ol>
      </div>

      <div className="p-5 sm:p-6">
        {session ? (
          <TimeStep
            session={session}
            thanksHref={thanksHref}
            campaign={campaign}
            onBooked={(href) => router.push(href)}
          />
        ) : (
          // method="post" keeps typed details out of the address bar if the script never loads.
          <form
            ref={formRef}
            method="post"
            onSubmit={onSubmit}
            onFocus={onStart}
            noValidate
            className="space-y-4"
          >
            <div>
              <label htmlFor={`${id}-name`} className={label}>
                First and last name
              </label>
              <input {...field('name')} autoComplete="name" maxLength={120} required />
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
                onBlur={(e) => setEmail(e.target.value)}
                required
              />
              {error('email')}
              {!errors.email && FREE_MAIL.test(email) && (
                <p role="status" className="mt-1 text-sm text-ink-700">
                  A work email helps us prepare, but this one works too.
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`${id}-company`} className={label}>
                Company or practice name
              </label>
              <input {...field('company')} autoComplete="organization" maxLength={120} required />
              {error('company')}
            </div>
            <div>
              <label id={`${id}-industry-label`} htmlFor={`${id}-industry`} className={label}>
                Industry
              </label>
              <SelectBox
                id={`${id}-industry`}
                name="industry"
                labelId={`${id}-industry-label`}
                options={INDUSTRY_SELECT}
                value={industry}
                onChange={choose('industry')}
                placeholder="Choose your industry"
                placeholderVisual={<Boxes className="size-5" strokeWidth={1.75} />}
                invalid={Boolean(errors.industry)}
                describedBy={errors.industry ? `${id}-industry-error` : undefined}
                required
              />
              {error('industry')}
            </div>
            <div>
              <label id={`${id}-location-label`} htmlFor={`${id}-location`} className={label}>
                Country
              </label>
              <SelectBox
                id={`${id}-location`}
                name="location"
                labelId={`${id}-location-label`}
                options={LOCATION_SELECT}
                value={location}
                onChange={choose('location')}
                placeholder="Choose your country"
                placeholderVisual={<Globe className="size-5" strokeWidth={1.75} />}
                invalid={Boolean(errors.location)}
                describedBy={errors.location ? `${id}-location-error` : undefined}
                required
              />
              {error('location')}
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={label}>
                Phone <span className="font-medium text-ink-500">optional</span>
              </label>
              <input
                {...field('phone')}
                type="tel"
                autoComplete="tel"
                maxLength={30}
                placeholder={PHONE_EXAMPLE[country]}
              />
              {error('phone')}
            </div>
            <label className="flex items-start gap-3 text-sm leading-snug text-ink-900">
              <input
                name="newsletter"
                type="checkbox"
                className="mt-0.5 size-5 shrink-0 accent-brand-600"
              />
              Also send me the Scalric newsletter (optional)
            </label>
            {/* Honeypot. Hidden from people and assistive tech. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <button type="submit" disabled={!ready || busy} className={primary}>
              {busy ? 'Saving…' : 'Book my demo'}
              <ArrowRight aria-hidden className="size-4" />
            </button>
            {problem && <Problem message={problem} />}
            <p className="flex gap-2 text-xs leading-relaxed text-ink-700">
              <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
              <span>
                No obligation. We use these details to arrange your demo, as set out in the{' '}
                <Link
                  href={privacyHref}
                  className="font-bold text-brand-700 underline"
                  lang={COUNTRIES[country].locale}
                >
                  privacy policy
                </Link>
                . Next you choose a time.
              </span>
            </p>
            <noscript>
              <p className="text-sm text-ink-700">
                Booking needs JavaScript. You can email{' '}
                <a href={`mailto:${CONTACT.general}?subject=Demo%20request`}>{CONTACT.general}</a>{' '}
                instead.
              </p>
            </noscript>
          </form>
        )}
      </div>
    </div>
  );
}

function Problem({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm">
      <p className="font-semibold text-red-800">{message}</p>
      <a
        href={`mailto:${CONTACT.general}?subject=Demo%20request`}
        className="mt-1 inline-block font-bold text-brand-700 underline"
      >
        Email us to arrange it
      </a>
    </div>
  );
}

type Slots =
  | { status: 'loading' }
  | { status: 'failed'; message: string }
  | { status: 'ready'; slots: string[]; minutes: number };

/** Loaded only after step one, so the first view stays light. */
function TimeStep({
  session,
  thanksHref,
  campaign,
  onBooked,
}: {
  session: DemoSession;
  thanksHref: string;
  campaign?: string;
  onBooked: (href: string) => void;
}) {
  const [calendar, setCalendar] = useState<Slots>({ status: 'loading' });
  const [slot, setSlot] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  const load = useCallback(
    () =>
      fetchDemoSlots(session.country).then((result) =>
        setCalendar(
          result.ok
            ? { status: 'ready', slots: result.data.slots, minutes: result.data.minutes }
            : { status: 'failed', message: result.message },
        ),
      ),
    [session.country],
  );
  useEffect(() => {
    void load();
  }, [load]);

  async function book() {
    if (!slot || busy || calendar.status !== 'ready') return;
    setBusy(true);
    setProblem('');
    const result = await holdDemoSlot(session, slot);
    setBusy(false);
    if (!result.ok) {
      setProblem(result.message);
      setSlot('');
      return void load();
    }
    saveDemoSession({ ...session, slot: result.data.slot, minutes: calendar.minutes });
    trackDemo('demo_booked', { event_id: session.id, campaign, industry: session.industry });
    onBooked(thanksHref);
  }

  const later = (
    <Link
      href={thanksHref}
      className="inline-flex min-h-11 items-center text-sm font-bold text-brand-700 underline"
      onClick={() => saveDemoSession({ ...session, slot: undefined })}
    >
      None of these work? We will email you instead
    </Link>
  );

  if (calendar.status === 'loading') {
    return (
      <p role="status" className="flex min-h-72 items-center justify-center gap-2 text-ink-700">
        <Loader2 aria-hidden className="size-5 animate-spin text-brand-600" />
        Loading open times…
      </p>
    );
  }
  if (calendar.status === 'failed' || calendar.slots.length === 0) {
    return (
      <div className="space-y-4">
        <p role="status" className="text-ink-900">
          We have your details, but the calendar cannot be shown just now. We will reply by email
          within one business day to agree a time.
        </p>
        {later}
      </div>
    );
  }

  return (
    <div>
      <SlotCalendar
        slots={calendar.slots}
        locale={COUNTRIES[session.country].locale}
        value={slot}
        onChange={setSlot}
      />
      <button type="button" onClick={book} disabled={!slot || busy} className={`mt-5 ${primary}`}>
        {busy ? 'Booking…' : slot ? 'Request this time' : 'Pick a time above'}
        <ArrowRight aria-hidden className="size-4" />
      </button>
      {problem && (
        <div className="mt-3">
          <Problem message={problem} />
        </div>
      )}
      <p className="mt-3 text-xs leading-relaxed text-ink-700">
        A {calendar.minutes}-minute walkthrough. We confirm your time by email within one business
        day.
      </p>
      <div className="text-center">{later}</div>
    </div>
  );
}
