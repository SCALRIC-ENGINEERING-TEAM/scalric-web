import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CatalogCta,
  CatalogHero,
  HeroActions,
  ProductCards,
} from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES, PRODUCT_COUNT, industryPath } from '@/lib/site/catalog';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'SaaS and AI-Native Business Software by Industry | Scalric';
const DESCRIPTION = `${PRODUCT_COUNT} SaaS and AI-native products for clinics, academies, gyms, travel firms, home services and restaurants. Find the one that fits your business.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({ country, path: '/products/', title: TITLE, description: DESCRIPTION });
}

export default async function ProductsPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products/' },
        ]}
        eyebrow="SaaS and AI-native products"
        title="Software that runs the business,"
        highlight="and AI that does the work"
        intro={`${PRODUCT_COUNT} products across ${INDUSTRIES.length} industries. Each does one job well, and they work together on one platform.`}
        description={DESCRIPTION}
      >
        <HeroActions country={country} source="products" />
      </CatalogHero>

      {INDUSTRIES.map((industry, i) => (
        <Section
          key={industry.slug}
          id={industry.slug}
          surface={i % 2 === 0}
          eyebrow={industry.shortName}
          title={industry.promise}
          highlight=""
          intro={
            <Link
              href={L(industryPath(industry))}
              className="inline-flex items-center gap-2 font-bold text-brand-700 hover:underline"
            >
              <IndustryIcon name={industry.icon} className="size-5" aria-hidden />
              About {industry.shortName}
            </Link>
          }
        >
          <ProductCards
            country={country}
            items={industry.products.map((product) => ({ industry, product }))}
          />
        </Section>
      ))}

      <CatalogCta country={country} source="products" />
    </>
  );
}
