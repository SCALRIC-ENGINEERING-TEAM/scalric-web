import Image from 'next/image';
import { Check, FileText, LayoutTemplate, Mic, PenLine } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { FLAGSHIP } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const ICONS = [FileText, LayoutTemplate, PenLine];
const BARS = [0.5, 0.9, 0.6, 1, 0.7, 0.95, 0.55, 0.8, 0.45];

/**
 * Block 5. Flagship: AI Scribe.
 * TODO(content): add the 10 module names from the product team. They are not in any
 * source document, so none are invented here.
 *
 * Right side: a real clinician photo with two product cards laid over it. The note card sits where
 * the tablet is, so it reads as "what she is looking at". Her face stays clear. Text on the cards is
 * illustrative (labelled), never a clinical claim.
 */
export function Flagship({ country }: { country: CountryCode }) {
  return (
    <section
      aria-labelledby="scribe-h2"
      className="relative isolate overflow-hidden bg-ink-950 py-20 text-white lg:py-28"
    >
      {/* Atmosphere: soft brand glows and a fine grid, no hard shapes. */}
      <div
        aria-hidden
        className="absolute -left-40 top-0 -z-10 size-[34rem] rounded-full bg-brand-600/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-saas/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-100">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-saas shadow-[0_0_0_4px_rgb(31_158_143/0.25)]"
            />
            {FLAGSHIP.eyebrow}
          </p>
          <h2
            id="scribe-h2"
            className="mt-6 text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl"
          >
            AI Scribe: finish your charting <span className="text-brand-100">in the room</span>, not
            after hours
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{FLAGSHIP.sub}</p>

          <ul className="mt-9 divide-y divide-white/10 border-y border-white/10">
            {FLAGSHIP.benefits.map((b, i) => {
              const Icon = ICONS[i % ICONS.length]!;
              return (
                <li key={b.title} className="flex items-start gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600/25 text-brand-100 ring-1 ring-brand-100/20">
                    <Icon aria-hidden className="size-[1.1rem]" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold !text-white">{b.title}</h3>
                    <p className="mt-0.5 text-[0.95rem] text-white/70">{b.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <LinkButton
              href={localHref(country, FLAGSHIP.cta.href)}
              variant="light"
              size="lg"
              arrow
              className="sm:h-14 sm:px-7"
            >
              {FLAGSHIP.cta.label}
            </LinkButton>
            <LinkButton
              href={localHref(country, FLAGSHIP.secondary.href)}
              variant="text"
              arrow
              className="!text-white hover:!text-brand-100"
            >
              {FLAGSHIP.secondary.label}
            </LinkButton>
          </div>
        </div>

        <figure
          role="img"
          aria-label="A clinician smiling at a tablet. Overlaid product cards show AI Scribe listening to a consultation and a draft visit note ready for the clinician to edit and sign. Illustrative example."
          className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15 shadow-[0_40px_90px_-30px_rgb(17_85_217/0.6)] sm:aspect-square">
            <Image
              src="/images/ai-scribe-clinician.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[70%_40%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-ink-950/20"
            />

            {/* Listening pill: over the blurred background, top-left */}
            <div
              aria-hidden
              className="absolute left-4 top-4 flex items-center gap-3 rounded-full border border-white/40 bg-white/85 py-2 pl-2.5 pr-4 text-ink-950 shadow-lg backdrop-blur sm:left-6 sm:top-6"
            >
              <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-white">
                <Mic className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-bold">AI Scribe is listening</span>
                <span className="block text-[0.7rem] font-medium tabular-nums text-ink-500">
                  04:12
                </span>
              </span>
              <span className="flex h-6 items-center gap-[3px]">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className="scribe-bar block w-[3px] rounded-full bg-brand-600"
                    style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
                  />
                ))}
              </span>
            </div>

            {/* Draft note: sits over the tablet, bottom-left */}
            <div
              aria-hidden
              className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/95 p-4 text-ink-900 shadow-[0_24px_60px_-20px_rgb(10_19_38/0.7)] backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:w-[19rem]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold">
                  <FileText className="size-4 text-brand-600" /> Visit note
                </span>
                <span className="rounded-full bg-saas/12 px-2.5 py-0.5 text-[0.65rem] font-bold text-[#116b60]">
                  Draft ready
                </span>
              </div>
              <dl className="space-y-2 text-[0.78rem] leading-snug">
                {[
                  ['Subjective', 'Sore throat for three days, no fever.'],
                  ['Assessment', 'Likely viral. No red flags noted.'],
                  ['Plan', 'Rest and fluids. Review in five days.'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[5.2rem_1fr] gap-2">
                    <dt className="font-bold text-ink-500">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3.5 flex items-center gap-2">
                <span className="grid h-8 flex-1 place-items-center rounded-lg border border-line text-xs font-bold">
                  Edit
                </span>
                <span className="flex h-8 flex-[1.4] items-center justify-center gap-1.5 rounded-lg bg-brand-600 text-xs font-bold text-white">
                  <Check className="size-3.5" /> Sign and save
                </span>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-white/50">
            Illustrative example. You review and sign every note.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
