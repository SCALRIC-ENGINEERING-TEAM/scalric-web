import Link from 'next/link';
import { ArrowRight, Check, Mic, CalendarCheck, Sparkles } from 'lucide-react';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { CTA } from '@/lib/site/navigation';
import { LinkButton } from '@/components/ui/LinkButton';

const PROOF = [
  'Built for 6 industries, from clinics to restaurants',
  '48 SaaS and AI-native products on one platform',
  'Sold and supported in the US, UK, Australia and India',
] as const;

/**
 * Closing call to action shown above the footer on every page.
 * Copy is written for search and for people: one H2 that names who it is for and what they get,
 * one sentence of proof, one primary action. The picture is pure CSS and decorative, so it adds
 * no image download, no layout shift and nothing for a screen reader to announce.
 */
export function CtaBand({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);

  return (
    <section
      aria-labelledby="closing-cta-title"
      className="relative isolate overflow-hidden bg-ink-950 text-white"
    >
      {/* Soft brand glow, bottom right */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_95%_100%,rgb(17_85_217/0.55),transparent_70%),radial-gradient(40%_50%_at_0%_0%,rgb(31_158_143/0.14),transparent_70%)]"
      />

      <div className="mx-auto grid w-full max-w-site grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:px-8 lg:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#8fb4ff]">
            Software for service businesses
          </p>
          <h2
            id="closing-cta-title"
            className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight !text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Run your clinic, studio or hotel on one platform.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Appointments, orders and bookings in one place, with AI assistants built for your
            industry. Book a demo and see the products for your business, set up around how you
            already work.
          </p>

          <ul className="mt-6 space-y-2.5">
            {PROOF.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[0.95rem] text-white/85">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-saas" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <LinkButton href={L(CTA.demo.href)} variant="light" size="lg" arrow>
              {CTA.demo.label}
            </LinkButton>
            <LinkButton href={L(CTA.trial.href)} variant="outline-light" size="lg">
              {CTA.trial.label}
            </LinkButton>
          </div>
          <p className="mt-5 text-sm text-white/65">
            Prefer to talk first?{' '}
            <Link
              href={L(CTA.expert.href)}
              className="font-semibold text-white underline underline-offset-2 hover:text-[#8fb4ff]"
            >
              Talk to an expert
            </Link>
          </p>
        </div>

        {/* Decorative product preview (illustrative, not real customer data) */}
        <div
          aria-hidden
          className="relative mx-auto hidden w-full max-w-xl pb-20 pt-10 md:block lg:max-w-none"
        >
          <div className="relative rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#1b3a78] via-[#16316a] to-[#0f2250] p-5 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] sm:p-7">
            <div className="flex items-center justify-between text-xs font-semibold text-white/70">
              <span className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-md bg-white/15 text-[0.65rem] font-extrabold text-white">
                  S
                </span>
                Today
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1">8 appointments</span>
            </div>

            <div className="mt-5 space-y-2.5">
              {[
                ['09:00', 'New patient consultation', 'Confirmed', 'bg-saas'],
                ['09:45', 'Follow-up review', 'Checked in', 'bg-[#8fb4ff]'],
                ['10:30', 'Treatment session', 'Reminder sent', 'bg-ai'],
              ].map(([time, title, status, dot]) => (
                <div
                  key={time}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-3.5 py-3 ring-1 ring-inset ring-white/10"
                >
                  <span className="w-11 text-xs font-bold tabular-nums text-white/60">{time}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">
                    {title}
                  </span>
                  <span className="flex items-center gap-1.5 text-[0.7rem] font-medium text-white/70">
                    <span className={`size-1.5 rounded-full ${dot}`} />
                    {status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-white p-4 text-ink-900">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-600">
                <Sparkles className="size-3.5" /> AI Scribe draft
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-11/12 rounded-full bg-ink-900/15" />
                <div className="h-2 w-full rounded-full bg-ink-900/10" />
                <div className="h-2 w-7/12 rounded-full bg-ink-900/10" />
              </div>
            </div>
          </div>

          {/* Floating chips */}
          <div className="absolute left-0 top-0 flex items-center gap-2.5 rounded-2xl bg-white/90 px-3.5 py-2.5 text-ink-950 shadow-xl backdrop-blur sm:-left-4">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-600/10 text-brand-600">
              <Mic className="size-4" />
            </span>
            <span className="text-sm font-bold">Note ready in seconds</span>
          </div>
          <div className="absolute bottom-4 left-6 hidden items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2.5 text-ink-950 shadow-xl backdrop-blur sm:flex">
            <CalendarCheck className="size-4 text-saas" />
            <span className="text-sm font-bold">Reminders sent for you</span>
          </div>
        </div>
      </div>

      {/* Industry finder: the one action beside the main buttons */}
      <div className="mx-auto w-full max-w-site px-4 pb-14 sm:px-6 lg:-mt-24 lg:px-8 lg:pb-20">
        <Link
          href={L('/industries/')}
          className="group ml-auto flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border-2 border-brand-600/70 bg-white py-3 pl-5 pr-3 text-ink-950 shadow-[0_20px_60px_-20px_rgb(17_85_217/0.7)] transition-transform hover:-translate-y-0.5"
        >
          <span className="text-base font-bold sm:text-lg">Find products for my business</span>
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white transition-colors group-hover:bg-brand-700">
            <ArrowRight aria-hidden className="size-5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
