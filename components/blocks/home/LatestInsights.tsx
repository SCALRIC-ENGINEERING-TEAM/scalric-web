import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LATEST_INSIGHTS } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 11. Latest guides and posts: fresh-content signal plus internal links. Hides when empty. */
export function LatestInsights({ country }: { country: CountryCode }) {
  if (LATEST_INSIGHTS.length === 0) return null;
  return (
    <section aria-labelledby="insights-h2" className="bg-white py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="insights-h2"
            eyebrow="Insights"
            title="Practical guides for busy owners"
          />
          <LinkButton href={localHref(country, '/insights/')} variant="text" arrow>
            View all insights
          </LinkButton>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {LATEST_INSIGHTS.map((a) => (
            <li
              key={a.href}
              className="group relative flex flex-col rounded-2xl border border-line p-6 transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-500">
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-brand-700">
                  {a.type}
                </span>
                {a.industry}
              </p>
              <h3 className="mt-4 flex-1 text-xl leading-snug">
                <Link
                  href={localHref(country, a.href)}
                  className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700"
                >
                  {a.title}
                </Link>
              </h3>
              <p className="mt-5 flex items-center justify-between text-sm text-ink-500">
                {a.readTime}
                <ArrowRight
                  aria-hidden
                  className="size-4 text-brand-600 transition-transform group-hover:translate-x-1"
                />
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
