import { CalendarCheck, Check, Mic } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { HERO } from '@/lib/site/home-content';
import { CTA } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 1. The page's only <h1>. One primary CTA above the fold, one quiet text link. */
export function Hero({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="home-h1" className="relative overflow-hidden bg-ink-900 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_0%,rgb(17_85_217/0.45),transparent_60%)]"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-brand-100">{HERO.eyebrow}</p>
          <h1 id="home-h1" className="!text-white text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
            {HERO.h1}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{HERO.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <LinkButton href={localHref(country, CTA.demo.href)} size="lg" arrow>
              {CTA.demo.label}
            </LinkButton>
            <LinkButton
              href={localHref(country, CTA.pricing.href)}
              variant="text"
              arrow
              className="!text-white hover:!text-brand-100"
            >
              {CTA.pricing.label}
            </LinkButton>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            {HERO.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-brand-100" /> {b}
              </li>
            ))}
          </ul>
        </div>

        <ProductPreview />
      </Container>
    </section>
  );
}

/** Coded product UI (no stock photos): a Voice Receptionist call beside the booked calendar slot. */
function ProductPreview() {
  const slots = [
    { time: '9:00', label: 'Check-up', taken: true },
    { time: '9:30', label: 'New patient, toothache', booked: true },
    { time: '10:15', label: 'Hygiene visit', taken: true },
    { time: '11:00', label: 'Open', taken: false },
  ];
  return (
    <figure className="relative mx-auto w-full max-w-xl" aria-label="Example: Scalric Voice Receptionist answers a call and books the slot">
      <div aria-hidden className="grid gap-4 rounded-2xl bg-white p-4 text-ink-900 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] sm:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-xl bg-surface p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-ink-500">
            <span className="grid size-6 place-items-center rounded-full bg-brand-600 text-white">
              <Mic className="size-3.5" />
            </span>
            Voice Receptionist · 9:12 pm
          </div>
          <div className="space-y-2.5 text-[0.82rem] leading-snug">
            <p className="max-w-[92%] rounded-xl rounded-tl-sm bg-white p-2.5 shadow-sm">
              <b className="text-ink-500">Caller</b>
              <br />I have a toothache. Can I come in tomorrow?
            </p>
            <p className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-brand-600 p-2.5 text-white">
              <b className="text-brand-100">Scalric</b>
              <br />I have 9:30 am with Dr. Patel. Shall I book it?
            </p>
            <p className="max-w-[92%] rounded-xl rounded-tl-sm bg-white p-2.5 shadow-sm">
              <b className="text-ink-500">Caller</b>
              <br />Yes please.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-line p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-ink-500">
            <CalendarCheck className="size-4 text-brand-600" /> Tomorrow
          </div>
          <ul className="space-y-2 text-[0.8rem]">
            {slots.map((s) => (
              <li
                key={s.time}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 ${
                  s.booked ? 'bg-brand-600 font-bold text-white' : s.taken ? 'bg-surface text-ink-500' : 'border border-dashed border-line text-ink-500'
                }`}
              >
                <span className="w-9 font-bold">{s.time}</span>
                <span className="truncate">{s.label}</span>
                {s.booked && <Check className="ml-auto size-4 shrink-0" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/60">Illustrative example</figcaption>
    </figure>
  );
}
