import Link from 'next/link';
import { Brain, Code, Plug } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICES_STRIP } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const ICONS = { code: Code, plug: Plug, brain: Brain } as const;

/** Block 10. The second door: custom work for buyers who want a build, an integration or advice. */
export function ServicesStrip({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="services-h2" className="bg-surface py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-h2"
            eyebrow={SERVICES_STRIP.eyebrow}
            title={SERVICES_STRIP.heading}
            intro={SERVICES_STRIP.intro}
          />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 self-start lg:self-auto">
            <LinkButton href={localHref(country, SERVICES_STRIP.cta.href)} variant="outline" arrow>
              {SERVICES_STRIP.cta.label}
            </LinkButton>
            <LinkButton
              href={localHref(country, SERVICES_STRIP.secondary.href)}
              variant="text"
              arrow
            >
              {SERVICES_STRIP.secondary.label}
            </LinkButton>
          </div>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {SERVICES_STRIP.cards.map((c) => {
            const Icon = ICONS[c.icon];
            return (
              <li
                key={c.title}
                className="group relative rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-4 text-xl">
                  <Link
                    href={localHref(country, c.href)}
                    className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700"
                  >
                    {c.title}
                  </Link>
                </h3>
                <p className="mt-2 text-ink-500">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
