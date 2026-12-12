import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Image from 'next/image';
import { Check, Mic, PenLine } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { PlayOnView } from '@/components/ui/PlayOnView';
import { FLAGSHIP } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const BARS = [0.4, 0.8, 0.55, 1, 0.65, 0.9, 0.5, 0.75, 0.4, 0.85, 0.6, 0.35];
const NOTE = [
  ['Subjective', 'Sensitive tooth for three days, no swelling.'],
  ['Assessment', 'No red flags noted.'],
  ['Plan', 'Examine today. Review in two weeks.'],
] as const;

/** Entrance order of each line in the scene, used as the animation delay. */
const step = (n: number) => ({ '--s': n }) as React.CSSProperties;

function Listen() {
  return (
    <div className="space-y-3">
      <p className="w-fit rounded-full border border-line px-2.5 py-0.5 text-[0.6875rem] font-bold text-ink-700">
        Template: Dental check-up
      </p>
      <div className="flex items-center gap-3 rounded-xl bg-brand-600 px-3 py-2.5 text-white">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand-600">
          <Mic className="size-4" />
        </span>
        <span className="flex h-6 flex-1 items-center justify-between">
          {BARS.map((h, i) => (
            <span
              key={i}
              className="scribe-bar block w-[3px] rounded-full bg-white"
              style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </span>
      </div>
      <p
        style={step(0)}
        className="scene-line mr-6 rounded-2xl rounded-bl-sm bg-surface px-3 py-2 text-xs font-semibold"
      >
        My tooth has been sensitive for three days.
      </p>
      <p
        style={step(1)}
        className="scene-line ml-6 rounded-2xl rounded-br-sm bg-brand-50 px-3 py-2 text-xs font-semibold"
      >
        Any swelling? No? Let us take a look.
      </p>
    </div>
  );
}

function Draft() {
  return (
    <dl className="space-y-2">
      {NOTE.map(([k, v], i) => (
        <div key={k} style={step(i + 2)} className="scene-line rounded-xl bg-surface px-3 py-2">
          <dt className="text-[0.625rem] font-bold uppercase tracking-wider text-brand-700">{k}</dt>
          <dd className="text-xs font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Sign() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <p style={step(5)} className="scene-line flex items-center gap-2 text-xs font-bold">
        <PenLine className="size-4 text-brand-600" /> Checked and edited by you
      </p>
      <div style={step(6)} className="scene-line rounded-xl border border-dashed border-line p-3">
        <svg viewBox="0 0 160 40" className="h-10 w-full fill-none stroke-ink-950">
          <path
            className="scene-ink"
            pathLength={1}
            d="M8 28c10-18 18-22 18-12s-8 20 2 12 14-22 20-16-6 20 4 16 12-14 18-8 4 10 14 4 14-12 22-6 18 6 44-6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p
        style={step(8)}
        className="scene-line flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 text-sm font-bold text-white"
      >
        <Check className="size-4" strokeWidth={3} /> Signed and saved
      </p>
    </div>
  );
}

/** Scene order follows a visit: pick a template and talk, read the draft, sign it. */
const STAGES = [
  {
    benefit: 1,
    Scene: Listen,
    image: '/images/scribe/listen.webp',
    alt: 'A clinician treating a patient during a dental visit',
    focus: 'object-[40%_45%]',
  },
  {
    benefit: 0,
    Scene: Draft,
    image: '/images/scribe/draft.webp',
    alt: 'A clinician reading notes on a tablet in a hospital ward',
    focus: 'object-[75%_28%]',
  },
  {
    benefit: 2,
    Scene: Sign,
    image: '/images/scribe/sign.webp',
    alt: 'A doctor at a desk with a laptop',
    focus: 'object-[50%_25%]',
  },
] as const;

/**
 * Block 5. Flagship: AI Scribe, shown as one visit moving through three stages, with a benefit under
 * each. The photos and scenes are labelled illustrative; they are never a clinical claim.
 * TODO(content): add the 10 module names from the product team. They are not in any
 * source document, so none are invented here.
 */
export function Flagship({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="scribe-h2" className="relative isolate bg-surface py-12 lg:py-16">
      <SectionWash />
      <Container>
        <SectionHeading
          id="scribe-h2"
          align="center"
          eyebrow={FLAGSHIP.eyebrow}
          title={FLAGSHIP.title}
          highlight={FLAGSHIP.titleHighlight}
          intro={FLAGSHIP.sub}
        />

        <PlayOnView className="scene mt-12">
          <ol className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
            {STAGES.map(({ benefit, Scene, image, alt, focus }, i) => {
              const b = FLAGSHIP.benefits[benefit];
              return (
                <li
                  key={b.title}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-card"
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className={`object-cover ${focus}`}
                    />
                  </div>
                  <div aria-hidden className="h-52 p-5 pb-0">
                    <Scene />
                  </div>
                  <div className="mt-4 flex flex-1 gap-3 border-t border-line p-5">
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-extrabold text-brand-700"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-snug">{b.title}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-700">{b.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </PlayOnView>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <LinkButton href={localHref(country, FLAGSHIP.cta.href)} size="lg" arrow>
            {FLAGSHIP.cta.label}
          </LinkButton>
          <LinkButton href={localHref(country, FLAGSHIP.secondary.href)} variant="text" arrow>
            {FLAGSHIP.secondary.label}
          </LinkButton>
        </div>
        <p className="mt-4 text-center text-xs text-ink-500">
          Illustrative example. You review and sign every note.
        </p>
      </Container>
    </section>
  );
}
