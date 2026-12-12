import type { Metadata } from 'next';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CatalogCta, CatalogHero, ProductCards } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { ArticleCards } from '@/components/blocks/hub/ArticleCards';
import { EmptyState } from '@/components/blocks/hub/Hub';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { getIndustry } from '@/lib/site/catalog';
import { SERVICES } from '@/lib/site/services-content';
import { TOPICS, articlePath, articlesIn, getTopic, topicPath } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string; topic: string }> };

export const generateStaticParams = () => TOPICS.map((t) => ({ topic: t.slug }));

/** A hub with nothing to read is kept out of search until its guide and articles exist. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, topic: slug } = await params;
  const topic = getTopic(slug);
  if (!isCountryCode(country) || !topic) return {};
  return buildMetadata({
    country,
    path: topicPath(topic),
    title: `${topic.name}: ${topic.pillar} | Scalric`.slice(0, 200),
    description: topic.intro,
    noindex: articlesIn(slug).length === 0,
  });
}

export default async function TopicPage({ params }: Props) {
  const { country, topic: slug } = await params;
  const topic = getTopic(slug);
  if (!isCountryCode(country) || !topic) notFound();
  const L = (href: string) => localHref(country, href);
  const items = articlesIn(slug);
  const products = topic.products.flatMap(({ industry, product }) => {
    const i = getIndustry(industry);
    const p = i?.products.find((x) => x.slug === product);
    return i && p ? [{ industry: i, product: p }] : [];
  });
  const industry = topic.industry ? getIndustry(topic.industry) : undefined;

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: topic.name, path: topicPath(topic) },
        ]}
        eyebrow={`Insights · ${topic.name}`}
        title={topic.pillar}
        highlight=""
        intro={topic.intro}
        description={topic.intro}
      />
      <Section id="covers" surface eyebrow="This topic" title="What it" highlight="covers">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topic.covers.map((c) => (
            <li
              key={c}
              className="flex gap-3 rounded-xl border border-line bg-white p-4 font-semibold text-ink-900"
            >
              <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
              {c}
            </li>
          ))}
        </ul>
      </Section>
      <Section id="reading" eyebrow="Reading" title="Guides and" highlight="articles">
        {items.length > 0 ? (
          <ArticleCards
            country={country}
            items={items.map((a) => ({
              href: articlePath(a),
              title: a.title,
              excerpt: a.excerpt,
              industry: industry?.shortName ?? topic.name,
              readTime: a.readTime,
              image: a.image,
            }))}
          />
        ) : (
          <EmptyState
            country={country}
            source={`insights-${topic.slug}`.slice(0, 80)}
            message="The guide for this topic is being written. Join the list and we will send it to you."
            links={[{ label: 'Browse the glossary', href: '/insights/glossary/' }]}
          />
        )}
      </Section>
      {products.length > 0 && (
        <Section
          id="products"
          surface
          eyebrow="Put it into practice"
          title="Products that"
          highlight="pair with this"
        >
          <ProductCards country={country} items={products} />
          <p className="mt-6 text-ink-700">
            Need something built?{' '}
            <Link href={L('/services/')} className="font-bold text-brand-700 hover:underline">
              See our {SERVICES.length} services
            </Link>
          </p>
        </Section>
      )}
      <CatalogCta country={country} source={`insights-${topic.slug}`.slice(0, 80)} />
    </>
  );
}
