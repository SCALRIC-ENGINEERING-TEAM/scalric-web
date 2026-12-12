import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Send } from 'lucide-react';
import { Explore, Timeline } from '@/components/blocks/company/Blocks';
import { formatDate } from '@/components/blocks/company/NewsCards';
import { Container } from '@/components/ui/Container';
import { SectionWash } from '@/components/ui/SectionHeading';
import { JsonLd } from '@/components/seo/JsonLd';
import { CAREERS, COMPANY_PAGES } from '@/lib/site/company-content';
import type { Role } from '@/lib/site/company-facts';
import { getOpenRoles } from '@/lib/site/roles';
import { CONTACT, SITE } from '@/lib/site/config';
import { COUNTRIES, countryPath, isCountryCode, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

/** Closed roles drop out within the hour: the page returns 404 and its job markup goes with it. */
export const revalidate = 3600;

type Props = { params: Promise<{ country: string; role: string }> };

export const generateStaticParams = async ({ params }: { params: { country: string } }) =>
  isCountryCode(params.country)
    ? (await getOpenRoles(params.country)).map((r) => ({ role: r.slug }))
    : [];

const rolePath = (role: Role) => `${COMPANY_PAGES.careers.path}${role.slug}/`;

async function load(params: Props['params']) {
  const { country, role: slug } = await params;
  if (!isCountryCode(country)) return null;
  const role = (await getOpenRoles(country)).find((r) => r.slug === slug);
  return role ? { country, role } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { country, role } = found;
  const place = role.remote === 'Remote' ? 'Remote' : role.location;
  return buildMetadata({
    country,
    path: rolePath(role),
    title: `${role.title} job in ${place} | ${SITE.name}`,
    description: role.summary.slice(0, 158),
    availableIn: [role.locationCountry],
    canonicalCountry: role.locationCountry,
  });
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SCHEMA_TYPE: Record<Role['type'], string> = {
  'Full time': 'FULL_TIME',
  'Part time': 'PART_TIME',
  Contract: 'CONTRACTOR',
  Internship: 'INTERN',
};

const sections = (role: Role) =>
  [
    { title: 'Responsibilities', items: role.responsibilities },
    { title: 'Requirements', items: role.requirements },
    { title: 'Nice to have', items: role.niceToHave ?? [] },
    { title: 'Benefits', items: role.benefits ?? [] },
  ].filter((s) => s.items.length > 0);

/** Built only from what the page itself shows, so the markup can never disagree with it. */
function jobPosting(role: Role) {
  const country: CountryCode = role.locationCountry;
  const description =
    `<p>${escapeHtml(role.summary)}</p>` +
    sections(role)
      .map(
        (s) =>
          `<p>${s.title}</p><ul>${s.items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`,
      )
      .join('');
  const region = country === 'uk' ? 'GB' : country.toUpperCase();
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: role.title,
    description,
    identifier: { '@type': 'PropertyValue', name: SITE.name, value: role.slug },
    datePosted: role.datePosted,
    validThrough: `${role.validThrough}T23:59:59Z`,
    employmentType: SCHEMA_TYPE[role.type],
    hiringOrganization: {
      '@type': 'Organization',
      name: SITE.name,
      sameAs: SITE.url,
      logo: `${SITE.url}/brand/scalric-wordmark-blue.png`,
    },
    ...(role.remote === 'Remote'
      ? {
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: role.countries.map((code) => ({
            '@type': 'Country',
            name: COUNTRIES[code].name,
          })),
        }
      : {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: role.location,
              addressCountry: region,
            },
          },
        }),
    ...(role.salary && {
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: role.salary.currency,
        value: {
          '@type': 'QuantitativeValue',
          minValue: role.salary.min,
          maxValue: role.salary.max,
          unitText: role.salary.per,
        },
      },
    }),
    directApply: false,
    url: `${SITE.url}${countryPath(country, rolePath(role))}`,
  };
}

export default async function RolePage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { country, role } = found;
  const L = (href: string) => localHref(country, href);
  const apply = `mailto:${CONTACT.careers}?subject=${encodeURIComponent(`Application: ${role.title} (${role.slug})`)}`;
  const money = (value: number) =>
    new Intl.NumberFormat(COUNTRIES[country].locale, {
      style: 'currency',
      currency: role.salary?.currency ?? COUNTRIES[country].currency,
      maximumFractionDigits: 0,
    }).format(value);
  const facts = [
    ['Team', role.team],
    ['Location', role.location],
    ['Type', role.type],
    ['Remote', role.remote],
    ...(role.salary
      ? [
          [
            'Salary',
            `${money(role.salary.min)} to ${money(role.salary.max)} per ${role.salary.per.toLowerCase()}`,
          ],
        ]
      : []),
    ['Posted', formatDate(country, role.datePosted)],
    ['Apply by', formatDate(country, role.validThrough)],
  ];
  const similar = (await getOpenRoles(country)).filter(
    (r) => r.team === role.team && r.slug !== role.slug,
  );
  const applyButton = (
    <a
      href={apply}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 font-bold text-white hover:bg-brand-700"
    >
      Apply for this role <Send aria-hidden className="size-4" />
    </a>
  );

  return (
    <>
      {country === role.locationCountry && <JsonLd data={jobPosting(role)} />}
      <article className="relative isolate bg-white pb-16 pt-8">
        <SectionWash />
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-ink-700">
            <Link
              href={L(COMPANY_PAGES.careers.path)}
              className="font-semibold hover:text-brand-600 hover:underline"
            >
              Careers
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">{role.title}</span>
          </nav>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
                {role.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-700">{role.summary}</p>
              <div className="mt-6">{applyButton}</div>
              {sections(role).map((s) => (
                <section key={s.title} className="mt-10">
                  <h2 className="text-2xl">{s.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-ink-900">
                        <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <aside aria-label="Role details" className="lg:sticky lg:top-28 lg:self-start">
              <dl className="divide-y divide-line overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card">
                {facts.map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-6 px-6 py-3.5">
                    <dt className="font-extrabold text-ink-950">{term}</dt>
                    <dd className="text-right text-ink-700">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 [&>a]:w-full">{applyButton}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                Applying opens your email app. Read the{' '}
                <Link
                  href={L('/legal/privacy/#job-applicants')}
                  className="font-bold text-brand-700 underline"
                >
                  applicant privacy notice
                </Link>
                .
              </p>
            </aside>
          </div>

          <section aria-labelledby="process-h2" className="mt-14">
            <h2 id="process-h2" className="mb-8 text-2xl">
              Hiring process
            </h2>
            <Timeline steps={CAREERS.process} />
          </section>
          <p className="mt-10 rounded-2xl bg-brand-50 p-5 leading-relaxed text-ink-900">
            {CAREERS.equalOpportunity}
          </p>
          <div className="mt-8 flex justify-center">{applyButton}</div>

          {similar.length > 0 && (
            <nav aria-labelledby="similar-h2" className="mt-14">
              <h2 id="similar-h2" className="text-2xl">
                Similar roles
              </h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-3">
                {similar.slice(0, 3).map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={L(rolePath(r))}
                      className="block h-full rounded-2xl border border-line p-5 hover:border-brand-600"
                    >
                      <span className="block font-extrabold text-ink-950">{r.title}</span>
                      <span className="text-sm text-ink-700">
                        {r.location} · {r.type}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </Container>
      </article>
      <Explore country={country} current="careers" />
      {/* Apply stays within reach on phones. */}
      <div className="sticky bottom-0 z-30 border-t border-line bg-white p-3 lg:hidden [&>a]:w-full">
        {applyButton}
      </div>
    </>
  );
}
