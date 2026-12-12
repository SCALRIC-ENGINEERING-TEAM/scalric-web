import Link from 'next/link';
import {
  ArrowRight,
  Ban,
  Layers,
  LifeBuoy,
  Lock,
  MapPin,
  MessageCircle,
  Package,
  Scale,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { COMPLIANCE_NOTES } from '@/lib/site/company-details';
import { PRICING_LINE } from '@/lib/site/demo-content';

const MODELS: { Icon: LucideIcon; kind: string; basis: string; text: string }[] = [
  {
    Icon: Layers,
    kind: 'SaaS products',
    basis: 'Per location, each month',
    text: 'Scheduling, records, orders and billing that run the day.',
  },
  {
    Icon: Sparkles,
    kind: 'AI-native products',
    basis: 'Add-on or by usage',
    text: 'Assistants for calls, notes, quotes and follow-ups.',
  },
];

const QUOTE_FACTORS = [
  { Icon: MapPin, text: 'How many locations you run' },
  { Icon: Package, text: 'Which modules you choose' },
];

const MEASURES: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Lock,
    title: 'Encrypted connections',
    text: 'This website is served over HTTPS with security headers.',
  },
  {
    Icon: ShieldCheck,
    title: 'Checked forms',
    text: 'Input is checked on the server, with limits on repeated requests.',
  },
  { Icon: Ban, title: 'No selling of data', text: 'We do not sell your personal data.' },
];

const NOT_READY: { Icon: LucideIcon; title: string; text: string; topic: string }[] = [
  {
    Icon: MessageCircle,
    title: 'Ask a question',
    text: 'Products, pricing or fit, answered by email.',
    topic: 'products',
  },
  {
    Icon: LifeBuoy,
    title: 'Talk to support',
    text: 'Already a customer? Get help with your account.',
    topic: 'support',
  },
];

const panel =
  'overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-42px_rgb(17_85_217/0.55)]';
const tile = 'grid size-12 shrink-0 place-items-center rounded-xl';

/** What a buyer checks before giving us time: how price works, what happens to data, other routes. */
export function PriceAndTrust({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  const compliance = COMPLIANCE_NOTES[country];

  return (
    <div className="space-y-6">
      <div className={`${panel} grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="flex flex-col bg-gradient-to-br from-brand-700 to-brand-600 p-6 text-white sm:p-9">
          <h3 className="text-2xl font-extrabold leading-tight !text-white sm:text-3xl">
            How pricing works
          </h3>
          <p className="mt-3 leading-relaxed text-white/90">
            You pay for what you use. Your quote depends on two things.
          </p>
          <ul className="mt-5 divide-y divide-white/20 border-y border-white/20">
            {QUOTE_FACTORS.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-3 font-bold">
                <Icon aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <CountryFlag code={country} />
            {PRICING_LINE[country]}
          </p>
          <a
            href="#book"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-white px-6 font-bold text-brand-700 transition-colors hover:bg-brand-50"
          >
            Get your quote in a demo
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
        <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {MODELS.map(({ Icon, kind, basis, text }) => (
            <li key={kind} className="flex flex-col p-6 sm:p-9">
              <span aria-hidden className={`${tile} bg-brand-50 text-brand-700`}>
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              <h4 className="mt-5 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                {kind}
              </h4>
              <p className="mt-2 text-2xl font-extrabold leading-snug text-ink-950">{basis}</p>
              <p className="mt-3 leading-relaxed text-ink-700">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className={panel}>
        <h3 className="border-b border-line px-6 py-5 text-xl font-extrabold sm:px-9">
          How we treat your data
        </h3>
        <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {MEASURES.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 p-6 sm:px-9">
              <span aria-hidden className={`${tile} bg-brand-600 text-white`}>
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-extrabold text-ink-950">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-700">{text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4 border-t border-line bg-brand-50 px-6 py-5 sm:px-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex gap-4">
            <Scale aria-hidden className="mt-1 size-6 shrink-0 text-brand-700" strokeWidth={1.75} />
            <p className="text-sm leading-relaxed text-ink-900">
              <strong className="block text-base text-ink-950">
                {COUNTRIES[country].name}: {compliance.law}
              </strong>
              {compliance.note}
            </p>
          </div>
          <Link
            href={L('/company/trust/')}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
          >
            Trust and security
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <div className="grid items-stretch gap-4 pt-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)]">
        <p className="flex flex-col justify-center">
          <strong className="text-xl font-extrabold text-ink-950">Not ready for a demo?</strong>
          <span className="text-ink-700">Take another route. We still reply.</span>
        </p>
        {NOT_READY.map(({ Icon, title, text, topic }) => (
          // A full page load, so the contact form picks the topic up from the address.
          <a
            key={topic}
            href={`${L('/contact/')}?topic=${topic}#message`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand-600"
          >
            <span
              aria-hidden
              className={`${tile} bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white`}
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold text-ink-950">{title}</span>
              <span className="block text-sm leading-snug text-ink-700">{text}</span>
            </span>
            <ArrowRight
              aria-hidden
              className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
