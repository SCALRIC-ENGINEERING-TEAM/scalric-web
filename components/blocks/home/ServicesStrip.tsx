import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Brain, Check, Code, Plug } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SERVICES_STRIP } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const ICONS = { code: Code, plug: Plug, brain: Brain } as const;

/** Decorative photo per service. */
const PHOTOS = {
  code: '/images/services-team.webp',
  plug: '/images/services/integration.webp',
  brain: '/images/services/consultancy.webp',
} as const;

type Card = (typeof SERVICES_STRIP.cards)[number];

function Points({ card, country }: { card: Card; country: CountryCode }) {
  return (
    <ul className="mt-5 border-t border-line">
      {card.points.map((pt) => (
        <li key={pt.label} className="border-b border-line">
          {'href' in pt ? (
            <Link
              href={localHref(country, pt.href)}
              className="relative z-10 flex min-h-11 items-center justify-between gap-3 py-2 text-[0.9375rem] font-semibold text-ink-950 transition-colors hover:text-brand-700"
            >
              {pt.label}
              <ArrowRight aria-hidden className="size-4 shrink-0 text-brand-600" />
            </Link>
          ) : (
            <span className="flex min-h-11 items-center gap-2.5 py-2 text-[0.9375rem] text-ink-700">
              <Check aria-hidden className="size-4 shrink-0 text-brand-600" strokeWidth={2.5} />
              {pt.label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Block 10. The second door: custom work for buyers who want a build, an integration or advice.
 * Three equal cards, each with a whole photograph, a short description and a ruled list of what it covers.
 */
export function ServicesStrip({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  return (
    <section
      aria-labelledby="services-h2"
      className="relative isolate bg-white pb-10 pt-12 lg:pb-14 lg:pt-16"
    >
      <SectionWash />
      <Container>
        <SectionHeading
          id="services-h2"
          size="md"
          eyebrow={SERVICES_STRIP.eyebrow}
          title="Custom software, integrations"
          highlight="and AI consultancy"
          intro={
            <>
              <Link
                href={L(SERVICES_STRIP.introLink.href)}
                className="font-semibold text-brand-700 underline decoration-brand-600/40 underline-offset-4 hover:decoration-brand-600"
              >
                {SERVICES_STRIP.introLink.label}
              </Link>
              {SERVICES_STRIP.intro}
            </>
          }
        >
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <LinkButton href={L(SERVICES_STRIP.cta.href)} size="lg" arrow>
              {SERVICES_STRIP.cta.label}
            </LinkButton>
            <LinkButton href={L(SERVICES_STRIP.secondary.href)} variant="text" arrow>
              {SERVICES_STRIP.secondary.label}
            </LinkButton>
          </div>
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-14 lg:grid-cols-3">
          {SERVICES_STRIP.cards.map((c) => {
            const Icon = ICONS[c.icon];
            return (
              <li
                key={c.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors focus-within:border-brand-600 hover:border-brand-600 motion-reduce:transition-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image
                    src={PHOTOS[c.icon]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span
                    aria-hidden
                    className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-xl font-bold">
                    <Link
                      href={L(c.href)}
                      className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                    >
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{c.text}</p>
                  <div className="mt-auto pt-1">
                    <Points card={c} country={country} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6">
          <LinkButton href={L(SERVICES_STRIP.proof.href)} variant="text" arrow>
            {SERVICES_STRIP.proof.label}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
