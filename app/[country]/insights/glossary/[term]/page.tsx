import type { Metadata } from 'next';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lightbulb, MessageSquareQuote, TriangleAlert } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { notFound } from 'next/navigation';
import { CatalogCta, CatalogHero } from '@/components/blocks/catalog/Catalog';
import { JsonLd } from '@/components/seo/JsonLd';
import { countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { SITE } from '@/lib/site/config';
import { GLOSSARY, getTerm, termPath } from '@/lib/site/insights-facts';

const ROWS = [
  { key: 'why', label: 'Why it matters', Icon: Lightbulb },
  { key: 'example', label: 'An example', Icon: MessageSquareQuote },
  { key: 'misconception', label: 'A common misconception', Icon: TriangleAlert },
] as const;

type Props = { params: Promise<{ country: string; term: string }> };

export const generateStaticParams = () => GLOSSARY.map((g) => ({ term: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, term: slug } = await params;
  const entry = getTerm(slug);
  if (!isCountryCode(country) || !entry) return {};
  return buildMetadata({
    country,
    path: termPath(entry),
    title: `What is ${entry.term}? Plain-English Definition | Scalric`,
    description: entry.definition.slice(0, 155).replace(/\s+\S*$/, '…'),
  });
}

export default async function TermPage({ params }: Props) {
  const { country, term: slug } = await params;
  const entry = getTerm(slug);
  if (!isCountryCode(country) || !entry) notFound();
  const L = (href: string) => localHref(country, href);
  const related = entry.related.map((r) => getTerm(r)).filter((r) => r !== undefined);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTerm',
          name: entry.term,
          description: entry.definition,
          url: `${SITE.url}${countryPath(country, termPath(entry))}`,
          inDefinedTermSet: `${SITE.url}${countryPath(country, '/insights/glossary/')}`,
        }}
      />
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: 'Glossary', path: '/insights/glossary/' },
          { name: entry.term, path: termPath(entry) },
        ]}
        eyebrow="Glossary"
        title={`What is ${entry.term}?`}
        highlight=""
        intro={entry.definition}
        description={entry.definition}
      />
      <section aria-label={`About ${entry.term}`} className="bg-white py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-14">
            <dl className="border-t border-line">
              {ROWS.map(({ key, label, Icon }) => (
                <div
                  key={key}
                  className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8"
                >
                  <dt className="flex items-center gap-3 font-extrabold text-ink-950">
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"
                    >
                      <Icon className="size-[1.125rem]" strokeWidth={1.75} />
                    </span>
                    {label}
                  </dt>
                  <dd className="text-lg leading-relaxed text-ink-900">{entry[key]}</dd>
                </div>
              ))}
            </dl>

            <aside className="space-y-8 lg:pt-1">
              {related.length > 0 && (
                <div>
                  <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                    Related terms
                  </h2>
                  <ul className="mt-3 border-t border-line">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-line">
                        <Link
                          href={L(termPath(r))}
                          className="group flex min-h-12 items-center justify-between gap-3 py-2.5 font-bold text-ink-950 hover:text-brand-700"
                        >
                          {r.term}
                          <ArrowRight
                            aria-hidden
                            className="size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {entry.link && (
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                    See it in practice
                  </p>
                  <Link
                    href={L(entry.link.href)}
                    className="mt-2 inline-flex items-center gap-1.5 font-bold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8 hover:text-brand-700"
                  >
                    {entry.link.label}
                    <ArrowRight aria-hidden className="size-4 text-brand-600" />
                  </Link>
                </div>
              )}
              <Link
                href={L('/insights/glossary/')}
                className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:underline"
              >
                <ArrowLeft aria-hidden className="size-4" /> All terms
              </Link>
            </aside>
          </div>
        </Container>
      </section>
      <CatalogCta country={country} source={`glossary-${entry.slug}`} />
    </>
  );
}
