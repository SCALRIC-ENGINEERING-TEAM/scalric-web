import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Boxes, Cpu, Globe2, Layers } from 'lucide-react';
import { CatalogCta, CatalogHero } from '@/components/blocks/catalog/Catalog';
import { ServiceTabs } from '@/components/blocks/catalog/ServiceTabs';
import { Section, Timeline } from '@/components/blocks/company/Blocks';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/LinkButton';
import { COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES, PRODUCT_COUNT } from '@/lib/site/catalog';
import { SITE } from '@/lib/site/config';
import { CTA } from '@/lib/site/navigation';
import {
  ENGAGEMENT_MODELS,
  PROCESS_PHASES,
  SERVICES,
  SERVICES_HERO,
  servicePath,
} from '@/lib/site/services-content';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Software and AI Services for Service Businesses | Scalric';

const FAQ = [
  {
    q: 'How is the work priced?',
    a: 'It depends on scope, team size and how long the work runs. After a first conversation we send a written proposal, so you see the cost before anything starts.',
    link: { label: 'Engagement models', href: '/services/engagement-models/' },
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on what you need. We give you a realistic plan in the proposal, in stages, so you see progress along the way.',
    link: { label: 'Our process', href: '/services/process/' },
  },
  {
    q: 'Who will work on our project?',
    a: 'A named project lead is your contact from the first conversation to launch. We introduce the team before work starts.',
  },
  {
    q: 'Who owns the code and data?',
    a: 'Ownership is agreed in writing before work starts. Raise it in your first conversation.',
  },
  {
    q: 'How do you keep our data secure?',
    a: 'We limit what we collect, limit who can see it and agree it with you first. Our trust and security page explains how we handle data.',
    link: { label: 'Trust and security', href: '/company/trust/' },
  },
  {
    q: 'Do you support us after launch?',
    a: 'Yes. We can stay on to fix, maintain and improve what we built.',
    link: { label: 'Managed support', href: '/services/managed-support/' },
  },
];

const WHY = [
  {
    Icon: Boxes,
    title: 'A product company',
    text: `We build and run ${PRODUCT_COUNT} products of our own, so we know what it takes to keep software working.`,
  },
  {
    Icon: Layers,
    title: 'Six industries',
    text: 'Healthcare, education, fitness, travel, home services and restaurants.',
  },
  {
    Icon: Cpu,
    title: 'AI-native work',
    text: 'AI that does a whole job, with a person approving what matters.',
  },
  {
    Icon: Globe2,
    title: 'Four countries',
    text: 'The United States, the United Kingdom, Australia and India.',
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/services/',
    title: TITLE,
    description: SERVICES_HERO.description,
  });
}

export default async function ServicesPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const talk = `${L('/contact/')}?topic=services#message`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: SERVICES.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: s.label,
            url: `${SITE.url}${countryPath(country, servicePath(s))}`,
          })),
        }}
      />
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ]}
        eyebrow={SERVICES_HERO.eyebrow}
        title="Software and AI services for"
        highlight="healthcare, education and service businesses"
        intro={SERVICES_HERO.sub}
        description={SERVICES_HERO.description}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {/* A full page load, so the contact form picks the topic up from the address. */}
          <a
            href={talk}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
          >
            Talk to our team <ArrowRight aria-hidden className="size-4" />
          </a>
          <LinkButton href={L('/services/process/')} size="lg" variant="outline-brand">
            See how we work
          </LinkButton>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-ink-950">
          {[
            [PRODUCT_COUNT, 'products of our own'],
            [INDUSTRIES.length, 'industries'],
            [COUNTRY_CODES.length, 'countries'],
          ].map(([n, label]) => (
            <li key={String(label)}>
              <strong className="text-2xl font-extrabold">{n}</strong>{' '}
              <span className="text-ink-700">{label}</span>
            </li>
          ))}
        </ul>
      </CatalogHero>

      <Section
        id="choose"
        surface
        eyebrow="Choose your path"
        title="Find the service"
        highlight="that fits"
      >
        <ServiceTabs country={country} />
      </Section>

      <Section
        id="why"
        eyebrow="Why Scalric"
        title="Built by a team that"
        highlight="runs products"
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-line bg-white p-5">
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700"
              >
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ink-950">{title}</h3>
              <p className="mt-2 text-ink-700">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="process"
        surface
        eyebrow="How we work"
        title="Five steps from"
        highlight="idea to support"
        intro={
          <Link href={L('/services/process/')} className="font-bold text-brand-700 hover:underline">
            See the full process
          </Link>
        }
      >
        <Timeline steps={PROCESS_PHASES} />
      </Section>

      <Section
        id="models"
        eyebrow="Engagement models"
        title="Choose how we"
        highlight="work together"
        intro={
          <Link
            href={L('/services/engagement-models/')}
            className="font-bold text-brand-700 hover:underline"
          >
            Compare the models
          </Link>
        }
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((m) => (
            <li key={m.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="text-xl font-extrabold text-ink-950">{m.title}</h3>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.1em] text-brand-700">
                Best for
              </p>
              <p className="text-ink-700">{m.bestFor}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="bridge"
        surface
        eyebrow="Start with a product"
        title="Not everything needs"
        highlight="to be built"
        intro="If a ready-made product fits, it is quicker and costs less. We will tell you honestly."
      >
        <LinkButton href={L('/products/')} variant="outline-brand" size="lg" arrow>
          Browse our {PRODUCT_COUNT} products
        </LinkButton>
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Services questions"
        title="Before you"
        highlight="get in touch"
        intro="Short answers about price, time, ownership and support."
        items={FAQ}
        help={{
          title: 'Ready to talk?',
          text: 'Tell us what you need. A specialist replies within one business day.',
          cta: { label: CTA.expert.label, href: '/contact/' },
        }}
      />
      <CatalogCta
        country={country}
        source="services"
        mode="services"
        title="Tell us what you need"
        text="A short conversation is enough to say whether we can help and what it would involve."
      />
    </>
  );
}
