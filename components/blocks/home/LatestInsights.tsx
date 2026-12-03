import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { LATEST_INSIGHTS, type InsightCard } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

function Meta({ a }: { a: InsightCard }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
      <span className="rounded-full bg-brand-50 px-2.5 py-1 uppercase tracking-wider text-brand-700">
        {a.type}
      </span>
      <span className="uppercase tracking-wider text-ink-500">{a.industry}</span>
      <span className="flex items-center gap-1 text-ink-500">
        <Clock aria-hidden className="size-3.5" />
        {a.readTime}
      </span>
    </p>
  );
}

/**
 * Block 11. One featured article and two smaller ones (the pattern CNCF and GitHub use for their blogs).
 * Each card is one link, so the whole card is clickable and crawlers see a real <a href> with the title.
 * Hides itself when there is nothing to show.
 */
export function LatestInsights({ country }: { country: CountryCode }) {
  if (LATEST_INSIGHTS.length === 0) return null;
  const [featured, ...rest] = LATEST_INSIGHTS;
  const href = (a: InsightCard) => localHref(country, a.href);

  return (
    <section aria-labelledby="insights-h2" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Insights</p>
            <h2 id="insights-h2" className="mt-3 text-3xl sm:text-4xl">
              Practical guides for busy owners
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-700">
              Plain-language advice on bookings, no-shows, orders and retention, written for people
              who run a business, not a software team.
            </p>
          </div>
          <LinkButton href={localHref(country, '/insights/')} variant="text" arrow>
            View all insights
          </LinkButton>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
          {featured && (
            <article className="group relative flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-surface ring-1 ring-line/60">
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6">
                <Meta a={featured} />
                <h3 className="mt-3 text-2xl leading-snug sm:text-[1.75rem]">
                  <Link
                    href={href(featured)}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-700">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600">
                  Read the guide
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </article>
          )}

          <ul className="flex flex-col gap-8 lg:divide-y lg:divide-line lg:gap-0">
            {rest.map((a) => (
              <li key={a.href} className="lg:py-0 lg:first:pb-8 lg:last:pt-8">
                <article className="group relative grid gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface ring-1 ring-line/60">
                    <Image
                      src={a.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 208px, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div>
                    <Meta a={a} />
                    <h3 className="mt-2.5 text-lg leading-snug">
                      <Link
                        href={href(a)}
                        className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                      >
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-700">
                      {a.excerpt}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
