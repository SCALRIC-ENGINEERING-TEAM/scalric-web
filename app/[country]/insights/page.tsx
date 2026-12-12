import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BellRing, BookOpenText, Newspaper } from 'lucide-react';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { SearchField } from '@/components/ui/SearchField';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { INDUSTRY_PHOTO_ALT } from '@/lib/site/company-details';
import type { Feature } from '@/lib/site/company-visuals';
import { EventAlert } from '@/components/blocks/events/EventAlert';
import { ArticleCards } from '@/components/blocks/hub/ArticleCards';
import { InsightsBridge } from '@/components/blocks/insights/InsightsBridge';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { getIndustry } from '@/lib/site/catalog';
import {
  ARTICLES,
  GLOSSARY,
  GUIDES,
  INSIGHT_TYPES,
  REPORTS,
  TOPICS,
  articlePath,
  termPath,
  topicPath,
} from '@/lib/site/insights-facts';

const FLOWS: Feature['flow'][] = [
  'source',
  'range',
  'used',
  'markets',
  'quality',
  'data',
  'person',
];

const FAQ = [
  {
    q: 'Are the guides free to read?',
    a: 'Yes. Every guide, report and glossary entry is free to read, with no sign-up.',
  },
  {
    q: 'Who writes them?',
    a: 'The Scalric team. Each piece names its author, and our standards for sourcing and review are set out on the How we write page.',
    link: { label: 'How we write', href: '/insights/how-we-write/' },
  },
  {
    q: 'Do reports show where the numbers come from?',
    a: 'Yes. A report names its sources, so you can check any figure yourself.',
  },
  {
    q: 'How do I hear about new pieces?',
    a: 'Join the newsletter. We send one short email when something is worth reading, and you can unsubscribe at any time.',
    link: { label: 'Get the newsletter', href: '/insights/newsletter/' },
  },
  {
    q: 'Can I suggest a topic?',
    a: 'Please do. Tell us what you would like explained and we will consider it for a future guide.',
    link: { label: 'Contact us', href: '/contact/' },
  },
];

type Props = { params: Promise<{ country: string }> };

export const PAGE_SIZE = 9;

const TITLE = 'Insights on Software, AI and Operations for Service Businesses | Scalric';
const DESCRIPTION =
  'Guides, reports and plain-English explanations on software, AI and operations for clinics, schools, gyms, travel firms, trades and restaurants.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({ country, path: '/insights/', title: TITLE, description: DESCRIPTION });
}

const byDate = (a: { published: string }, b: { published: string }) =>
  b.published.localeCompare(a.published);

