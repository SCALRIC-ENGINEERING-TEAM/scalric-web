import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KindBadge } from '@/components/ui/KindBadge';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { getIndustry, productPath } from '@/lib/site/catalog';
import { FEATURED_PRODUCTS } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 6. One lead product per industry, resolved from the catalogue so names and URLs never drift. */
export function FeaturedProducts({ country }: { country: CountryCode }) {
  const cards = FEATURED_PRODUCTS.flatMap((f) => {
    const industry = getIndustry(f.industry);
    const product = industry?.products.find((p) => p.slug === f.product);
    return industry && product ? [{ industry, product, outcome: f.outcome }] : [];
  });
  return (
    <section aria-labelledby="featured-h2" className="bg-surface py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="featured-h2"
          eyebrow="Where most teams start"
          title="One product per industry that pays for itself first"
          intro="Start with the product that fixes your most expensive problem. Add the rest when you are ready."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ industry, product, outcome }) => (
            <li
              key={product.slug}
              className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <IndustryIcon name={industry.icon} className="size-5" />
                </span>
                <KindBadge kind={product.kind} />
              </div>
              <h3 className="mt-5 text-xl">
                <Link
                  href={localHref(country, productPath(industry, product))}
                  className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700"
                >
                  {product.name}
                </Link>
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-ink-500">
                {industry.shortName}
              </p>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-700">{outcome}</p>
              <span
                aria-hidden
                className="mt-5 text-sm font-bold text-brand-700 group-hover:underline"
              >
                Learn more
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <LinkButton href={localHref(country, '/products/')} variant="outline" arrow>
            See all 48 products
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
