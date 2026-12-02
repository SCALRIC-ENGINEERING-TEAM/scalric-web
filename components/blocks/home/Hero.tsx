import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { INDUSTRIES, PRODUCT_COUNT } from '@/lib/site/catalog';
import { HERO } from '@/lib/site/home-content';
import { CTA } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { HeroVideo } from './HeroVideo';

/**
 * Blocks 1 and 2: video hero + stats row (CNCF pattern).
 * The page's only <h1>. One primary CTA above the fold, one quiet text link.
 * Stats are true catalogue counts; customer numbers stay hidden until they are real.
 */
export function Hero({ country }: { country: CountryCode }) {
  const stats = [
    { value: INDUSTRIES.length, label: 'Industries' },
    { value: PRODUCT_COUNT, label: 'Products' },
    { value: 3, label: 'Countries' },
  ];

  return (
    <section aria-labelledby="home-h1" className="relative isolate overflow-hidden bg-ink-950 text-white">
      <HeroVideo />
      {/* Navy wash: strongest behind the text on the left, lighter on the right so the video still shows. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_19_38/0.92)_0%,rgb(10_19_38/0.7)_45%,rgb(10_19_38/0.25)_100%)] max-md:bg-ink-950/75"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent" />

      <Container className="relative flex min-h-[34rem] flex-col justify-end gap-7 pb-8 pt-14 sm:min-h-[40rem] sm:gap-10 sm:pb-10 sm:pt-20 lg:min-h-[44rem] lg:gap-14 lg:pb-14">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-100 sm:mb-5 sm:text-sm">{HERO.eyebrow}</p>
          <h1 id="home-h1" className="!text-white text-[2.1rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] lg:text-7xl">
            <span className="font-extrabold">Run your clinic, studio, hotel, restaurant or trade business</span>{' '}
            <span className="font-light">on one platform</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-xl">{HERO.sub}</p>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/25 pt-6 sm:gap-8 sm:pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-x-5">
            <LinkButton href={localHref(country, CTA.demo.href)} size="md" arrow className="uppercase tracking-wide sm:h-12 sm:px-6 sm:text-base">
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
          <dl className="grid grid-cols-3 gap-x-6 sm:gap-x-10">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-2xl font-extrabold leading-none text-white sm:text-4xl lg:text-5xl">{s.value}</dd>
                <dt className="mt-1.5 text-xs font-medium text-white/75 sm:text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