export default async function InsightsPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const latest = [...ARTICLES].sort(byDate);
  const toCard = (a: (typeof ARTICLES)[number]) => ({
    href: articlePath(a),
    title: a.title,
    excerpt: a.excerpt,
    industry: getIndustry(a.industry)?.shortName ?? a.industry,
    readTime: a.readTime,
    image: a.image,
  });
  const topicCards: Feature[] = TOPICS.map((t, n) => {
    const industry = t.industry ? getIndustry(t.industry) : undefined;
    return {
      title: t.name,
      topic: industry?.shortName ?? 'Cross-industry',
      text: t.intro,
      image: t.industry ? `/images/industries/${t.industry}.webp` : '/images/art/ai.webp',
      imageAlt:
        (t.industry && INDUSTRY_PHOTO_ALT[t.industry]) ||
        'A finger reaching towards a circuit board chip labelled AI',
      flow: FLOWS[n % FLOWS.length]!,
      example: `Covers: ${t.covers.slice(0, 3).join(', ').toLowerCase()}.`,
      link: { label: `Read ${t.name}`, href: L(topicPath(t)) },
    };
  });
  const bridge = [
    { industry: 'healthcare-medical', product: 'ai-scribe' },
    { industry: 'sports-fitness', product: 'scalric-fit' },
    { industry: 'education-training', product: 'scalric-academy' },
  ].flatMap(({ industry, product }) => {
    const i = getIndustry(industry);
    const p = i?.products.find((x) => x.slug === product);
    return i && p ? [{ industry: i, product: p }] : [];
  });

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
        ]}
        eyebrow="Insights"
        title="Insights on software, AI and operations for"
        highlight="service businesses"
        intro="Guides, reports and plain-English explanations for people who run clinics, schools, gyms, travel firms, trades and restaurants."
        description={DESCRIPTION}
        plain
        visual={<InsightsHeroVisual country={country} />}
      >
        <SearchField
          action={L('/insights/search/')}
          id="insights-q"
          label="Search insights"
          className="mt-6"
        />
        <p className="mt-4 text-sm">
          <Link
            href={L('/insights/newsletter/')}
            className="font-bold text-brand-700 hover:underline"
          >
            Get the newsletter
          </Link>
        </p>
      </CatalogHero>

      <FeatureCarousel
        id="topics"
        eyebrow="Browse by topic"
        title="Choose your"
        highlight="topic"
        intro="Start with the kind of business you run, or read about AI in general."
        noun="Topic"
        items={topicCards}
      />

      {latest.length > 0 ? (
        <Section id="latest" surface eyebrow="Latest" title="New from" highlight="our team">
          <ArticleCards country={country} items={latest.slice(0, PAGE_SIZE).map(toCard)} />
          {latest.length > PAGE_SIZE && (
            <p className="mt-6">
              <Link
                href={L('/insights/page/2/')}
                className="font-bold text-brand-700 hover:underline"
              >
                Older articles
              </Link>
            </p>
          )}
        </Section>
      ) : (
        <Section
          id="latest"
          surface
          eyebrow="Coming first"
          title="Our first guides"
          highlight="are being written"
          intro="Join the list and we will send each one when it is ready. Meanwhile the glossary is open."
        >
          <EventAlert
            country={country}
            source="insights-hub"
            eyebrow="Be first to read"
            message="Get the first guides by email."
            perks={[
              { Icon: BellRing, text: 'One short email when a guide is ready' },
              { Icon: Newspaper, text: 'Plain English, written for people who run the business' },
              { Icon: BookOpenText, text: 'Free to read, with no sign-up needed' },
            ]}
            image="/images/industries/healthcare-medical.webp"
            imageAlt={INDUSTRY_PHOTO_ALT['healthcare-medical'] ?? ''}
          />
        </Section>
      )}

      {GUIDES.length > 0 && (
        <Section id="guides" eyebrow="Popular guides" title="Start with" highlight="a guide">
          <ArticleCards country={country} items={GUIDES.slice(0, 4).map(toCard)} />
        </Section>
      )}

      <Section
        id="glossary"
        surface={latest.length === 0 ? false : GUIDES.length === 0}
        eyebrow="Glossary"
        title="Terms"
        highlight="explained"
        intro="Short, plain-English definitions of the words you will meet when choosing software."
      >
        <ul className="grid gap-x-10 border-t border-line md:grid-cols-2">
          {GLOSSARY.slice(0, 6).map((g) => (
            <li key={g.slug} className="border-b border-line">
              <Link
                href={L(termPath(g))}
                className="group flex items-start justify-between gap-4 py-4 transition-colors"
              >
                <span>
                  <span className="block text-lg font-extrabold text-ink-950 group-hover:text-brand-700">
                    {g.term}
                  </span>
                  <span className="mt-1 block leading-snug text-ink-700">
                    {g.definition.split('. ')[0]}.
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="mt-1.5 size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link
            href={L('/insights/glossary/')}
            className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:underline"
          >
            All terms <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </Section>

      {REPORTS.length > 0 && (
        <Section id="reports" surface eyebrow="Reports" title="Latest" highlight="report">
          <ArticleCards country={country} items={REPORTS.slice(0, 1).map(toCard)} />
        </Section>
      )}

      <InsightsBridge country={country} products={bridge} more={INSIGHT_TYPES} />

      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="About our"
        highlight="insights"
        intro="Cost, authors, sources and how to hear about new pieces."
        items={FAQ}
        help={{
          title: 'Another question?',
          text: 'Ask the team and we will reply by email.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
    </>
  );
}
