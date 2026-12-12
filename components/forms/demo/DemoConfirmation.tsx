'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Building2,
  CalendarCheck,
  CalendarPlus,
  Check,
  Mail,
  RefreshCw,
  UserRound,
} from 'lucide-react';
import { SelectBox } from '@/components/forms/SelectBox';
import {
  DEMO_ROLES,
  DEMO_SIZES,
  parseDemoSession,
  readDemoSessionRaw,
  sendDemoDetails,
  type DemoSession,
} from '@/lib/api-client/demo';
import { COUNTRIES } from '@/lib/countries';
import { CONTACT, SITE } from '@/lib/site/config';

const noop = () => () => {};

const ROLE_SELECT = DEMO_ROLES.map((r) => ({ ...r, visual: <UserRound className="size-5" /> }));
const SIZE_SELECT = DEMO_SIZES.map((s) => ({ ...s, visual: <Building2 className="size-5" /> }));

const PREPARE = [
  'Think of the two or three jobs that eat most of your week',
  'Note the tools you use today for bookings, records and billing',
  'Invite anyone who helps run the day or approves the choice',
];

/** A calendar file made in the browser. Marked tentative until we confirm the time. */
function downloadCalendarFile(session: DemoSession) {
  const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const start = new Date(session.slot!);
  const end = new Date(start.getTime() + (session.minutes ?? 30) * 60_000);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Scalric//Demo//EN',
    'BEGIN:VEVENT',
    `UID:${session.id}@scalric.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    'SUMMARY:Scalric demo (awaiting confirmation)',
    `DESCRIPTION:Requested on ${SITE.url}. We confirm by email. Questions: ${CONTACT.general}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'scalric-demo.ics';
  link.click();
  URL.revokeObjectURL(url);
}

/** What was requested, how to prepare, and the optional questions. */
export function DemoConfirmation({ bookHref }: { bookHref: string }) {
  const raw = useSyncExternalStore(noop, readDemoSessionRaw, () => '');
  const session = parseDemoSession(raw);
  const card = 'rounded-2xl border border-line bg-white p-5 shadow-card sm:p-7';

  if (!session) {
    return (
      <div className={`${card} text-center`}>
        <p className="text-lg font-bold text-ink-950">There is no booking in this tab.</p>
        <Link href={bookHref} className="mt-3 inline-block font-bold text-brand-700 underline">
          Go to Book a demo
        </Link>
      </div>
    );
  }

  const when =
    session.slot &&
    new Intl.DateTimeFormat(COUNTRIES[session.country].locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date(session.slot));
  const action =
    'inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-600/40 bg-white px-4 text-sm font-bold text-brand-700 hover:border-brand-600';

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:items-start">
      <div className="space-y-6">
        <div className={`${card} border-t-4 !border-t-brand-600`}>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-700">
            <CalendarCheck aria-hidden className="size-5" />
            {when ? 'Time requested' : 'Details received'}
          </p>
          <p className="mt-3 text-2xl font-extrabold leading-snug text-ink-950">
            {when ?? 'We will email you to agree a time'}
          </p>
          <p className="mt-2 text-ink-700">
            We reply to <strong className="break-all text-ink-950">{session.email}</strong> within
            one business day{when ? ' to confirm the time' : ''}. A Scalric product specialist will
            run your walkthrough.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {when && (
              <button
                type="button"
                onClick={() => downloadCalendarFile(session)}
                className={action}
              >
                <CalendarPlus aria-hidden className="size-4" />
                Add to calendar
              </button>
            )}
            <a href={`${bookHref}?change=1&src=thank-you`} className={action}>
              <RefreshCw aria-hidden className="size-4" />
              {when ? 'Change the time' : 'See times again'}
            </a>
            <a href={`mailto:${CONTACT.general}?subject=My%20Scalric%20demo`} className={action}>
              <Mail aria-hidden className="size-4" />
              Email us
            </a>
          </div>
        </div>
        <div className={card}>
          <h2 className="text-xl font-extrabold">How to prepare</h2>
          <ul className="mt-3 space-y-2.5">
            {PREPARE.map((tip) => (
              <li key={tip} className="flex gap-3 text-ink-900">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Details session={session} className={card} />
    </div>
  );
}

function Details({ session, className }: { session: DemoSession; className: string }) {
  const id = useId();
  const [role, setRole] = useState('');
  const [size, setSize] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [problem, setProblem] = useState('');
  const health = session.industry === 'healthcare-medical';

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim() || undefined;
    setState('sending');
    setProblem('');
    const result = await sendDemoDetails(session, {
      role: role || undefined,
      locations: size || undefined,
      tools: text('tools'),
      notes: text('notes'),
    });
    if (result.ok) return setState('done');
    setState('idle');
    setProblem(result.message);
  }

  if (state === 'done') {
    return (
      <div role="status" className={`${className} py-12 text-center`}>
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-600 text-white">
          <Check aria-hidden className="size-7" />
        </span>
        <p className="mt-3 text-xl font-extrabold text-ink-950">Thank you</p>
        <p className="mt-1 text-ink-700">We will shape the walkthrough around your answers.</p>
      </div>
    );
  }

  const label = 'mb-1.5 block text-sm font-bold text-ink-950';
  const control =
    'w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink-950 focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30';

  return (
    <form method="post" onSubmit={onSubmit} className={`${className} space-y-4`}>
      <div>
        <h2 className="text-xl font-extrabold">Help us prepare</h2>
        <p className="mt-1 text-sm text-ink-700">All optional. Your request is already in.</p>
      </div>
      <div>
        <span id={`${id}-role`} className={label}>
          Your role
        </span>
        <SelectBox
          id={`${id}-role-box`}
          name="role"
          labelId={`${id}-role`}
          options={ROLE_SELECT}
          value={role}
          onChange={setRole}
          placeholder="Choose a role"
          placeholderVisual={<UserRound className="size-5" />}
        />
      </div>
      <div>
        <span id={`${id}-size`} className={label}>
          {health ? 'How many clinics?' : 'How many locations?'}
        </span>
        <SelectBox
          id={`${id}-size-box`}
          name="locations"
          labelId={`${id}-size`}
          options={SIZE_SELECT}
          value={size}
          onChange={setSize}
          placeholder="Choose a number"
          placeholderVisual={<Building2 className="size-5" />}
        />
      </div>
      <div>
        <label htmlFor={`${id}-tools`} className={label}>
          {health ? 'Practice management system you use' : 'Main software you use today'}
        </label>
        <input id={`${id}-tools`} name="tools" maxLength={200} className={control} />
      </div>
      <div>
        <label htmlFor={`${id}-notes`} className={label}>
          {health ? 'Compliance needs or anything else' : 'What should we focus on?'}
        </label>
        <textarea id={`${id}-notes`} name="notes" rows={4} maxLength={1000} className={control} />
        <p className="mt-1 text-xs text-ink-700">
          Please do not include patient information, passwords or card details.
        </p>
      </div>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-600 px-6 font-bold text-white hover:bg-brand-700 disabled:opacity-55"
      >
        {state === 'sending' ? 'Sending…' : 'Send answers'}
      </button>
      {problem && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {problem}
        </p>
      )}
    </form>
  );
}
