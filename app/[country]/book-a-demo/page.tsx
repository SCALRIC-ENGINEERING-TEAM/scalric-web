import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarCheck, Eye, FileText, Users } from 'lucide-react';
import { MobileDemoBar } from '@/components/blocks/demo/MobileDemoBar';
import { PriceAndTrust } from '@/components/blocks/demo/PriceAndTrust';
import { ProductPeek } from '@/components/blocks/demo/ProductPeek';
import { Section, Timeline } from '@/components/blocks/company/Blocks';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { DemoBooking } from '@/components/forms/demo/DemoBooking';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { COUNTRIES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { INDUSTRIES } from '@/lib/site/catalog';
import { SITE } from '@/lib/site/config';
import { DEMO_PAGE } from '@/lib/site/demo-content';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: DEMO_PAGE.path,
    title: DEMO_PAGE.seoTitle,
    description: DEMO_PAGE.description,
  });
}

const BULLET_ICONS = [Eye, Users, FileText];

export default async function BookDemoPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const url = `${SITE.url}${countryPath(country, DEMO_PAGE.path)}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url,
      name: DEMO_PAGE.seoTitle,
      description: DEMO_PAGE.description,
      inLanguage: COUNTRIES[country].locale,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', item: `${SITE.url}${countryPath(country, '/')}` },
        { name: 'Book a demo', item: url },
      ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
    },
  ];

  return (
    <>
      {jsonLd.map((data) => (
        <JsonLd key={data['@type']} data={data} />
      ))}

      <section aria-labelledby="demo-h1" className="relative isolate bg-white pb-14 lg:pb-20">
        <SectionWash />
        <Container>
          <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-700">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={L('/')} className="hover:text-brand-600 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-ink-950">
                Book a demo
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:pt-12">
            <div className="lg:col-start-1">
              <SectionHeading
                id="demo-h1"
                as="h1"
                align="stack"
                size="md"
                eyebrow={DEMO_PAGE.eyebrow}
                title={DEMO_PAGE.title}
                highlight={DEMO_PAGE.highlight}
                intro={DEMO_PAGE.intro}
              />
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {DEMO_PAGE.bullets.map((bullet, i) => {
                  const Icon = BULLET_ICONS[i]!;
                  return (
                    <li key={bullet.title} className="flex gap-4 py-4">
                      <span
                        aria-hidden
                        className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
                      >
                        <Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block font-extrabold text-ink-950">{bullet.title}</span>
                        <span className="block leading-snug text-ink-700">{bullet.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div
                id="book"
                className="scroll-mt-28 lg:[@media(min-height:920px)]:sticky lg:[@media(min-height:920px)]:top-24"
              >
                <DemoBooking
                  country={country}
                  privacyHref={L('/legal/privacy/')}
                  thanksHref={L(DEMO_PAGE.thanksPath)}
                />
              </div>
            </div>

            <div className="lg:col-start-1">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                See it before you book
              </h2>
              <p className="mt-2 text-ink-700">
                Choose your industry for a look at what the walkthrough covers.
              </p>
              <div className="mt-5">
                <ProductPeek />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        id="next"
        surface
        eyebrow="What happens next"
        title="Three steps,"
        highlight="no surprises"
        intro="You know what the call involves before you give us any time."
      >
        <Timeline steps={DEMO_PAGE.steps} icons={[CalendarCheck, Eye, FileText]} />
      </Section>

      <Section
        id="industries"
        eyebrow="Who it is for"
        title="Choose your"
        highlight="industry"
        intro="The form is set up for your choice, and so is the walkthrough."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <li key={industry.slug}>
              {/* A full page load, so the form picks the industry up from the address. */}
              <a
                href={`${L(DEMO_PAGE.path)}?industry=${industry.slug}&src=demo-industries#book`}
                className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-600"
              >
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white"
                >
                  <IndustryIcon name={industry.icon} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink-950">
                    Book a demo for {industry.shortName}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-ink-700">
                    {industry.verticals.map((v) => v.name).join(', ')}
                  </span>
                </span>
                <ArrowRight aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="before"
        surface
        eyebrow="Before you book"
        title="Clear on price"
        highlight="and on your data"
        intro="How you pay, what happens to your details and what to do if you are not ready yet."
      >
        <PriceAndTrust country={country} />
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Demo questions"
        title="Before you"
        highlight="book"
        intro="Short answers about the call, pricing and your data."
        items={DEMO_PAGE.faq}
        help={{
          title: 'Ready to see it?',
          text: 'Give your details and choose a time.',
          cta: { label: 'Go to the form', href: '#book' },
        }}
      />
      <MobileDemoBar target="book" />
    </>
  );
}
