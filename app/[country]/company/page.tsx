import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CountryCards } from '@/components/blocks/company/CountryCards';
import { PhotoCards } from '@/components/blocks/company/PhotoCards';
import { TrustPanel } from '@/components/blocks/company/TrustPanel';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { HeroPhotos } from '@/components/blocks/shared/HeroPhotos';
import { IndustryShowcase } from '@/components/blocks/company/IndustryShowcase';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Bot,
  Boxes,
  Wrench,
  PhoneCall,
  SearchCheck,
  ListChecks,
  Hammer,
  TrendingUp,
} from 'lucide-react';
import { PageHero } from '@/components/blocks/company/PageHero';
import { PeopleGrid } from '@/components/blocks/company/People';
import { NewsCards } from '@/components/blocks/company/NewsCards';
import {
  Banner,
  bannerButton,
  Explore,
  Section,
  Timeline,
} from '@/components/blocks/company/Blocks';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { ScalMascot } from '@/components/ui/ScalMascot';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationJsonLd } from '@/lib/schema/organization';
import { ABOUT, COMPANY_PAGES } from '@/lib/site/company-content';
import {
  ABOUT_MORE_FAQ,
  ABOUT_OFFER,
  ABOUT_PRINCIPLES,
  ABOUT_STORY,
  INDUSTRY_PHOTO_ALT,
} from '@/lib/site/company-details';
import { COMPANY, LEADERS, NEWSROOM_LIVE, newsFor } from '@/lib/site/company-facts';
import { getOpenRoles } from '@/lib/site/roles';
import {
  HUB_LINK,
  INDUSTRIES,
  PRODUCT_COUNT,
  aiOf,
  industryPath,
  productPath,
  saasOf,
  verticalPath,
} from '@/lib/site/catalog';
import { verticalLabel } from '@/lib/site/vertical-labels';
import { SITE } from '@/lib/site/config';
import { privacyRegime } from '@/lib/site/legal-content';
import { CTA } from '@/lib/site/navigation';
import { countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

export const revalidate = 3600;

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.about;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
  });
}

const inline = 'font-bold text-brand-700 underline underline-offset-4';

