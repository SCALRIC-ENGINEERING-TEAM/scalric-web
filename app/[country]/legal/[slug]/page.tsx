import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COUNTRY_CODES, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { LEGAL_UPDATED } from '@/lib/site/config';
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

export default async function LegalPage({ params }: Props) {
  const { country, slug } = await params;
  if (!isCountryCode(country)) notFound();
  const doc = legalDoc(slug, country);
  if (!doc) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <article className="bg-white pb-20 pt-10 sm:pt-14">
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
              {doc.h1}
            </li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl">{doc.h1}</h1>
          <p className="mt-3 text-sm font-medium text-ink-700">Last updated {LEGAL_UPDATED}</p>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">{doc.intro}</p>
        </header>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start lg:pt-1.5">
            <nav aria-label="On this page">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-700">
                On this page
              </p>
              <ol className="mt-3 space-y-2 border-l border-ink-200 text-sm">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-ink-700 hover:border-brand-600 hover:text-brand-600"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <nav aria-label="Legal pages" className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-700">Legal</p>
              <ul className="mt-3 space-y-2 border-l border-ink-200 text-sm">
                {LEGAL_SLUGS.map((s) => (
                  <li key={s}>
                    <Link
                      href={L(`/legal/${s}/`)}
                      aria-current={s === slug ? 'page' : undefined}
                      className={
                        s === slug
                          ? '-ml-px block border-l-2 border-brand-600 py-0.5 pl-4 font-bold text-brand-700'
                          : '-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-ink-700 hover:border-brand-600 hover:text-brand-600'
                      }
                    >
                      {LEGAL_NAV[s]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="max-w-3xl space-y-12">
            {slug === 'cookies' && (
              <div className="rounded-2xl border border-brand-600/20 bg-brand-50 p-5">
                <p className="font-bold text-ink-950">Change your cookie choices</p>
                <p className="mt-1 text-sm text-ink-700">
                  Open the panel to turn analytics and marketing on or off.
                </p>
                <CookieSettingsLink
                  label="Open cookie settings"
                  className="mt-3 inline-flex rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
                />
              </div>
            )}

            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-2xl leading-tight">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-ink-700">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-4 space-y-3 text-ink-700">
                    {s.items.map((i) => (
                      <li key={i} className="flex gap-3.5 leading-relaxed">
                        <span
                          aria-hidden
                          className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-ink-500/70"
                        />
                        <span className="min-w-0">{i}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {slug === 'cookies' && s.id === 'list' && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-ink-200">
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
                      <tbody className="divide-y divide-ink-200 text-ink-700">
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
        </div>
      </Container>
    </article>
  );
}
