import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ProductPreview } from '@/components/ui/ProductPreview';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionNav } from '@/components/blocks/catalog/SectionNav';
import { JsonLd } from '@/components/seo/JsonLd';
import { countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import {
  INDUSTRIES,
  industryPath,
  productPath,
  type Industry,
  type Product,
} from '@/lib/site/catalog';
import { CTA, demoHref } from '@/lib/site/navigation';
import { SITE } from '@/lib/site/config';
import { sectionNavFor } from '@/lib/site/section-nav';

export interface Crumb {
  name: string;
  path: string;
}

export const KIND_LABEL = { saas: 'SaaS', ai_native: 'AI-native' } as const;

/** WebPage and breadcrumb data for a page that is not a company page. */
export function pageJsonLd(
  country: CountryCode,
  crumbs: readonly Crumb[],
  name: string,
  description: string,
) {
  const url = `${SITE.url}${countryPath(country, crumbs[crumbs.length - 1]!.path)}`;
  return [
    { '@context': 'https://schema.org', '@type': 'WebPage', url, name, description },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${SITE.url}${countryPath(country, c.path)}`,
      })),
    },
  ];
}

/** Top of a products, industries, services or pricing page: breadcrumb and the page's only H1. */
export function CatalogHero({
  country,
  crumbs,
  eyebrow,
  title,
  highlight,
  intro,
  description,
  visual,
  plain = false,
  children,
}: {
  country: CountryCode;
  crumbs: readonly Crumb[];
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  /** Meta description, reused in the page data. */
  description?: string;
  /** A picture beside the text, such as the product screen. */
  visual?: React.ReactNode;
  /** A flat light background with no artwork, for pages whose picture is a photograph. */
  plain?: boolean;
  children?: React.ReactNode;
}) {
  const L = (href: string) => localHref(country, href);
  const nav = sectionNavFor(crumbs[1]?.path);
  return (
    <section aria-labelledby="page-h1" className="relative bg-white">
      {nav && (
        <SectionNav
          country={country}
          label={`${crumbs[1]!.name} section`}
          items={nav}
          pagePath={crumbs[crumbs.length - 1]!.path}
        />
      )}
      {pageJsonLd(country, crumbs, title, description ?? intro).map((data) => (
        <JsonLd key={String(data['@type'])} data={data} />
      ))}
      <div
        className={`relative isolate overflow-hidden ${plain ? 'border-b border-line bg-surface' : 'bg-[#eaf4ff]'}`}
      >
        {!plain && (
          <div aria-hidden className="absolute inset-0 -z-10">
            <Image
              src="/images/art/orbit.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-white/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:from-30% lg:via-white/70 lg:via-55% lg:to-transparent lg:to-75%" />
          </div>
        )}
        <Container>
          <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-700">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-ink-950">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={L(c.path)} className="hover:text-brand-600 hover:underline">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div
            className={
              visual
                ? 'grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:py-16'
                : 'flex flex-col justify-center py-12 lg:min-h-[24rem] lg:py-16 [&>div]:max-w-2xl'
            }
          >
            <SectionHeading
              id="page-h1"
              as="h1"
              align="stack"
              size="md"
              eyebrow={eyebrow}
              title={title}
              highlight={highlight}
              intro={intro}
            >
              {children}
            </SectionHeading>
            {visual}
          </div>
        </Container>
      </div>
    </section>
  );
}

/** The two buttons every page offers: see it in a demo, or talk to a person. */
export function HeroActions({ country, source }: { country: CountryCode; source: string }) {
  const L = (href: string) => localHref(country, href);
  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <LinkButton href={L(demoHref(source))} size="lg" arrow>
        {CTA.demo.label}
      </LinkButton>
      <LinkButton href={L(CTA.expert.href)} size="lg" variant="outline-brand">
        {CTA.expert.label}
      </LinkButton>
    </div>
  );
}

export function ProductCards({
  country,
  items,
}: {
  country: CountryCode;
  items: readonly { industry: Industry; product: Product }[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ industry, product }) => (
        <li key={`${industry.slug}/${product.slug}`}>
          <Link
            href={localHref(country, productPath(industry, product))}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-600"
          >
            <span
              aria-hidden
              className="relative -mx-1 -mt-1 mb-4 block aspect-[8/5] overflow-hidden rounded-xl bg-surface"
            >
              <ProductPreview slug={product.slug} industry={industry.icon} />
            </span>
            <span className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-700">
                {KIND_LABEL[product.kind]}
              </span>
              {product.flagship && (
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-700">
                  Flagship
                </span>
              )}
            </span>
            <span className="mt-4 text-lg font-extrabold leading-snug text-ink-950">
              {product.name}
            </span>
            <span className="mt-1.5 text-[0.9375rem] leading-snug text-ink-700">
              {product.summary}
            </span>
            <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-brand-700">
              Learn more
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IndustryCards({ country }: { country: CountryCode }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {INDUSTRIES.map((industry) => (
        <li key={industry.slug}>
          <Link
            href={localHref(country, industryPath(industry))}
            className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-600"
          >
            <span
              aria-hidden
              className="relative block size-24 shrink-0 overflow-hidden rounded-xl"
            >
              <Image
                src={`/images/industries/${industry.slug}.webp`}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-extrabold text-ink-950">{industry.name}</span>
              <span className="mt-1 block text-sm leading-snug text-ink-700">
                {industry.promise}
              </span>
              <span className="mt-2 block text-sm font-semibold text-brand-700">
                {industry.products.length} products
              </span>
            </span>
            <ArrowRight aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Closes every catalogue page with the same next step. */
export function CatalogCta({
  country,
  source,
  title = 'See it on your own business',
  text = 'A 30-minute walkthrough, set around how your business runs. No obligation.',
  mode = 'product',
}: {
  country: CountryCode;
  source: string;
  /** Services talk to a team; products book a demo. */
  mode?: 'product' | 'services';
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-h2" className="bg-white pb-14 lg:pb-20">
      <Container>
        <div className="rounded-2xl bg-brand-700 px-6 py-10 text-center text-white sm:px-12 sm:py-12">
          <h2
            id="cta-h2"
            className="mx-auto max-w-2xl text-2xl font-extrabold leading-snug !text-white sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/85">{text}</p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            {mode === 'services' ? (
              <>
                {/* A full page load, so the contact form picks the topic up from the address. */}
                <a
                  href={`${localHref(country, CTA.expert.href)}?topic=services#message`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-ink-950 hover:bg-brand-50"
                >
                  Talk to our team <ArrowRight aria-hidden className="size-4" />
                </a>
                <LinkButton
                  href={localHref(country, '/services/engagement-models/')}
                  variant="outline-light"
                  size="lg"
                >
                  Request a proposal
                </LinkButton>
              </>
            ) : (
              <>
                <LinkButton
                  href={localHref(country, demoHref(source))}
                  variant="light"
                  size="lg"
                  arrow
                >
                  {CTA.demo.label}
                </LinkButton>
                <LinkButton
                  href={localHref(country, CTA.expert.href)}
                  variant="outline-light"
                  size="lg"
                >
                  {CTA.expert.label}
                </LinkButton>
              </>
            )}
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-white/20 pt-5 text-sm font-semibold text-white/85">
            <li className="flex items-center gap-2">
              <UserRound aria-hidden className="size-4" /> A person reads every message
            </li>
            <li className="flex items-center gap-2">
              <Mail aria-hidden className="size-4" /> Reply by email
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck aria-hidden className="size-4" /> No obligation
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
