import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KindBadge } from '@/components/ui/KindBadge';
import { PRODUCT_TYPES } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 4. Explains the SaaS vs AI-native model once, in three lines each. */
export function ProductTypes({ country }: { country: CountryCode }) {
  const cards = [
    { kind: 'saas' as const, data: PRODUCT_TYPES.saas },
    { kind: 'ai_native' as const, data: PRODUCT_TYPES.ai },
  ];
  return (
    <section aria-labelledby="types-h2" className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="types-h2"
          title={PRODUCT_TYPES.heading}
          intro={PRODUCT_TYPES.intro}
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {cards.map(({ kind, data }) => (
            <article
              key={kind}
              className="flex flex-col rounded-2xl border border-line p-8 shadow-sm"
            >
              <KindBadge kind={kind} />
              <h3 className="mt-4 text-2xl">{data.title}</h3>
              <ul className="mt-5 flex-1 space-y-3">
                {data.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-700">
                    <Check
                      aria-hidden
                      className={`mt-0.5 size-5 shrink-0 ${kind === 'saas' ? 'text-saas' : 'text-ai'}`}
                    />
                    {p}
                  </li>
                ))}
              </ul>
              <LinkButton
                href={localHref(country, data.cta.href)}
                variant="outline"
                arrow
                className="mt-8 self-start"
              >
                {data.cta.label}
              </LinkButton>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
