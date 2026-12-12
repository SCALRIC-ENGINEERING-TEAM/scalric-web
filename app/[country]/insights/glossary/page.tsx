import type { Metadata } from 'next';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { GLOSSARY, termPath } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string }> };

const DESCRIPTION =
  'A plain-English glossary of software, AI and data terms for owners of service businesses, with an example and a common misconception for each.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/insights/glossary/',
    title: 'Software and AI Glossary in Plain English | Scalric',
    description: DESCRIPTION,
  });
}

export default async function GlossaryPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));

  const groups = Object.entries(Object.groupBy(sorted, (g) => g.term[0]!.toUpperCase())) as [
    string,
    typeof sorted,
  ][];

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: 'Glossary', path: '/insights/glossary/' },
        ]}
        eyebrow="Glossary"
        title="Software and AI terms"
        highlight="in plain English"
        intro="The words you meet when you choose software, explained without jargon."
        description={DESCRIPTION}
      />
      <section
        id="terms"
        aria-labelledby="terms-h2"
        className="relative isolate scroll-mt-32 bg-white py-12 lg:py-16"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="terms-h2" className="text-2xl font-extrabold text-ink-950">
              {sorted.length} terms, A to Z
            </h2>
            <nav aria-label="Jump to a letter">
              <ul className="flex flex-wrap gap-1.5">
                {groups.map(([letter]) => (
                  <li key={letter}>
                    <a
                      href={`#letter-${letter}`}
                      className="grid size-10 place-items-center rounded-lg border border-line bg-white font-extrabold text-brand-700 transition-colors hover:border-brand-600 hover:bg-brand-50"
                    >
                      {letter}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 border-t border-line">
            {groups.map(([letter, terms]) => (
              <section
                key={letter}
                id={`letter-${letter}`}
                aria-label={`Terms starting with ${letter}`}
                className="grid scroll-mt-32 gap-2 border-b border-line py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6"
              >
                <p aria-hidden className="text-4xl font-extrabold leading-none text-brand-600">
                  {letter}
                </p>
                <ul className="-my-4 divide-y divide-line">
                  {terms.map((g) => (
                    <li key={g.slug}>
                      <Link
                        href={localHref(country, termPath(g))}
                        className="group grid items-start gap-1 py-4 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_1.25rem] md:gap-8"
                      >
                        <span className="text-lg font-extrabold text-ink-950 group-hover:text-brand-700">
                          {g.term}
                        </span>
                        <span className="leading-relaxed text-ink-700">
                          {g.definition.split('. ')[0]}.
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="hidden size-5 text-brand-600 transition-transform group-hover:translate-x-1 md:block motion-reduce:transition-none"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
