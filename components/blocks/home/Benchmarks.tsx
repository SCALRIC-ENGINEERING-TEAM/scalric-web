import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { StatFigure } from '@/components/ui/StatFigure';
import { ProblemTrail } from './ProblemTrail';
import { BENCHMARKS } from '@/lib/site/home-content';
import { getIndustry, productPath } from '@/lib/site/catalog';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const TONES = [
  { gradient: 'from-[#0b3fb8] to-[#5b97ff]', fill: 'bg-brand-600' },
  { gradient: 'from-[#1d6ae5] to-[#7ab3ff]', fill: 'bg-[#3f8cff]' },
  { gradient: 'from-[#082c85] to-[#2f6fe8]', fill: 'bg-brand-700' },
] as const;

/**
 * Block 9. Sourced industry benchmarks shown in place of customer results until we have
 * real, named case studies. Every number carries its source (Segment 4, rule 9).
 */
export function Benchmarks({ country }: { country: CountryCode }) {
  return (
    <section
      aria-labelledby="bench-h2"
      className="relative isolate bg-white pb-8 pt-12 lg:pb-10 lg:pt-16"
    >
      <SectionWash />
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="order-2 lg:sticky lg:top-24 lg:order-none lg:self-start">
          <ProblemTrail />
        </div>

        <div>
          <SectionHeading
            id="bench-h2"
            align="stack"
            eyebrow="Why it matters"
            title="The problems"
            highlight="we build against"
            intro={BENCHMARKS.note}
          />

          <ul className="mt-10 border-b-2 border-ink-950">
            {BENCHMARKS.items.map((b, i) => {
              const tone = TONES[i % TONES.length] ?? TONES[0];
              const industry = getIndustry(b.helps.industry);
              const product = industry?.products.find((p) => p.slug === b.helps.product);
              return (
                <li
                  key={b.label}
                  className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 border-t-2 border-ink-950 py-7 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8"
                >
                  <StatFigure percent={b.percent} gradient={tone.gradient} fill={tone.fill} />
                  <div>
                    <p className="text-xl font-extrabold leading-snug text-ink-950 sm:text-2xl">
                      {b.label}
                    </p>
                    <p className="mt-2 text-sm font-medium text-ink-500">
                      {b.industry} · Source: {b.source}
                    </p>
                    {industry && product && (
                      <Link
                        href={localHref(country, productPath(industry, product))}
                        className="group mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-ink-950 py-2.5 pl-5 pr-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                      >
                        {b.helps.label}
                        <span className="grid size-7 place-items-center rounded-full bg-white text-ink-950">
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
