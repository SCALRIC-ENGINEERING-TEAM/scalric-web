import { Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { FINAL_CTA } from '@/lib/site/home-content';
import { CTA } from '@/lib/site/navigation';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

/** Block 12. Closes the page: demo, trial, and the country's phone number. */
export function FinalCta({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="cta-h2" className="bg-brand-600 py-16 text-white lg:py-20">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-h2" className="text-3xl !text-white sm:text-4xl">
            {FINAL_CTA.title}
          </h2>
          <p className="mt-3 text-lg text-white/85">{FINAL_CTA.text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <LinkButton href={localHref(country, CTA.demo.href)} variant="light" size="lg" arrow>
            {CTA.demo.label}
          </LinkButton>
          <LinkButton href={localHref(country, CTA.trial.href)} variant="outline-light" size="lg">
            {CTA.trial.label}
          </LinkButton>
          <p className="flex items-center gap-2 text-sm font-semibold text-white/90">
            <Phone aria-hidden className="size-4" /> {COUNTRIES[country].phone}
          </p>
        </div>
      </Container>
    </section>
  );
}
