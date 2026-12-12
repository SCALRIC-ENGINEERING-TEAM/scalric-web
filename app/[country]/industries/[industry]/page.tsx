import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import {
  CatalogCta,
  CatalogHero,
  HeroActions,
  ProductCards,
} from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import {
  INDUSTRIES,
  getIndustry,
  industryPath,
  industryProductsPath,
  verticalPath,
} from '@/lib/site/catalog';
import { verticalLabel } from '@/lib/site/vertical-labels';

type Props = { params: Promise<{ country: string; industry: string }> };

export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!isCountryCode(country) || !industry) return {};
  return buildMetadata({
    country,
    path: industryPath(industry),
    title: `${industry.shortName} Software and AI | Scalric`,
    description: `${industry.promise} SaaS and AI-native software for ${industry.verticals.map((v) => v.name.toLowerCase()).join(', ')}.`,
  });
}

export default async function IndustryPage({ params }: Props) {
  const { country, industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!isCountryCode(country) || !industry) notFound();
  const L = (href: string) => localHref(country, href);
  const flagship = industry.products.filter((p) => p.flagship);
  const picks = flagship.length > 0 ? flagship : industry.products.slice(0, 4);

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries/' },
          { name: industry.shortName, path: industryPath(industry) },
        ]}
        eyebrow="Industry"
        title={industry.name}
        highlight="software and AI"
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
        description={industry.promise}
      >
        <HeroActions country={country} source={`industry-${industry.slug}`} />
      </CatalogHero>

      <Section
        id="types"
        surface
        eyebrow="Types of business"
        title="Choose the one that"
        highlight="matches yours"
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {industry.verticals.map((v) => (
            <li key={v.slug}>
              <Link
                href={L(verticalPath(industry, v))}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-600"
              >
                <span className="text-lg font-extrabold text-ink-950">
                  {verticalLabel(country, v.slug, v.name)}
                </span>
                <span className="mt-1.5 text-ink-700">{v.blurb}</span>
                <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-brand-700">
                  See the software
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="products"
        eyebrow="Products"
        title="Where most teams"
        highlight="start"
        intro={
          <Link
            href={L(industryProductsPath(industry))}
            className="font-bold text-brand-700 hover:underline"
          >
            See all {industry.products.length} {industry.shortName} products
          </Link>
        }
      >
        <ProductCards country={country} items={picks.map((product) => ({ industry, product }))} />
      </Section>

      <CatalogCta country={country} source={`industry-${industry.slug}`} />
    </>
  );
}
