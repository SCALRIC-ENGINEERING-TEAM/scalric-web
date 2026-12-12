import { SectionWash } from '@/components/ui/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LATEST_INSIGHTS, type InsightCard } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

function Meta({ a }: { a: InsightCard }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">
      {a.type} · {a.industry} · {a.readTime}
    </p>
  );
}

/**
 * Block 11. Three equal article cards with cover art, one quiet line of detail, the title and two lines of excerpt.
 * Each card is one link, so the whole card is clickable and crawlers see a real <a href> with the title.
 * Hides itself when there is nothing to show.
 */
export function LatestInsights({ country }: { country: CountryCode }) {
  if (LATEST_INSIGHTS.length === 0) return null;

  return (
    <section aria-labelledby="insights-h2" className="relative isolate bg-white py-14 lg:py-20">
      <SectionWash />
      <Container>
        <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-block border-b-2 border-brand-600 pb-1.5 text-sm font-bold uppercase tracking-[0.14em] text-ink-950">
              Insights
            </p>
            <h2
              id="insights-h2"
              className="mt-3 text-3xl font-bold leading-tight text-ink-950 sm:text-4xl"
            >
              Practical guides <span className="text-brand-700">for busy owners</span>
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-700">
              Plain advice on bookings, no-shows, orders and keeping customers.
            </p>
          </div>
          <Link
            href={localHref(country, '/insights/')}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg border border-brand-600 bg-white px-5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white md:self-auto motion-reduce:transition-none"
          >
            View all insights
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {LATEST_INSIGHTS.map((a) => (
            <li key={a.href}>
              <article className="group relative flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-6 flex flex-1 flex-col">
                  <Meta a={a} />
                  <h3 className="mt-3 text-lg font-bold leading-snug">
                    <Link
                      href={localHref(country, a.href)}
                      className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                    >
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-700">
                    {a.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-700">
                    {a.type === 'Guide' ? 'Read the guide' : 'Read the article'}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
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
