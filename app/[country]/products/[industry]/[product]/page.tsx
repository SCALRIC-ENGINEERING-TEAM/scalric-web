import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import {
  CatalogCta,
  CatalogHero,
  KIND_LABEL,
  ProductCards,
} from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/LinkButton';
import { COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import {
  INDUSTRIES,
  getIndustry,
  industryPath,
  industryProductsPath,
  productPath,
} from '@/lib/site/catalog';
import { SITE } from '@/lib/site/config';
import { CTA } from '@/lib/site/navigation';

type Props = { params: Promise<{ country: string; industry: string; product: string }> };

export const generateStaticParams = () =>
  INDUSTRIES.flatMap((i) => i.products.map((p) => ({ industry: i.slug, product: p.slug })));

const find = (industrySlug: string, productSlug: string) => {
  const industry = getIndustry(industrySlug);
  const product = industry?.products.find((p) => p.slug === productSlug);
  return industry && product ? { industry, product } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, industry: i, product: p } = await params;
  const found = find(i, p);
  if (!isCountryCode(country) || !found) return {};
  const { industry, product } = found;
  return buildMetadata({
    country,
    path: productPath(industry, product),
    title: `${product.name}: ${KIND_LABEL[product.kind]} Software for ${industry.shortName} | Scalric`,
    description: `${product.name} from Scalric. ${product.summary} Book a demo to see it on your own workflow.`,
  });
}

const PRICING: Record<string, string> = {
  saas: 'Priced per location each month. Your quote depends on your locations and the modules you choose.',
  ai_native: 'Added to your plan or paid for by usage. Your quote depends on how you use it.',
};

export default async function ProductPage({ params }: Props) {
  const { country, industry: i, product: p } = await params;
  const found = find(i, p);
  if (!isCountryCode(country) || !found) notFound();
  const { industry, product } = found;
  const L = (href: string) => localHref(country, href);
  const source = `product-${product.slug}`;
  const demo = `${CTA.demo.href}?industry=${industry.slug}&src=${source}#book`;
  const related = industry.products.filter((x) => x.slug !== product.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: product.name,
          description: product.summary,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: `${SITE.url}${countryPath(country, productPath(industry, product))}`,
          publisher: { '@id': `${SITE.url}/#organization` },
          areaServed: COUNTRY_CODES.map((c) => c.toUpperCase()),
        }}
      />
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products/' },
          { name: industry.shortName, path: industryProductsPath(industry) },
          { name: product.name, path: productPath(industry, product) },
        ]}
        eyebrow={`${KIND_LABEL[product.kind]} product for ${industry.shortName}`}
        title={product.name}
        highlight=""
        intro={product.summary}
        visual={
          <span
            aria-hidden
            className="relative mx-auto block aspect-[8/5] w-full max-w-lg overflow-hidden rounded-[2rem] bg-surface shadow-card"
          >
            <Image
              src={`/images/products/${industry.slug}/${product.slug}.webp`}
              alt=""
              fill
              priority
              sizes="(min-width:1024px) 480px, 90vw"
              className="object-cover object-top"
            />
          </span>
        }
        description={`${product.name}: ${product.summary}`}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <LinkButton href={L(demo)} size="lg" arrow>
            {CTA.demo.label}
          </LinkButton>
          <LinkButton href={L(CTA.pricing.href)} size="lg" variant="outline-brand">
            {CTA.pricing.label}
          </LinkButton>
        </div>
      </CatalogHero>

      <Section
        id="fit"
        surface
        eyebrow="Who it is for"
        title="Made for"
        highlight={industry.shortName}
        intro={industry.promise}
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {industry.verticals.map((v) => (
            <li key={v.slug} className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <h3 className="flex items-start gap-3 text-lg font-extrabold text-ink-950">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
                {v.name}
              </h3>
              <p className="mt-2 text-ink-700">{v.blurb}</p>
              <Link
                href={L(`${industryPath(industry)}${v.slug}/`)}
                className="mt-3 inline-block text-sm font-bold text-brand-700 hover:underline"
              >
                Software for {v.name.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="price"
        eyebrow="Pricing"
        title="How you"
        highlight="pay"
        intro={PRICING[product.kind]}
      >
        <p className="max-w-2xl text-ink-700">
          We share a written quote after a short demo, in your local currency.{' '}
          <Link href={L(CTA.pricing.href)} className="font-bold text-brand-700 underline">
            How pricing works
          </Link>
        </p>
      </Section>

      <Section
        id="more"
        surface
        eyebrow="Works with"
        title="Other products for"
        highlight={industry.shortName}
        intro="Every product runs on the same platform, so you can add the next one without starting again."
      >
        <ProductCards country={country} items={related.map((x) => ({ industry, product: x }))} />
      </Section>

      <CatalogCta
        country={country}
        source={source}
        title={`See ${product.name} on your own workflow`}
      />
    </>
  );
}
