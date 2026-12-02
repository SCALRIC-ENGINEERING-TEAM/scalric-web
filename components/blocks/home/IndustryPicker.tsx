import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { INDUSTRIES, industryPath, verticalPath } from '@/lib/site/catalog';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 3. Primary routing block: the industry name is the anchor text to its hub. */
export function IndustryPicker({ country }: { country: CountryCode }) {
  const L = (h: string) => localHref(country, h);
  return (
    <section aria-labelledby="industries-h2" className="bg-surface py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="industries-h2"
          eyebrow="Pick your industry"
          title="Software and AI for the way your business really runs"
          intro="Choose your business type. You will see the products, examples and pricing that fit it."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <li
              key={i.slug}
              className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <IndustryIcon name={i.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-xl">
                <Link
                  href={L(industryPath(i))}
                  className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700"
                >
                  {i.name}
                </Link>
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-500">{i.promise}</p>
              <ul className="relative z-10 mt-5 space-y-1 border-t border-line pt-4">
                {i.verticals.map((v) => (
                  <li key={v.slug}>
                    <Link
                      href={L(verticalPath(i, v))}
                      className="inline-block py-0.5 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {v.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <span
                aria-hidden
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink-950"
              >
                Explore {i.shortName.split(' ')[0]}{' '}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
