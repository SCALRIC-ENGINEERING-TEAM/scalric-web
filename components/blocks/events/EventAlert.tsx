import Image from 'next/image';
import Link from 'next/link';
import {
  BellRing,
  CalendarCheck,
  MailCheck,
  MonitorPlay,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

export interface AlertPerk {
  Icon: LucideIcon;
  text: string;
  detail?: string;
}

export const EVENT_PERKS: AlertPerk[] = [
  {
    Icon: BellRing,
    text: 'The day registration opens',
    detail: 'One short email, so you can pick a seat before the session fills.',
  },
  {
    Icon: CalendarCheck,
    text: 'Joining details and a calendar file',
    detail: 'Sent when you register, with a reminder before the session starts.',
  },
  {
    Icon: MonitorPlay,
    text: 'The recording, if you cannot attend live',
    detail: 'Online sessions are recorded and sent to everyone who registers.',
  },
];

const FACTS = ['Free to join', 'Only about events', 'Leave any time'];

/** Where a list is empty: says so plainly, then offers the list with a photo and exactly what joining gives. */
export function EventAlert({
  country,
  source,
  message,
  eyebrow = 'Event alerts',
  perks = EVENT_PERKS,
  facts = FACTS,
  image = '/images/services-team.webp',
  imageAlt = 'A team working at computers in an office',
}: {
  country: CountryCode;
  source: string;
  message: string;
  eyebrow?: string;
  perks?: readonly AlertPerk[];
  facts?: readonly string[];
  image?: string;
  imageAlt?: string;
}) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative min-h-64 bg-brand-50 lg:min-h-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 480px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
          <span aria-hidden className="h-0.5 w-8 bg-brand-600" />
          {eyebrow}
        </p>
        <p className="mt-3 text-2xl font-extrabold leading-snug text-ink-950">{message}</p>

        <p className="mt-6 text-sm font-extrabold text-ink-950">What you will receive</p>
        <ul className="mt-2 border-t border-line">
          {perks.map(({ Icon, text, detail }) => (
            <li key={text} className="flex items-start gap-4 border-b border-line py-3.5">
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-bold text-ink-950">{text}</span>
                {detail && <span className="mt-0.5 block text-sm text-ink-700">{detail}</span>}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-line bg-surface p-4 sm:p-5">
          <p className="flex items-center gap-2 font-extrabold text-ink-950">
            <MailCheck aria-hidden className="size-5 text-brand-600" />
            Get the alert by email
          </p>
          <div className="mt-3 max-w-md">
            <NewsletterForm country={country} source={source} />
          </div>
          <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-ink-500">
            <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
            <span>
              We use your email only to send these alerts and never sell it.{' '}
              <Link
                href={localHref(country, '/legal/privacy/')}
                className="font-semibold text-brand-700 underline"
              >
                Privacy policy
              </Link>
              .
            </span>
          </p>
        </div>

        <ul className="mt-5 grid grid-cols-3 divide-x divide-line text-center text-sm font-bold text-ink-950">
          {facts.map((fact) => (
            <li key={fact} className="px-2">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
