import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  FileCheck2,
  FileSignature,
  LifeBuoy,
  ShieldCheck,
  Mail,
  MessagesSquare,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EventSteps } from '@/components/blocks/events/EventSteps';
import { PartnersHeroVisual } from '@/components/blocks/partners/PartnersHeroVisual';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import {
  PARTNERS_FAQ,
  PARTNER_PAGES,
  getPartnerPage,
  partnerPath,
} from '@/lib/site/partners-content';

const BENEFIT_ICONS = [ShieldCheck, FileCheck2, LifeBuoy];

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = () => PARTNER_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const page = getPartnerPage(slug);
  if (!isCountryCode(country) || !page) return {};
  return buildMetadata({
    country,
    path: partnerPath(page),
    title: `${page.label}: Scalric Partner Programme`,
    description: page.description,
  });
}

export default async function PartnerPage({ params }: Props) {
  const { country, slug } = await params;
  const page = getPartnerPage(slug);
  if (!isCountryCode(country) || !page) notFound();
  // A full page load, so the contact form picks the topic up from the address.
  const apply = `${localHref(country, '/contact/')}?topic=${page.topic}#message`;

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Partners', path: '/partners/' },
          { name: page.label, path: partnerPath(page) },
        ]}
        eyebrow="Partner programme"
        title={page.title}
        highlight={page.highlight}
        intro={page.intro}
        description={page.description}
        plain
        visual={<PartnersHeroVisual />}
      >
        <div className="mt-7">
          <a
            href={apply}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
          >
            <Mail aria-hidden className="size-4" />
            {page.cta}
          </a>
        </div>
      </CatalogHero>
      <section
        id="benefits"
        aria-labelledby="benefits-h2"
        className="relative isolate scroll-mt-32 bg-white py-14 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                id="benefits-h2"
                align="stack"
                size="md"
                eyebrow="What to expect"
                title="What you can"
                highlight="count on"
                intro="Three commitments from the first message, before anything is agreed."
              />
              <a
                href={apply}
                className="mt-7 inline-flex h-12 items-center gap-2 rounded-lg bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
              >
                <Mail aria-hidden className="size-4" />
                {page.cta}
              </a>
            </div>
            <ol className="space-y-4">
              {page.benefits.map((b, i) => {
                const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length]!;
                return (
                  <li
                    key={b.title}
                    className="flex gap-5 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-600 sm:p-6"
                  >
                    <span
                      aria-hidden
                      className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
                    >
                      <Icon className="size-7" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold text-ink-950">{b.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-ink-700">{b.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </section>
      <Section id="how" surface eyebrow="How it works" title="Three steps," highlight="in writing">
        <EventSteps steps={page.steps} icons={[Mail, MessagesSquare, FileSignature]} />
        <p className="mt-10">
          <a
            href={apply}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8 hover:text-brand-700"
          >
            {page.cta}
            <ArrowRight aria-hidden className="size-4 text-brand-600" />
          </a>
        </p>
      </Section>
      <Section id="other" eyebrow="Other ways" title="Explore more" highlight="partner options">
        <ul className="border-t border-line">
          {PARTNER_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={localHref(country, partnerPath(p))}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-lg font-extrabold text-ink-950 group-hover:text-brand-700">
                    {p.label}
                  </span>
                  <span className="block leading-snug text-ink-700">{p.description}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="Before you"
        highlight="get in touch"
        intro="Cost, terms, contacts and data."
        items={PARTNERS_FAQ}
        help={{
          title: 'Another question?',
          text: 'Ask the team and we will reply by email.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
    </>
  );
}
