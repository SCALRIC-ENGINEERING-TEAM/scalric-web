import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CatalogHero, ProductCards } from '@/components/blocks/catalog/Catalog';
import { ServiceTracker } from '@/components/blocks/catalog/ServiceTracker';
import { Section, Tiles, Timeline } from '@/components/blocks/company/Blocks';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { ServiceEnquiryForm } from '@/components/forms/ServiceEnquiryForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { getIndustry } from '@/lib/site/catalog';
import { SITE } from '@/lib/site/config';
import { PROCESS_PHASES, SERVICES, getService, servicePath } from '@/lib/site/services-content';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const service = getService(slug);
  if (!isCountryCode(country) || !service) return {};
  return buildMetadata({
    country,
    path: servicePath(service),
    title: service.seoTitle,
    description: service.description,
  });
}

export default async function ServicePage({ params }: Props) {
  const { country, slug } = await params;
  const service = getService(slug);
  if (!isCountryCode(country) || !service) notFound();
  const L = (href: string) => localHref(country, href);
  const related = service.related.flatMap(({ industry, product }) => {
    const i = getIndustry(industry);
    const p = i?.products.find((x) => x.slug === product);
    return i && p ? [{ industry: i, product: p }] : [];
  });

  return (
    <>
      <ServiceTracker service={service.slug} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.label,
          serviceType: service.label,
          description: service.description,
          url: `${SITE.url}${countryPath(country, servicePath(service))}`,
          provider: { '@id': `${SITE.url}/#organization` },
          areaServed: COUNTRY_CODES.map((c) => COUNTRIES[c].name),
        }}
      />
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: service.label, path: servicePath(service) },
        ]}
        eyebrow="Service"
        title={service.title}
        highlight={service.highlight}
        intro={service.outcome}
        description={service.description}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="#talk"
            data-service-cta="talk"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
          >
            Talk to our team
          </a>
          <a
            href="#talk"
            data-service-cta="proposal"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-brand-600/40 bg-white px-6 font-semibold text-brand-700 hover:border-brand-600 hover:bg-brand-50"
          >
            Request a proposal
          </a>
        </div>
      </CatalogHero>

      <Section id="problem" surface eyebrow="The problem" title="Where this" highlight="starts">
        <p className="max-w-3xl text-xl leading-relaxed text-ink-900">{service.problem}</p>
      </Section>

      <Section id="get" eyebrow="What you get" title="What you will" highlight="have at the end">
        <Tiles
          country={country}
          items={service.deliverables.map((d) => ({ title: d.title, text: d.text }))}
          icons={[Check]}
          columns={4}
        />
      </Section>

      <Section
        id="approach"
        surface
        eyebrow="Our approach"
        title="Five steps,"
        highlight="each with something to show"
      >
        <Timeline steps={PROCESS_PHASES} />
        <p className="mt-6">
          <Link href={L('/services/process/')} className="font-bold text-brand-700 hover:underline">
            What happens in each step
          </Link>
        </p>
      </Section>

      <Section id="capabilities" eyebrow="Capabilities" title="What this" highlight="covers">
        <div className="grid gap-4 md:grid-cols-2">
          {service.capabilities.map((group) => (
            <div key={group.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="text-lg font-extrabold text-ink-950">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-900">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="fit" surface eyebrow="Who it is for" title="A good fit" highlight="if">
        <ul className="grid gap-4 md:grid-cols-3">
          {service.fit.map((point) => (
            <li
              key={point}
              className="flex gap-3 rounded-xl border border-line bg-white p-5 font-semibold text-ink-900"
            >
              <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-700">
          We work with clinics, academies, gyms, travel firms, home services and restaurants.{' '}
          <Link href={L('/industries/')} className="font-bold text-brand-700 hover:underline">
            See the industries
          </Link>
        </p>
      </Section>

      <Section
        id="cost"
        eyebrow="Engagement and cost"
        title="How the price"
        highlight="is shaped"
        intro="We send a written proposal after a first conversation. These things move the price up or down."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {service.costDrivers.map((d) => (
            <li
              key={d}
              className="rounded-xl border border-line bg-white p-5 font-semibold text-ink-900"
            >
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link
            href={L('/services/engagement-models/')}
            className="font-bold text-brand-700 hover:underline"
          >
            Compare engagement models
          </Link>
        </p>
      </Section>

      {related.length > 0 && (
        <Section
          id="products"
          surface
          eyebrow="Related products"
          title="Products that"
          highlight="pair with this"
          intro="If a ready-made product already does the job, it is quicker and costs less."
        >
          <ProductCards country={country} items={related} />
        </Section>
      )}

      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="Before you"
        highlight="get in touch"
        intro="Short answers about how we work with you."
        items={service.faq}
        help={{
          title: 'Have another question?',
          text: 'Send it with your enquiry and a specialist replies.',
          cta: { label: 'Go to the form', href: '#talk' },
        }}
      />

      <section
        id="talk"
        aria-labelledby="talk-h2"
        className="scroll-mt-28 bg-surface py-14 lg:py-20"
      >
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 id="talk-h2" className="mb-6 text-2xl font-extrabold sm:text-3xl">
              Tell us about <span className="text-brand-600">{service.label.toLowerCase()}</span>
            </h2>
            <ServiceEnquiryForm
              country={country}
              service={service.label}
              slug={service.slug}
              privacyHref={L('/legal/privacy/')}
              thanksHref={L('/services/thank-you/')}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
