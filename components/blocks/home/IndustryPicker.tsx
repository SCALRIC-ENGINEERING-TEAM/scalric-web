import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { IndustryExplorer } from './IndustryExplorer';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  HUB_LINK,
  INDUSTRIES,
  industryPath,
  productPath,
  verticalPath,
  PRODUCT_COUNT,
  VERTICAL_COUNT,
  saasOf,
  aiOf,
} from '@/lib/site/catalog';
import { verticalLabel } from '@/lib/site/vertical-labels';
import { INDUSTRY_PHOTO_ALT } from '@/lib/site/company-details';
import { SITE } from '@/lib/site/config';
import { countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

/** Block 3. Primary routing block: one link per card to the industry hub, plus a link per business type. */
export function IndustryPicker({ country }: { country: CountryCode }) {
  const L = (h: string) => localHref(country, h);
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Industries Scalric serves',
    itemListElement: INDUSTRIES.map((i, n) => ({
      '@type': 'ListItem',
      position: n + 1,
      name: i.name,
      url: `${SITE.url}${countryPath(country, industryPath(i))}`,
    })),
  };
  return (
    <section aria-labelledby="industries-h2" className="relative isolate bg-surface py-12 lg:py-16">
      <SectionWash />
      <JsonLd data={itemList} />
      <Container>
        <SectionHeading
          id="industries-h2"
          eyebrow="Pick your industry"
          title="Software and AI built"
          highlight="for your industry"
          intro="Choose your business type. You will see the products, examples and pricing that fit it."
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              `${INDUSTRIES.length} industries`,
              `${VERTICAL_COUNT} business types`,
              `${PRODUCT_COUNT} products`,
            ].map((fact) => (
              <li key={fact} className="text-sm font-bold text-brand-700">
                {fact}
              </li>
            ))}
          </ul>
        </SectionHeading>

        <IndustryExplorer
          rows={INDUSTRIES.map((i) => {
            return {
              slug: i.slug,
              name: i.name,
              shortName: i.shortName,
              icon: i.icon,
              promise: i.promise,
              count: i.products.length,
              saas: saasOf(i).length,
              ai: aiOf(i).length,
              hubHref: L(industryPath(i)),
              hubLabel: HUB_LINK[i.slug] ?? `Explore ${i.shortName}`,
              image: `/images/industries/${i.slug}.webp`,
              imageAlt: INDUSTRY_PHOTO_ALT[i.slug] ?? '',
              saasItems: saasOf(i).map((p) => ({ label: p.name, href: L(productPath(i, p)) })),
              aiItems: aiOf(i).map((p) => ({ label: p.name, href: L(productPath(i, p)) })),
              chips: i.verticals.map((v) => ({
                label: verticalLabel(country, v.slug, v.name),
                href: L(verticalPath(i, v)),
              })),
            };
          })}
        />

        <p className="mt-8 text-base text-ink-700">
          Not sure which fits?{' '}
          <Link
            href={L('/contact/')}
            className="font-semibold text-brand-700 underline decoration-brand-600/40 underline-offset-4 hover:decoration-brand-600"
          >
            Talk to an expert →
          </Link>
        </p>
      </Container>
    </section>
  );
}
