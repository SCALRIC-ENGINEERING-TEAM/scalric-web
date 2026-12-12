import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { FOOTER_COLUMNS } from '@/lib/site/navigation';
import { LEGAL_SLUGS } from '@/lib/site/legal-content';
import { Container } from '@/components/ui/Container';

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/sitemap/',
    title: 'Sitemap: Every Page on the Scalric Website',
    description:
      'A plain list of the main pages on the Scalric website: products, industries, services, insights and company, plus legal pages and each country site.',
  });
}

const LEGAL_LABEL: Record<string, string> = {
  privacy: 'Privacy policy',
  terms: 'Website terms',
  cookies: 'Cookie policy',
  accessibility: 'Accessibility statement',
};

export default async function SitemapPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const link = 'text-ink-700 hover:text-brand-600 hover:underline';

  return (
    <div className="bg-white pb-20 pt-10 sm:pt-14">
      <Container>
        <nav aria-label="Breadcrumb" className="text-sm text-ink-700">
          <ol className="flex items-center gap-2">
            <li>
              <Link href={L('/')} className="hover:text-brand-600 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-semibold text-ink-950">
              Sitemap
            </li>
          </ol>
        </nav>
        <h1 className="mt-6 text-4xl sm:text-5xl">Sitemap</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-700">
          Every main section of the Scalric website in one place.
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {FOOTER_COLUMNS.map((col) => (
            <section key={col.title} aria-labelledby={`sm-${col.title}`}>
              <h2 id={`sm-${col.title}`} className="text-lg">
                {col.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={L(l.href)} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section aria-labelledby="sm-legal">
            <h2 id="sm-legal" className="text-lg">
              Legal
            </h2>
            <ul className="mt-3 space-y-2">
              {LEGAL_SLUGS.map((s) => (
                <li key={s}>
                  <Link href={L(`/legal/${s}/`)} className={link}>
                    {LEGAL_LABEL[s]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="sm-countries">
            <h2 id="sm-countries" className="text-lg">
              Country sites
            </h2>
            <ul className="mt-3 space-y-2">
              {COUNTRY_CODES.map((c) => (
                <li key={c}>
                  <Link
                    href={countryPath(c, '/')}
                    hrefLang={COUNTRIES[c].hreflang}
                    className={link}
                  >
                    {COUNTRIES[c].name} ({COUNTRIES[c].currency})
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </div>
  );
}
