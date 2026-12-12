import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Layers, MapPin, Package, Sparkles, Wrench } from 'lucide-react';
import { CatalogCta, CatalogHero, HeroActions } from '@/components/blocks/catalog/Catalog';
import { Section, Tiles } from '@/components/blocks/company/Blocks';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { PRICING_LINE } from '@/lib/site/demo-content';
import { CTA } from '@/lib/site/navigation';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Pricing for Scalric SaaS and AI Software';
const DESCRIPTION =
  'How Scalric pricing works: SaaS products per location each month, AI-native products as an add-on or by usage, and custom work quoted per project.';

const MODELS = [
  {
    title: 'SaaS products',
    text: 'Scheduling, records, orders and billing that run the day.',
    points: ['Priced per location, each month', 'Your quote depends on the modules you choose'],
  },
  {
    title: 'AI-native products',
    text: 'Assistants for calls, notes, quotes and follow-ups.',
    points: [
      'Added to your plan, or paid for by usage',
      'You see how it is used before you commit',
    ],
  },
  {
    title: 'Custom work and advice',
    text: 'Software built for you, integrations, migration and AI consultancy.',
    points: ['Quoted per project, in writing', 'Agreed before any work starts'],
  },
];

const FAQ = [
  {
    q: 'Can I see exact prices here?',
    a: 'Not yet. Your price depends on your locations and modules, so we give you a written quote after a short demo.',
  },
  {
    q: 'What currency will I be quoted in?',
    a: 'Businesses in the United States are quoted in US dollars, in the United Kingdom in pounds sterling, in Australia in Australian dollars and in India in rupees.',
  },
  {
    q: 'Is there a long contract?',
    a: 'Contract terms are shared with your quote, so you can read them before you decide.',
  },
  {
    q: 'Can I start with one product and add more?',
    a: 'Yes. Every product runs on the same platform, so you can add the next one without starting again.',
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({ country, path: '/pricing/', title: TITLE, description: DESCRIPTION });
}

export default async function PricingPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing/' },
        ]}
        eyebrow="Pricing"
        title="You pay for what"
        highlight="you actually use"
        intro={`Clear models, and a written quote before you commit. ${PRICING_LINE[country]}`}
        description={DESCRIPTION}
      >
        <HeroActions country={country} source="pricing" />
      </CatalogHero>

      <Section id="models" surface eyebrow="How it works" title="Three ways" highlight="we price">
        <Tiles country={country} items={MODELS} icons={[Layers, Sparkles, Wrench]} />
      </Section>

      <Section
        id="quote"
        eyebrow="Your quote"
        title="What it depends"
        highlight="on"
        intro="Two things decide the price of our products."
      >
        <ul className="grid max-w-3xl gap-4 sm:grid-cols-2">
          {[
            { Icon: MapPin, text: 'How many locations you run' },
            { Icon: Package, text: 'Which modules you choose' },
          ].map(({ Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 font-extrabold text-ink-950 shadow-card"
            >
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
              >
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Pricing questions"
        title="Short answers about"
        highlight="price"
        intro="What to expect before you ask for a quote."
        items={FAQ}
        help={{
          title: 'Want a quote?',
          text: 'Book a demo and we will send it in writing.',
          cta: { label: CTA.demo.label, href: CTA.demo.href },
        }}
      />
      <CatalogCta country={country} source="pricing-end" />
    </>
  );
}
