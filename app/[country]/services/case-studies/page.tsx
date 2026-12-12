import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { EmptyState } from '@/components/blocks/hub/Hub';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';

const CASE_DESCRIPTION =
  'Scalric case studies: how businesses use our SaaS and AI products and services, with results they have approved.';
const CASE_EMPTY =
  'We publish a case study only when a customer has agreed and the figures can be checked. None are ready yet.';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/services/case-studies/',
    title: 'Services Case Studies | Scalric',
    description: CASE_DESCRIPTION,
    noindex: true,
  });
}

export default async function ServiceCaseStudiesPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: 'Case studies', path: '/services/case-studies/' },
        ]}
        eyebrow="Case studies"
        title="Real work,"
        highlight="with permission"
        intro="We publish a case study only when a customer has agreed and the figures can be checked."
        description={CASE_DESCRIPTION}
      />
      <Section id="list" surface eyebrow="Case studies" title="None are" highlight="ready yet">
        <EmptyState
          country={country}
          source="services-case-studies"
          message={CASE_EMPTY}
          links={[{ label: 'See how we work', href: '/services/process/' }]}
        />
      </Section>
    </>
  );
}
