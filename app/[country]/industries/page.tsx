import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CatalogCta,
  CatalogHero,
  HeroActions,
  IndustryCards,
} from '@/components/blocks/catalog/Catalog';
import Image from 'next/image';
import { ImpactShowcase } from '@/components/blocks/industries/ImpactShowcase';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/blocks/company/Blocks';
import { IMPACT_INTRO, IMPACT_STEPS } from '@/lib/site/impact-content';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES, VERTICAL_COUNT } from '@/lib/site/catalog';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Business Software by Industry: Clinics, Academies, Gyms and More | Scalric';
const DESCRIPTION = `Scalric builds SaaS and AI-native software for ${INDUSTRIES.length} industries and ${VERTICAL_COUNT} types of business. Choose yours to see the products.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({ country, path: '/industries/', title: TITLE, description: DESCRIPTION });
}

export default async function IndustriesPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries/' },
        ]}
        eyebrow="Industries we serve"
        title="Software shaped by"
        highlight="the business you run"
        intro={`${INDUSTRIES.length} industries and ${VERTICAL_COUNT} types of business, each with its own SaaS and AI-native products.`}
        description={DESCRIPTION}
      >
        <HeroActions country={country} source="industries" />
      </CatalogHero>
      <Section
        id="industries"
        surface
        eyebrow="Choose your industry"
        title="Find the products for"
        highlight="your business"
      >
        <IndustryCards country={country} />
      </Section>
      <section
        id="impact"
        aria-labelledby="impact-h2"
        className="scroll-mt-32 bg-white py-14 lg:py-20"
      >
        <Container>
          <p className="inline-flex rounded-full bg-brand-600 px-5 py-2 text-lg font-bold text-white">
            {IMPACT_INTRO.kicker}
          </p>
          <h2
            id="impact-h2"
            className="mt-8 max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl lg:text-5xl lg:leading-[1.2]"
          >
            {IMPACT_INTRO.title} <span className="text-brand-600">{IMPACT_INTRO.highlight}</span>{' '}
            {IMPACT_INTRO.tail}
          </h2>
          <a
            href={IMPACT_INTRO.link.href}
            className="mt-8 inline-flex items-center gap-2 font-bold text-brand-700 hover:underline"
          >
            {IMPACT_INTRO.link.label} <span aria-hidden>→</span>
          </a>
        </Container>
        <div className="mx-auto mt-10 max-w-site">
          <ImpactShowcase />
        </div>
      </section>

      <Section
        id="how"
        surface
        eyebrow="How it works"
        title="Listen, build,"
        highlight="learn"
        intro="A thoughtful path from a real need to technology that can keep making a difference."
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {IMPACT_STEPS.map((step, i) => (
            <li
              key={step.title}
              className="overflow-hidden rounded-2xl border border-line bg-white shadow-card"
            >
              <span aria-hidden className="relative block aspect-[16/10] bg-surface">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 360px, 90vw"
                  className="object-cover"
                />
              </span>
              <div className="p-6">
                <p className="text-sm font-extrabold tracking-[0.14em] text-brand-700">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-ink-950">{step.title}</h3>
                <p className="mt-2 text-ink-700">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <CatalogCta country={country} source="industries" />
    </>
  );
}
