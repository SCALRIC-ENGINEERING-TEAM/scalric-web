import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { INDUSTRIES, PRODUCT_COUNT, productPath, aiOf, saasOf } from '@/lib/site/catalog';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { ProductMarquee, type MarqueeItem } from './ProductMarquee';

/**
 * Block 3. CNCF-style intro: big headline left, supporting paragraph right with highlighted
 * keywords and one link to all products, then two scrolling rows of product cards.
 * All numbers and names are read from the catalogue, so they can never go stale.
 */
export function ProductShowcase({ country }: { country: CountryCode }) {
  const toItems = (kind: 'saas' | 'ai_native'): MarqueeItem[] =>
    INDUSTRIES.flatMap((industry) =>
      (kind === 'saas' ? saasOf(industry) : aiOf(industry)).map((p) => ({
        href: localHref(country, productPath(industry, p)),
        name: p.name,
        summary: p.summary,
        slug: p.slug,
        icon: industry.icon,
        industryName: industry.shortName,
      })),
    );

  const saas = toItems('saas');
  const ai = toItems('ai_native');
  return (
    <section
      aria-labelledby="showcase-h2"
      className="relative isolate overflow-hidden bg-white pb-10 pt-14 sm:pb-14 sm:pt-20"
    >
      <SectionWash />
      <Container>
        <SectionHeading
          id="showcase-h2"
          size="md"
          eyebrow="Our products"
          title={`${PRODUCT_COUNT} products.`}
          highlight="Each one built for a real job in your industry."
          intro={
            <>
              Scalric gives clinics, studios, gyms, hotels, trades and restaurants{' '}
              <strong className="font-bold text-brand-600">SaaS products</strong> that run the
              business and <strong className="font-bold text-brand-600">AI-native products</strong>{' '}
              that do the work, from one platform you only set up once.
            </>
          }
        >
          <Link
            href={localHref(country, '/products/')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
          >
            All {PRODUCT_COUNT} products
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </SectionHeading>
      </Container>

      <div className="mt-16 lg:mt-20">
        <ProductMarquee
          rows={[
            {
              label: 'SaaS products',
              blurb: 'Software that',
              accent: 'runs your business',
              detail: 'Scheduling, records, orders and billing',
              href: localHref(country, '/products/#saas'),
              items: saas,
            },
            {
              label: 'AI-native products',
              blurb: 'AI that does',
              accent: 'the work for you',
              detail: 'Calls, visit notes, quotes and follow-ups',
              href: localHref(country, '/products/#ai-native'),
              items: ai,
              reverse: true,
            },
          ]}
        />
      </div>
    </section>
  );
}
