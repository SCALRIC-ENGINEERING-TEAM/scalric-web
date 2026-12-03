import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import {
  INDUSTRIES,
  PRODUCT_COUNT,
  VERTICAL_COUNT,
  productPath,
  aiOf,
  saasOf,
} from '@/lib/site/catalog';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { ProductMarquee, type MarqueeItem } from './ProductMarquee';

/**
 * Block 3. CNCF-style intro: big headline left, supporting paragraph right with highlighted
 * keywords, large numbers with uppercase labels, then two scrolling rows of product cards.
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
        kind,
      })),
    );

  const saas = toItems('saas');
  const ai = toItems('ai_native');
  const stats = [
    { value: saas.length, label: ['SaaS', 'products'] },
    { value: ai.length, label: ['AI-native', 'products'] },
    { value: VERTICAL_COUNT, label: ['Business', 'types'] },
  ];

  return (
    <section
      aria-labelledby="showcase-h2"
      className="overflow-hidden bg-white py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <h2
            id="showcase-h2"
            className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            {PRODUCT_COUNT} products. Each one built for a real job in your industry.
          </h2>
          <p className="text-base leading-[1.8] text-ink-700 sm:text-lg sm:leading-[1.9] lg:pb-2">
            Scalric gives clinics, studios, gyms, hotels, trades and restaurants{' '}
            <strong className="font-bold text-brand-600">SaaS products</strong> that run the
            business and <strong className="font-bold text-brand-600">AI-native products</strong>{' '}
            that do the work, from one platform you only set up once.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <dl className="grid grid-cols-3 gap-4 sm:gap-12 lg:gap-16">
            {stats.map((s) => (
              <div
                key={s.label.join(' ')}
                className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
              >
                <dd className="text-4xl font-extrabold leading-none tracking-tight text-ink-950 sm:text-6xl lg:text-7xl">
                  {s.value}
                </dd>
                <dt className="text-[0.7rem] font-semibold uppercase leading-tight tracking-wide text-ink-700 sm:text-lg sm:font-medium">
                  {s.label[0]}
                  <br />
                  {s.label[1]}
                </dt>
              </div>
            ))}
          </dl>
          <Link
            href={localHref(country, '/products/')}
            className="self-start border-b-4 border-brand-600 pb-1 text-lg font-extrabold uppercase tracking-wide text-ink-950 hover:text-brand-700 lg:self-auto"
          >
            All products
          </Link>
        </div>
      </Container>

      <div className="mt-14 lg:mt-16">
        <ProductMarquee
          rows={[
            { label: 'SaaS products', blurb: 'Software that runs your business', items: saas },
            {
              label: 'AI-native products',
              blurb: 'AI that does the work for you',
              items: ai,
              reverse: true,
            },
          ]}
        />
      </div>
    </section>
  );
}
