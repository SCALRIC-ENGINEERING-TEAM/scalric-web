import Image from 'next/image';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { SectionNav } from '@/components/blocks/catalog/SectionNav';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { JsonLd } from '@/components/seo/JsonLd';
import { COMPANY_PAGES, companyPagesShown, type CompanyPageKey } from '@/lib/site/company-content';
import type { Highlight } from '@/lib/site/company-details';
import { SITE } from '@/lib/site/config';
import { countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

interface Props {
  country: CountryCode;
  page: CompanyPageKey;
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  /** Buttons or facts under the intro. */
  children?: React.ReactNode;
  /** A real picture beside the text, such as a leader's portrait. Without one the art shows. */
  visual?: React.ReactNode;
  /** Four short facts in a band that closes the hero. */
  highlights?: readonly Highlight[];
  icons?: readonly LucideIcon[];
}

/** Top of every company page: section navigation, breadcrumb, the page's only H1 and its picture. */
export function PageHero({
  country,
  page,
  eyebrow,
  title,
  highlight,
  intro,
  children,
  visual,
  highlights = [],
  icons = [],
}: Props) {
  const L = (href: string) => localHref(country, href);
  const current = COMPANY_PAGES[page];
  const crumbs = [
    { name: 'Home', path: '/' },
    ...(page === 'about' || page === 'careers' || page === 'contact'
      ? []
      : [{ name: 'Company', path: COMPANY_PAGES.about.path }]),
    { name: current.label, path: current.path },
  ];
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE.url}${countryPath(country, c.path)}`,
    })),
  };

  return (
    <section
      aria-labelledby="page-h1"
      className={`relative bg-white ${highlights.length > 0 ? 'pb-12 lg:pb-16' : ''}`}
    >
      <JsonLd data={breadcrumbJsonLd} />
      <SectionNav
        country={country}
        label="Company section"
        items={companyPagesShown(page).map((key) => ({
          label: COMPANY_PAGES[key].label,
          href: COMPANY_PAGES[key].path,
        }))}
        pagePath={current.path}
      />

      <div
        className={`relative isolate overflow-hidden ${visual ? 'border-b border-line bg-surface' : 'bg-[#eaf4ff]'}`}
      >
        {!visual && (
          <div aria-hidden className="absolute inset-0 -z-10">
            <Image
              src="/images/art/orbit.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
            {/* A white wash keeps the words crisp: even on phones, left side only on wide screens. */}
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
                : 'flex flex-col justify-center py-12 lg:min-h-[28rem] lg:py-16 [&>div]:max-w-2xl'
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
          {highlights.length > 0 && <div aria-hidden className="h-10" />}
        </Container>
      </div>

      {highlights.length > 0 && (
        <Container>
          <ul className="relative -mt-10 grid overflow-hidden rounded-[1.75rem] border border-line bg-line shadow-[0_30px_60px_-40px_rgb(17_85_217/0.55)] [gap:1px] sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={h.title} className="flex items-start gap-4 bg-white p-5 lg:p-6">
                  {Icon && (
                    <span
                      aria-hidden
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-600 text-white"
                    >
                      <Icon className="size-5" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-lg font-extrabold leading-tight text-ink-950">
                      {h.title}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink-700">{h.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      )}
    </section>
  );
}
