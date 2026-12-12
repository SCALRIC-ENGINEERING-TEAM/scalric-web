import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { homeJsonLd } from '@/lib/schema/organization';
import { HOME_SEO, homeDescription } from '@/lib/site/home-content';
import { JsonLd } from '@/components/seo/JsonLd';
import { Hero } from '@/components/blocks/home/Hero';
import { ProductShowcase } from '@/components/blocks/home/ProductShowcase';
import { IndustryPicker } from '@/components/blocks/home/IndustryPicker';
import { ProductTypes } from '@/components/blocks/home/ProductTypes';
import { Flagship } from '@/components/blocks/home/Flagship';
import { Capabilities } from '@/components/blocks/home/Capabilities';
import { FeaturedProducts } from '@/components/blocks/home/FeaturedProducts';
import { HowItWorks } from '@/components/blocks/home/HowItWorks';
import { Platform } from '@/components/blocks/home/Platform';
import { Benchmarks } from '@/components/blocks/home/Benchmarks';
import { ServicesStrip } from '@/components/blocks/home/ServicesStrip';
import { LatestInsights } from '@/components/blocks/home/LatestInsights';
import { Faq } from '@/components/blocks/home/Faq';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/',
    title: HOME_SEO.title,
    description: homeDescription(country),
  });
}

/** Home: the blocks of the Segment 4 blueprint. Header and footer come from the layout; the stats row lives in the hero. */
export default async function HomePage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <JsonLd data={homeJsonLd(country)} />
      <Hero country={country} />
      <ProductShowcase country={country} />
      <IndustryPicker country={country} />
      <ProductTypes country={country} />
      <Flagship country={country} />
      <Capabilities country={country} />
      <FeaturedProducts country={country} />
      <HowItWorks country={country} />
      <Platform />
      <Benchmarks country={country} />
      <ServicesStrip country={country} />
      <LatestInsights country={country} />
      <Faq country={country} />
    </>
  );
}
