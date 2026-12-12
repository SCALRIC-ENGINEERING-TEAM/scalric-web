import Link from 'next/link';
import { Sora } from 'next/font/google';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { INDUSTRIES, PRODUCT_COUNT } from '@/lib/site/catalog';
import { HERO, HERO_OUTCOME, HERO_SUB, HERO_TAGLINE } from '@/lib/site/home-content';
import { CTA } from '@/lib/site/navigation';
import { localHref } from '@/lib/countries/href';
import { COUNTRY_CODES, type CountryCode } from '@/lib/countries';
import { HeroVideo } from './HeroVideo';

/** Headline face for the hero only. Self-hosted by next/font, so no extra request to Google. */
const display = Sora({ subsets: ['latin'], display: 'swap', weight: ['300', '600'] });

/**
 * Blocks 1 and 2: hero + stats row.
 * - The page's only <h1>, one weight and one colour, three lines at most.
 * - 12-column grid, 24px gutters, same container as the nav and footer.
 * - Spacing in steps of 8: eyebrow 16, headline 24, subhead 32, buttons.
 * - Stats are true catalogue counts. Replace "Countries" with real customer numbers once they exist.
 */
export function Hero({ country }: { country: CountryCode }) {
  const stats = [
    { value: INDUSTRIES.length, label: 'Industries', href: '/industries/' },
    { value: PRODUCT_COUNT, label: 'Products', href: '/products/' },
    { value: COUNTRY_CODES.length, label: 'Countries', href: '#country-switcher' },
  ];

  return (
    <section
      aria-labelledby="home-h1"
      className="relative isolate overflow-hidden bg-ink-950 text-white"
    >
      <HeroVideo />
      {/* Strong navy wash keeps the subhead above 4.5:1 contrast over the video. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_19_38/0.94)_0%,rgb(10_19_38/0.82)_45%,rgb(10_19_38/0.3)_100%)] max-md:bg-ink-950/85"
      />

      <Container className="relative pb-8 pt-12 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">
              <Link
                href={localHref(country, HERO.eyebrow.href)}
                className="inline-flex items-center gap-1.5 text-brand-100 underline-offset-4 hover:text-white hover:underline"
              >
                {HERO.eyebrow.label}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </p>
            <h1 id="home-h1" className={`!text-white ${display.className}`}>
              <span className="block max-w-[14ch] text-[2.4rem] font-semibold leading-[1.1] tracking-tight sm:text-[3.5rem] lg:max-w-none lg:text-[4.25rem]">
                {HERO_TAGLINE}
              </span>
              <span className="mt-5 block max-w-2xl text-balance text-lg font-light leading-snug tracking-normal text-white/95 sm:text-2xl lg:max-w-none lg:whitespace-nowrap">
                {HERO_OUTCOME}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg lg:max-w-[48rem]">
              {HERO_SUB}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <LinkButton
                href={localHref(country, CTA.contact.href)}
                size="lg"
                arrow
                className="sm:h-14 sm:px-7"
              >
                {CTA.contact.label}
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
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-3 border-t border-white/25 pt-6 lg:mt-12 lg:pt-8">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`${i > 0 ? 'border-l border-white/25 pl-4 sm:pl-8' : ''} ${i < 2 ? 'pr-2' : ''}`}
            >
              <dd className="text-3xl font-semibold leading-none tabular-nums text-white sm:text-5xl">
                <Link
                  href={s.href.startsWith('#') ? s.href : localHref(country, s.href)}
                  className="hover:text-brand-100"
                >
                  {s.value}
                </Link>
              </dd>
              <dt className="mt-2 text-sm font-normal text-white/80 sm:text-base">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
