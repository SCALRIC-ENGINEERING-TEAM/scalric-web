import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { Container } from '@/components/ui/Container';
import { FeaturedShowcase } from './FeaturedShowcase';
import { LinkButton } from '@/components/ui/LinkButton';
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
  const all = { href: localHref(country, '/products/'), label: 'See all 48 products' };
  return (
    <section aria-labelledby="featured-h2" className="relative isolate bg-surface py-14 lg:py-20">
      <SectionWash />
      <Container>
        <SectionHeading
          id="featured-h2"
          size="md"
          eyebrow="Where most teams start"
          title="One product per industry"
          highlight="that pays for itself first"
          intro="Start with the product that fixes your most expensive problem. Add the rest when you are ready."
        >
          <div className="hidden lg:block">
            <LinkButton href={all.href} size="lg" arrow>
              {all.label}
            </LinkButton>
          </div>
        </SectionHeading>

        <div className="mt-12 lg:mt-14">
          <FeaturedShowcase
            items={cards.map(({ industry, product, outcome }) => ({
              slug: product.slug,
              name: product.name,
              industry: industry.shortName,
              kind: product.kind === 'ai_native' ? 'AI-native' : 'SaaS',
              outcome,
              href: localHref(country, productPath(industry, product)),
              image: `/images/featured/${product.slug}.webp`,
            }))}
          />
        </div>

        <p className="mt-5 text-center text-xs text-ink-500">Photos are illustrative.</p>
        <div className="mt-6 lg:hidden">
          <LinkButton href={all.href} size="lg" arrow className="w-full sm:w-auto">
            {all.label}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
