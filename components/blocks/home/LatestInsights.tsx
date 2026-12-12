import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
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
 * Block 11. Three equal article cards with cover art, tags, an excerpt and a ruled link, matching the feature rows above.
 * Each card is one link, so the whole card is clickable and crawlers see a real <a href> with the title.
 * Hides itself when there is nothing to show.
 */
export function LatestInsights({ country }: { country: CountryCode }) {
  if (LATEST_INSIGHTS.length === 0) return null;

  return (
    <section
      aria-labelledby="insights-h2"
      className="relative isolate bg-white pb-12 pt-8 lg:pb-16 lg:pt-10"
    >
      <SectionWash />
      <Container>
        <SectionHeading
          id="insights-h2"
          eyebrow="Insights"
          title="Practical guides"
          highlight="for busy owners"
          intro="Plain-language advice on bookings, no-shows, orders and retention, written for people who run a business, not a software team."
        >
          <LinkButton href={localHref(country, '/insights/')} variant="text" arrow>
            View all insights
          </LinkButton>
        </SectionHeading>

        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {LATEST_INSIGHTS.map((a) => (
            <li key={a.href}>
              <article className="group relative flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-surface ring-1 ring-line/60">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex flex-1 flex-col">
                  <Meta a={a} />
                  <h3 className="mt-3 text-xl leading-snug sm:text-[1.375rem]">
                    <Link
                      href={localHref(country, a.href)}
                      className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                    >
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-700">{a.excerpt}</p>
                  <span className="mt-6 flex items-center justify-between border-b border-ink-950/25 pb-4 text-base font-semibold text-ink-950 transition-colors group-hover:border-brand-600 group-hover:text-brand-700">
                    {a.type === 'Guide' ? 'Read the guide' : 'Read the article'}
                    <ArrowRight
                      aria-hidden
                      className="size-5 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
