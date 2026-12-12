import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import { InsightsSearch } from '@/components/blocks/insights/InsightsSearch';
import { Section } from '@/components/blocks/company/Blocks';
import { COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/insights/search/',
    title: 'Search Insights | Scalric',
    description: 'Search Scalric guides, articles and glossary terms.',
    noindex: true,
  });
}

/** Static page: the search runs in the browser against a cached index, so no request ever reaches a server search. */
export default async function InsightsSearchPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: 'Search', path: '/insights/search/' },
        ]}
        eyebrow="Search"
        title="Search"
        highlight="insights"
        intro="Find guides, articles and glossary terms. Results appear as you type."
      />
      <Section id="results" surface eyebrow="Results" title="Type to" highlight="find">
        <InsightsSearch
          indexUrl={countryPath(country, '/insights/search/index.json')}
          action={L('/insights/search/')}
          browse={[
            { label: 'Glossary', href: L('/insights/glossary/') },
            { label: 'Reports', href: L('/insights/reports/') },
            { label: 'All insights', href: L('/insights/') },
          ]}
        />
      </Section>
    </>
  );
}
