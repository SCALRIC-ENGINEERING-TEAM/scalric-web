import { ArrowUp } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionNav } from '@/components/blocks/catalog/SectionNav';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COUNTRIES, COUNTRY_CODES, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { CONTACT, LEGAL_UPDATED } from '@/lib/site/config';
import { COOKIE_TABLE, LEGAL_SLUGS, legalDoc } from '@/lib/site/legal-content';
import { Container } from '@/components/ui/Container';
import { CookieSettingsLink } from '@/components/layout/CookieSettingsLink';

type Props = { params: Promise<{ country: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  COUNTRY_CODES.flatMap((country) => LEGAL_SLUGS.map((slug) => ({ country, slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  if (!isCountryCode(country)) return {};
  const doc = legalDoc(slug, country);
  if (!doc) return {};
  return buildMetadata({
    country,
    path: `/legal/${slug}/`,
    title: doc.seoTitle,
    description: doc.description,
  });
}

const LEGAL_NAV: Record<string, string> = {
  privacy: 'Privacy policy',
  terms: 'Website terms',
  cookies: 'Cookie policy',
  accessibility: 'Accessibility',
};

const CONTACT_FOR: Record<string, keyof typeof CONTACT> = {
  privacy: 'privacy',
  terms: 'legal',
  cookies: 'privacy',
  accessibility: 'accessibility',
};

export default async function LegalPage({ params }: Props) {
  const { country, slug } = await params;
  if (!isCountryCode(country)) notFound();
  const doc = legalDoc(slug, country);
  if (!doc) notFound();
  const L = (href: string) => localHref(country, href);

  const email = CONTACT[CONTACT_FOR[slug] ?? 'general'];
  const facts = [
    { label: 'Last updated', value: LEGAL_UPDATED },
    { label: 'Applies to', value: `The ${COUNTRIES[country].name} site` },
    { label: 'Sections', value: `${doc.sections.length}` },
    { label: 'Questions', value: email, href: `mailto:${email}` },
  ];

  return (
    <article id="top">
      <SectionNav
        country={country}
        label="Legal pages"
        items={LEGAL_SLUGS.map((s) => ({ label: LEGAL_NAV[s]!, href: `/legal/${s}/` }))}
        pagePath={`/legal/${slug}/`}
      />
      <header className="border-b border-line bg-surface">
        <Container>
          <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-700">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={L('/')} className="hover:text-brand-600 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-ink-950">
                {doc.h1}
              </li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 lg:py-14">
            <SectionHeading
              as="h1"
              align="stack"
              size="md"
              eyebrow="Legal"
              title={doc.h1}
              intro={doc.intro}
            />
          </div>
          <dl className="grid grid-cols-2 overflow-hidden rounded-t-xl border border-b-0 border-line bg-white lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`p-4 sm:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l' : ''}`}
              >
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-500">
                  {f.label}
                </dt>
                <dd className="mt-1 break-words font-bold text-ink-950">
                  {f.href ? (
                    <a href={f.href} className="text-brand-700 hover:underline">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                On this page
              </p>
              <ol className="mt-3 border-t border-line text-sm">
                {doc.sections.map((sec, i) => (
                  <li key={sec.id} className="border-b border-line">
                    <a
                      href={`#${sec.id}`}
                      className="flex gap-3 py-2.5 text-ink-700 transition-colors hover:text-brand-700"
                    >
                      <span
                        aria-hidden
                        className="w-5 shrink-0 font-bold tabular-nums text-ink-500"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="max-w-3xl">
            {slug === 'cookies' && (
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
                <div>
                  <p className="font-bold text-ink-950">Change your cookie choices</p>
                  <p className="mt-1 text-sm text-ink-700">
                    Open the panel to turn analytics and marketing on or off.
                  </p>
                </div>
                <CookieSettingsLink
                  label="Open cookie settings"
                  className="inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700"
                />
              </div>
            )}

            <div className="divide-y divide-line">
              {doc.sections.map((sec, i) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28 py-9 first:pt-0">
                  <p className="text-sm font-extrabold tabular-nums text-brand-600">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold leading-tight text-ink-950">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs?.map((p) => (
                    <p key={p} className="mt-3 text-[1.0625rem] leading-relaxed text-ink-700">
                      {p}
                    </p>
                  ))}
                  {sec.items && (
                    <ul className="mt-4 border-t border-line">
                      {sec.items.map((item) => (
                        <li
                          key={item}
                          className="border-b border-line py-3 text-[1.0625rem] leading-relaxed text-ink-700"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div className="mt-5 overflow-x-auto rounded-xl border border-line">
                      <table className="w-full min-w-[44rem] text-left text-sm">
                        <caption className="sr-only">{sec.table.caption}</caption>
                        <thead className="bg-surface text-ink-950">
                          <tr>
                            {sec.table.head.map((h) => (
                              <th key={h} scope="col" className="px-4 py-3 font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line align-top text-ink-700">
                          {sec.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, i) =>
                                i === 0 ? (
                                  <th
                                    key={cell}
                                    scope="row"
                                    className="px-4 py-3 font-bold text-ink-950"
                                  >
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={cell} className="px-4 py-3">
                                    {cell}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {slug === 'cookies' && sec.id === 'list' && (
                    <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                      <table className="w-full min-w-[40rem] text-left text-sm">
                        <caption className="sr-only">Cookies used on this website</caption>
                        <thead className="bg-surface text-ink-950">
                          <tr>
                            <th scope="col" className="px-4 py-3 font-bold">
                              Name
                            </th>
                            <th scope="col" className="px-4 py-3 font-bold">
                              What it does
                            </th>
                            <th scope="col" className="px-4 py-3 font-bold">
                              Type
                            </th>
                            <th scope="col" className="px-4 py-3 font-bold">
                              Lasts
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line text-ink-700">
                          {COOKIE_TABLE.map((c) => (
                            <tr key={c.name}>
                              <th
                                scope="row"
                                className="px-4 py-3 font-mono text-xs font-semibold text-ink-950"
                              >
                                {c.name}
                              </th>
                              <td className="px-4 py-3">{c.purpose}</td>
                              <td className="px-4 py-3">{c.category}</td>
                              <td className="px-4 py-3">{c.duration}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
              <div>
                <p className="font-bold text-ink-950">Questions about this page?</p>
                <p className="mt-1 text-sm text-ink-700">
                  Write to{' '}
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold text-brand-700 hover:underline"
                  >
                    {email}
                  </a>{' '}
                  and a person will reply.
                </p>
              </div>
              <a
                href="#top"
                className="inline-flex min-h-11 items-center gap-2 font-bold text-ink-950 hover:text-brand-700"
              >
                Back to top <ArrowUp aria-hidden className="size-4 text-brand-600" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
