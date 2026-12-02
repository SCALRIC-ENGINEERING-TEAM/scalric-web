import { FileText, LayoutTemplate, PenLine } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { FLAGSHIP } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const ICONS = [FileText, LayoutTemplate, PenLine];

/**
 * Block 5. Flagship: AI Scribe.
 * TODO(content): add the 10 module names from the product team. They are not in any
 * source document, so none are invented here.
 */
export function Flagship({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="scribe-h2" className="bg-ink-900 py-20 text-white lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-100">{FLAGSHIP.eyebrow}</p>
          <h2 id="scribe-h2" className="text-3xl !text-white sm:text-4xl">
            {FLAGSHIP.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{FLAGSHIP.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <LinkButton href={localHref(country, FLAGSHIP.cta.href)} variant="light" size="lg" arrow>
              {FLAGSHIP.cta.label}
            </LinkButton>
            <LinkButton href={localHref(country, FLAGSHIP.secondary.href)} variant="text" arrow className="!text-white hover:!text-brand-100">
              {FLAGSHIP.secondary.label}
            </LinkButton>
          </div>
        </div>
        <ul className="grid gap-4">
          {FLAGSHIP.benefits.map((b, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <li key={b.title} className="flex gap-4 rounded-xl border border-white/15 bg-white/5 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-100">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg !text-white">{b.title}</h3>
                  <p className="mt-1 text-white/75">{b.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
