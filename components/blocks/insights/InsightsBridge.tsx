import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { KIND_LABEL } from '@/components/blocks/catalog/Catalog';
import { Container } from '@/components/ui/Container';
import { ProductPreview } from '@/components/ui/ProductPreview';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { productPath, type Industry, type Product } from '@/lib/site/catalog';

interface Props {
  country: CountryCode;
  products: readonly { industry: Industry; product: Product }[];
  more: readonly { label: string; href: string; text: string }[];
}

/** Reading turned into action: the products that do the work on the left of a ruled list, more to read beside it. */
export function InsightsBridge({ country, products, more }: Props) {
  return (
    <section
      id="bridge"
      aria-labelledby="bridge-h2"
      className="relative isolate scroll-mt-32 bg-surface py-14 lg:py-20"
    >
      <SectionWash />
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <SectionHeading
              id="bridge-h2"
              align="stack"
              size="md"
              eyebrow="Put it into practice"
              title="Products that"
              highlight="do the work"
              intro="Guides explain the problem. These products solve it."
            />
            <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
              Keep reading
            </p>
            <ul className="mt-3 border-t border-line">
              {more.map((item) => (
                <li key={item.label} className="border-b border-line">
                  <Link
                    href={localHref(country, item.href)}
                    className="group flex min-h-12 items-center justify-between gap-3 py-2.5"
                  >
                    <span>
                      <span className="block font-bold text-ink-950 group-hover:text-brand-700">
                        {item.label}
                      </span>
                      <span className="block text-sm text-ink-500">{item.text}</span>
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="space-y-4">
            {products.map(({ industry, product }) => (
              <li key={`${industry.slug}/${product.slug}`}>
                <Link
                  href={localHref(country, productPath(industry, product))}
                  className="group grid overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-brand-600 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                >
                  <span
                    aria-hidden
                    className="relative block aspect-[8/5] bg-surface p-3 sm:aspect-auto sm:min-h-44"
                  >
                    <ProductPreview slug={product.slug} industry={industry.icon} />
                  </span>
                  <span className="flex flex-col justify-center p-5 sm:p-6">
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                      {KIND_LABEL[product.kind]}
                      {product.flagship && ' · Flagship'}
                    </span>
                    <span className="mt-2 text-xl font-extrabold text-ink-950 group-hover:text-brand-700">
                      {product.name}
                    </span>
                    <span className="mt-1.5 leading-snug text-ink-700">{product.summary}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                      Learn more
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
