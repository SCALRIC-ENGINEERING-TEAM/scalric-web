import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { INDUSTRIES, PRODUCT_COUNT, VERTICAL_COUNT } from '@/lib/site/catalog';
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
    { value: VERTICAL_COUNT, label: 'Business types' },
    { value: 3, label: 'Countries: US, UK, AU' },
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

      <Container className="relative flex min-h-[40rem] flex-col justify-end gap-10 pb-10 pt-20 lg:min-h-[44rem] lg:gap-14 lg:pb-14">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-100">{HERO.eyebrow}</p>
          <h1 id="home-h1" className="!text-white text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="font-extrabold">Run your clinic, studio, hotel, restaurant or trade business</span>{' '}
            <span className="font-light">on one platform</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{HERO.sub}</p>
        </div>

        <div className="flex flex-col gap-8 border-t border-white/25 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <LinkButton href={localHref(country, CTA.demo.href)} size="lg" arrow className="uppercase tracking-wide">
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
          <dl className="grid grid-cols-2 gap-x-10 gap-y-5 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-4xl font-extrabold leading-none text-white lg:text-5xl">{s.value}</dd>
                <dt className="mt-1.5 text-sm font-medium text-white/75">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
