import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CatalogCta,
  CatalogHero,
  HeroActions,
  ProductCards,
} from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES, aiOf, getIndustry, industryProductsPath, saasOf } from '@/lib/site/catalog';

type Props = { params: Promise<{ country: string; industry: string }> };

export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!isCountryCode(country) || !industry) return {};
  return buildMetadata({
    country,
    path: industryProductsPath(industry),
    title: `${industry.shortName} Software: SaaS and AI Products | Scalric`,
    description: `${industry.products.length} SaaS and AI-native products for ${industry.name.toLowerCase()}. ${industry.promise}`,
  });
}

export default async function IndustryProductsPage({ params }: Props) {
  const { country, industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!isCountryCode(country) || !industry) notFound();
  const pair = (product: (typeof industry.products)[number]) => ({ industry, product });

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products/' },
          { name: industry.shortName, path: industryProductsPath(industry) },
        ]}
        eyebrow={industry.shortName}
        title={`${industry.shortName} software`}
        highlight="SaaS and AI in one platform"
        intro={industry.promise}
        visual={
          <span
            aria-hidden
            className="relative mx-auto block aspect-square max-w-sm w-full max-w-lg overflow-hidden rounded-[2rem] bg-surface shadow-card"
          >
            <Image
              src={`/images/industries/${industry.slug}.webp`}
              alt=""
              fill
              priority
              sizes="(min-width:1024px) 480px, 90vw"
              className="object-cover object-top"
            />
          </span>
        }
        description={`${industry.products.length} products for ${industry.name.toLowerCase()}.`}
      >
        <HeroActions country={country} source={`products-${industry.slug}`} />
      </CatalogHero>

      <Section
        id="saas"
        surface
        eyebrow="SaaS products"
        title="Software that"
        highlight="runs the day"
        intro="Scheduling, records, orders and billing in one place."
      >
        <ProductCards country={country} items={saasOf(industry).map(pair)} />
      </Section>
      <Section
        id="ai"
        eyebrow="AI-native products"
        title="AI that"
        highlight="does the work"
        intro="Assistants for calls, notes, quotes and follow-ups, with a person in charge."
      >
        <ProductCards country={country} items={aiOf(industry).map(pair)} />
      </Section>
      <CatalogCta country={country} source={`products-${industry.slug}`} />
    </>
  );
}