export default async function AboutPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const regime = privacyRegime(country);
  const roles = (await getOpenRoles(country)).length;
  const news = newsFor(country).slice(0, 3);
  const leaders = LEADERS.slice(0, 4);
  const founded = COMPANY.foundingYear
    ? `Scalric was founded in ${COMPANY.foundingYear}${
        COMPANY.founders.length > 0 ? ` by ${COMPANY.founders.join(' and ')}` : ''
      }.`
    : null;
  const stats = [
    { value: INDUSTRIES.length, label: 'industries served' },
    { value: PRODUCT_COUNT, label: 'SaaS and AI-native products' },
  ];
  const numbers = [...ABOUT.facts];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE.url}${countryPath(country, COMPANY_PAGES.about.path)}`,
    name: COMPANY_PAGES.about.seoTitle,
    mainEntity: organizationJsonLd(),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        country={country}
        page="about"
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.title}
        highlight={ABOUT.highlight}
        intro={ABOUT.intro}
        visual={
          <HeroPhotos
            photos={[
              {
                src: '/images/services-team.webp',
                alt: 'A team working at computers in an office',
              },
              {
                src: '/images/services/consultancy.webp',
                alt: 'A small group planning around a table and a whiteboard',
              },
              {
                src: '/images/art/city-network.webp',
                alt: 'A city seen from above with lines of light joining its streets',
              },
            ]}
            facts={['Service businesses', 'SaaS and AI', 'Four countries']}
          />
        }
      >
        <dl className="mb-6 grid max-w-lg grid-cols-2 divide-x divide-line rounded-xl border border-line bg-white">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end p-4 sm:px-6">
              <dt className="text-sm font-bold leading-snug text-ink-700">{stat.label}</dt>
              <dd className="text-4xl font-extrabold text-brand-700">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={L('/products/')} arrow>
            Explore our products
          </LinkButton>
          <LinkButton href={L(CTA.expert.href)} variant="outline-brand">
            {CTA.expert.label}
          </LinkButton>
        </div>
      </PageHero>

      <Section
        id="what-we-do"
        surface
        eyebrow="What we do"
        title="SaaS, AI and"
        highlight="custom software"
        intro="Products for six industries, and services when you need something of your own."
      >
        <PhotoCards country={country} items={ABOUT_OFFER} icons={[Boxes, Bot, Wrench]} />
        <div className="mb-6 mt-14 lg:mb-8 lg:mt-20">
          <h3 className="text-2xl font-extrabold text-ink-950 lg:text-3xl">Industries we serve</h3>
          <p className="mt-2 text-ink-700">
            Choose an industry to see its business types and all of its products.
          </p>
        </div>
        <IndustryShowcase
          industries={INDUSTRIES.map((i) => {
            const products = (list: typeof i.products) =>
              list.map((p) => ({ label: p.name, href: L(productPath(i, p)) }));
            return {
              slug: i.slug,
              shortName: i.shortName,
              name: i.name,
              icon: i.icon,
              promise: i.promise,
              image: `/images/industries/${i.slug}.webp`,
              imageAlt: INDUSTRY_PHOTO_ALT[i.slug] ?? '',
              hub: {
                label: HUB_LINK[i.slug] ?? `Explore ${i.shortName}`,
                href: L(industryPath(i)),
              },
              verticals: i.verticals.map((v) => ({
                label: verticalLabel(country, v.slug, v.name),
                href: L(verticalPath(i, v)),
              })),
              saas: products(saasOf(i)),
              ai: products(aiOf(i)),
            };
          })}
        />
      </Section>

      <Section
        id="story"
        eyebrow="Our story"
        title={ABOUT_STORY.title}
        highlight={ABOUT_STORY.highlight}
        intro={ABOUT_STORY.intro}
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={ABOUT_STORY.image}
                alt={ABOUT_STORY.imageAlt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-6 text-xl font-bold leading-snug text-ink-950">{SITE.tagline}</p>
            <ol className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {ABOUT_STORY.points.map((point, i) => (
                <li
                  key={point}
                  className="flex items-start gap-4 border-b border-line py-3.5 leading-snug text-ink-900"
                >
                  <span
                    aria-hidden
                    className="w-6 shrink-0 text-sm font-extrabold tabular-nums text-brand-600"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {point}
                </li>
              ))}
            </ol>
          </div>
          <div className="border-t border-line">
            {founded && (
              <p className="border-b border-line py-4 font-bold text-ink-950">{founded}</p>
            )}
            {ABOUT_STORY.sections.map((part) => (
              <div key={part.title} className="border-b border-line py-6">
                <h3 className="text-xl font-bold leading-snug text-ink-950">{part.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{part.text}</p>
                {part.link && (
                  <a
                    href={part.link.href.startsWith('#') ? part.link.href : L(part.link.href)}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8 transition-colors hover:text-brand-700"
                  >
                    {part.link.label}
                    <ArrowRight aria-hidden className="size-4 text-brand-600" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <FeatureCarousel
        id="principles"
        eyebrow="Principles"
        title="How we operate,"
        highlight="with examples"
        intro="Four rules shape our SaaS and AI products. Each one comes with an example you can check."
        noun="Principle"
        items={ABOUT_PRINCIPLES.map((p) => ({
          ...p,
          link: p.link && { ...p.link, href: L(p.link.href) },
        }))}
      />

      <section
        id="numbers"
        aria-labelledby="numbers-h2"
        className="scroll-mt-32 bg-white py-12 lg:py-16"
      >
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                <span aria-hidden className="h-0.5 w-8 bg-brand-600" />
                At a glance
              </p>
              <h2
                id="numbers-h2"
                className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
              >
                Scalric in numbers
              </h2>
              <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-line">
                {numbers.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={`flex flex-col-reverse gap-1 p-5 sm:p-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line' : ''}`}
                  >
                    <dt className="font-semibold text-ink-700">{fact.label}</dt>
                    <dd className="text-4xl font-bold leading-none tracking-tight text-ink-950">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src="/images/services/consultancy.webp"
                alt="A team planning a project around a table and a flip chart"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <Section
        id="how-we-work"
        eyebrow="How we work"
        title="From first call"
        highlight="to working software"
        intro="Five clear steps for custom software and AI consultancy, each with a result you can see."
      >
        <Timeline
          steps={ABOUT.process}
          icons={[PhoneCall, SearchCheck, ListChecks, Hammer, TrendingUp]}
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <LinkButton href={L(CTA.expert.href)} arrow>
            {CTA.expert.label}
          </LinkButton>
          <LinkButton href={L('/services/')} variant="outline-brand">
            See our services
          </LinkButton>
        </div>
      </Section>

      <Section
        id="where"
        surface
        eyebrow="Where we work"
        title="Countries"
        highlight="we serve"
        intro="Each country site has its own spelling, currency, privacy information and contact page."
      >
        <CountryCards country={country} />
      </Section>

      {leaders.length > 0 && (
        <Section id="leaders" eyebrow="Leadership" title="Who is" highlight="accountable">
          <PeopleGrid country={country} people={leaders} />
          <div className="mt-8 flex justify-center">
            <LinkButton href={L(COMPANY_PAGES.leadership.path)} arrow>
              Meet the leadership team
            </LinkButton>
          </div>
        </Section>
      )}

      <TrustPanel country={country} law={regime.law} />

      {NEWSROOM_LIVE && (
        <Section id="news" surface eyebrow="Latest news" title="From the" highlight="newsroom">
          <NewsCards country={country} items={news} />
          <div className="mt-8 flex justify-center">
            <LinkButton href={L(COMPANY_PAGES.newsroom.path)} variant="outline-brand" arrow>
              All news
            </LinkButton>
          </div>
        </Section>
      )}

      <Section id="join" surface eyebrow="Careers" title="Build your career" highlight="at Scalric">
        <Banner
          character={<ScalMascot className="mascot-float w-44" />}
          title={
            roles > 0 ? `${roles} open role${roles > 1 ? 's' : ''} right now` : 'Build with us'
          }
          text={
            roles > 0
              ? 'See the teams, locations and how our hiring process works.'
              : 'No roles are listed right now. See how we hire and join our talent network.'
          }
        >
          <Link href={L(COMPANY_PAGES.careers.path)} className={bannerButton}>
            Careers at Scalric
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </Banner>
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Common questions"
        title="About Scalric,"
        highlight="answered"
        items={[...ABOUT.faq, ...ABOUT_MORE_FAQ]}
        intro={
          <>
            Want to know who is accountable, or join us? See{' '}
            <Link href={L(COMPANY_PAGES.leadership.path)} className={inline}>
              leadership
            </Link>{' '}
            and{' '}
            <Link href={L(COMPANY_PAGES.careers.path)} className={inline}>
              careers
            </Link>
            .
          </>
        }
        help={{
          title: 'Still have a question?',
          text: 'Tell us what you run and what is slowing you down.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
      <Explore country={country} current="about" />
    </>
  );
}
