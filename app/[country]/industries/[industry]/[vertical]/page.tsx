import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CatalogCta, CatalogHero, ProductCards } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { LinkButton } from '@/components/ui/LinkButton';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES, getIndustry, industryPath, verticalPath } from '@/lib/site/catalog';
import { CTA } from '@/lib/site/navigation';
import { verticalLabel } from '@/lib/site/vertical-labels';

type Props = { params: Promise<{ country: string; industry: string; vertical: string }> };

export const generateStaticParams = () =>
  INDUSTRIES.flatMap((i) => i.verticals.map((v) => ({ industry: i.slug, vertical: v.slug })));

const find = (industrySlug: string, verticalSlug: string) => {
  const industry = getIndustry(industrySlug);
  const vertical = industry?.verticals.find((v) => v.slug === verticalSlug);
  return industry && vertical ? { industry, vertical } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, industry: i, vertical: v } = await params;
  const found = find(i, v);
  if (!isCountryCode(country) || !found) return {};
  const name = verticalLabel(country, found.vertical.slug, found.vertical.name);
  return buildMetadata({
    country,
    path: verticalPath(found.industry, found.vertical),
    title: `${name} Software and AI | Scalric`,
    description: `SaaS and AI-native software for ${name.toLowerCase()}: ${found.vertical.blurb.toLowerCase()}. Book a demo to see it.`,
  });
}

export default async function VerticalPage({ params }: Props) {
  const { country, industry: i, vertical: v } = await params;
  const found = find(i, v);
  if (!isCountryCode(country) || !found) notFound();
  const { industry, vertical } = found;
  const name = verticalLabel(country, vertical.slug, vertical.name);
  const source = `vertical-${vertical.slug}`;

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries/' },
          { name: industry.shortName, path: industryPath(industry) },
          { name: name, path: verticalPath(industry, vertical) },
        ]}
        eyebrow={industry.shortName}
        title={`Software for ${name.toLowerCase()}`}
        highlight=""
        intro={`${vertical.blurb}. ${industry.promise}`}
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
        description={`Software for ${name.toLowerCase()}: ${vertical.blurb}.`}
      >
        <div className="mt-7">
          <LinkButton
            href={localHref(
              country,
              `${CTA.demo.href}?industry=${industry.slug}&src=${source}#book`,
            )}
            size="lg"
            arrow
          >
            {CTA.demo.label}
          </LinkButton>
        </div>
      </CatalogHero>
      <Section
        id="products"
        surface
        eyebrow="Products"
        title={`The ${industry.shortName} products`}
        highlight="you can use"
        intro="Every product runs on one platform. Start with one and add more later."
      >
        <ProductCards
          country={country}
          items={industry.products.map((product) => ({ industry, product }))}
        />
      </Section>
      <CatalogCta country={country} source={source} />
    </>
  );
}
