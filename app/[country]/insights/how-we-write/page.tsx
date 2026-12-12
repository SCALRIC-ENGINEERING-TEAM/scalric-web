import type { Metadata } from 'next';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

const DESCRIPTION =
  'How Scalric writes and reviews its guides: named authors, sourced facts, expert review, and how we use AI in our writing.';

const RULES = [
  'Every piece has a named author, and technical or health topics are reviewed by an expert.',
  'Every fact that relies on outside data names its source.',
  'We show when a piece was published and when it was last changed, and we change the date only when the content changed.',
  'Each piece includes something original: a real example, data, a screenshot or an expert comment.',
  'We do not invent statistics, quotes or customer stories.',
];

const AI = [
  'AI may help us research and structure. It does not replace an author.',
  'A named person owns every published piece and has checked its facts, examples and claims.',
  'We use AI to summarise our own source material, never to make up numbers, quotes or stories.',
  'Where AI helped substantially and readers would reasonably expect to know, we say so on the page.',
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/insights/how-we-write/',
    title: 'How We Write and Review Our Insights | Scalric',
    description: DESCRIPTION,
  });
}

const List = ({ items }: { items: string[] }) => (
  <ul className="grid max-w-3xl gap-3">
    {items.map((r) => (
      <li
        key={r}
        className="flex gap-3 rounded-xl border border-line bg-white p-4 font-semibold text-ink-900"
      >
        <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
        {r}
      </li>
    ))}
  </ul>
);

export default async function HowWeWritePage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: 'How we write', path: '/insights/how-we-write/' },
        ]}
        eyebrow="Editorial standards"
        title="How we write and"
        highlight="review our insights"
        intro="What you can expect from anything we publish, and how we use AI."
        description={DESCRIPTION}
      />
      <Section id="standards" surface eyebrow="Standards" title="What we" highlight="promise">
        <List items={RULES} />
      </Section>
      <Section id="ai" eyebrow="AI policy" title="How we use" highlight="AI">
        <List items={AI} />
      </Section>
      <Section id="corrections" surface eyebrow="Corrections" title="Found a" highlight="mistake">
        <p className="max-w-2xl text-ink-700">
          Tell us through the contact form. We correct errors promptly and note the change on the
          page.
        </p>
      </Section>
    </>
  );
}
