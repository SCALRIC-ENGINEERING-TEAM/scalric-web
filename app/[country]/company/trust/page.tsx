import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PanelArt } from '@/components/blocks/shared/PanelArt';
import { notFound } from 'next/navigation';
import {
  Ban,
  Cookie,
  FileCheck,
  KeyRound,
  Lock,
  ShieldCheck,
  ShieldHalf,
  User,
  UserCheck,
  Bot,
  Check,
  Mail,
  FileText,
  Server,
  Database,
  BarChart3,
} from 'lucide-react';
import { PageHero } from '@/components/blocks/company/PageHero';
import { ProgressColumns } from '@/components/blocks/company/ProgressColumns';
import { Explore, Section, Tiles, Timeline } from '@/components/blocks/company/Blocks';
import { LinkButton } from '@/components/ui/LinkButton';
import { COMPANY_PAGES, TRUST } from '@/lib/site/company-content';
import {
  COMPLIANCE_NOTES,
  DATA_TABLE,
  SUBPROCESSORS,
  HIGHLIGHTS,
  SHARED_SECURITY,
  TRUST_MORE_FAQ,
} from '@/lib/site/company-details';
import { CONTACT, LEGAL_UPDATED, SITE } from '@/lib/site/config';
import { privacyRegime } from '@/lib/site/legal-content';
import { DATA_REGIONS } from '@/lib/site/company-facts';
import { JsonLd } from '@/components/seo/JsonLd';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.trust;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
  });
}

const inline = 'font-bold text-brand-700 underline underline-offset-4';

/** Icon and topic for each measure, in the order they are listed. */
const MEASURE_LOOK = [
  { Icon: Lock, topic: 'Security' },
  { Icon: ShieldHalf, topic: 'Browser' },
  { Icon: Cookie, topic: 'Cookies' },
  { Icon: FileCheck, topic: 'Forms' },
  { Icon: Ban, topic: 'Privacy' },
  { Icon: KeyRound, topic: 'Access' },
];

const PROVIDER_ICONS = [Server, Database, Mail, BarChart3];

export default async function TrustPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const regime = privacyRegime(country);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          url: `${SITE.url}${countryPath(country, COMPANY_PAGES.trust.path)}`,
          name: COMPANY_PAGES.trust.seoTitle,
          description: COMPANY_PAGES.trust.description,
          inLanguage: COUNTRIES[country].locale,
          publisher: { '@id': `${SITE.url}/#organization` },
        }}
      />
      <PageHero
        country={country}
        page="trust"
        eyebrow={TRUST.eyebrow}
        title={TRUST.title}
        highlight={TRUST.highlight}
        intro={TRUST.intro}
        highlights={HIGHLIGHTS.trust}
        icons={[Lock, Cookie, Ban, UserCheck]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="#report" arrow>
            Report a vulnerability
          </LinkButton>
          <LinkButton href={L('/legal/privacy/')} variant="outline-brand">
            Privacy policy
          </LinkButton>
        </div>
        <p className="mt-4 text-sm text-ink-700">Last reviewed {LEGAL_UPDATED}</p>
      </PageHero>

      <Section
        id="protection"
        surface
        eyebrow="This website"
        title="How we protect"
        highlight="your visit and your data"
        intro="Measures in place on this website and its forms."
      >
        <ProgressColumns
          country={country}
          columns={3}
          items={TRUST.measures.map((measure, i) => ({ ...measure, ...MEASURE_LOOK[i]! }))}
        />
      </Section>

      <Section
        id="data"
        eyebrow="Your data"
        title="What we handle,"
        highlight="why and for how long"
        intro={
          <>
            A summary of the{' '}
            <Link href={L('/legal/privacy/')} className={inline}>
              privacy policy
            </Link>
            , which is the full and binding text.
          </>
        }
      >
        <div className="overflow-hidden rounded-[1.5rem] border border-line shadow-card">
          <table className="w-full border-collapse text-left">
            <thead className="hidden bg-ink-950 text-white md:table-header-group">
              <tr>
                {DATA_TABLE.columns.map((c) => (
                  <th key={c} scope="col" className="px-6 py-4 text-sm font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block divide-y divide-line md:table-row-group">
              {DATA_TABLE.rows.map((row) => (
                <tr
                  key={row[0]}
                  className="block bg-white p-5 md:table-row md:p-0 md:even:bg-surface"
                >
                  {row.map((cell, i) => (
                    <td
                      key={cell}
                      className={`block leading-relaxed md:table-cell md:px-6 md:py-5 md:align-top ${
                        i === 0 ? 'font-extrabold text-ink-950' : 'mt-2 text-ink-700 md:mt-0'
                      }`}
                    >
                      {i > 0 && (
                        <span className="block text-xs font-bold text-brand-700 md:hidden">
                          {DATA_TABLE.columns[i]}
                        </span>
                      )}
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="countries"
        surface
        eyebrow="By country"
        title="Compliance and"
        highlight="where data is stored"
        intro="What we can stand behind today, country by country. If it is not stated here, ask us."
      >
        <ul className="grid gap-5 md:grid-cols-2">
          {COUNTRY_CODES.map((code) => (
            <li
              key={code}
              className={`flex flex-col rounded-[1.5rem] border bg-white p-6 shadow-card lg:p-7 ${
                code === country ? 'border-[3px] border-brand-600' : 'border-line'
              }`}
            >
              <span className="flex items-center gap-3">
                <CountryFlag code={code} />
                <h3 className="text-xl font-extrabold text-ink-950">{COUNTRIES[code].name}</h3>
              </span>
              <p className="mt-3 font-bold text-brand-700">{COMPLIANCE_NOTES[code].law}</p>
              <p className="mt-2 leading-relaxed text-ink-700">{COMPLIANCE_NOTES[code].note}</p>
              <p className="mt-auto border-t border-dashed border-line pt-4 text-sm leading-relaxed text-ink-900">
                <span className="font-extrabold">Storage region: </span>
                {DATA_REGIONS[code] ??
                  'not published yet. Ask us and we will confirm it in writing.'}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="subprocessors"
        eyebrow="Subprocessors"
        title="Who helps us"
        highlight="handle data"
        intro="The kinds of provider that work for us under contract. Ask us for current names."
      >
        <ProgressColumns
          country={country}
          items={SUBPROCESSORS.map((item, i) => ({
            Icon: PROVIDER_ICONS[i] ?? Server,
            topic: 'Provider',
            title: item.category,
            text: item.purpose,
          }))}
        />
      </Section>

      <Section
        id="privacy"
        surface
        eyebrow={`Privacy in ${COUNTRIES[country].name}`}
        title="Your rights"
        highlight="where you are"
        intro={`For visitors to this country site we follow ${regime.law}.`}
      >
        <div className="relative isolate grid grid-cols-[minmax(0,1fr)] gap-8 overflow-hidden rounded-[2rem] bg-brand-700 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <PanelArt />
          <ul className="divide-y divide-white/15">
            {regime.rights.map((r) => (
              <li key={r} className="flex gap-4 py-3.5 leading-relaxed first:pt-0 last:pb-0">
                <ShieldCheck aria-hidden className="mt-1 size-5 shrink-0 text-[#8fbcff]" />
                {r}
              </li>
            ))}
          </ul>
          <div className="self-center rounded-2xl border border-white/20 bg-white/10 p-6">
            <p className="text-lg font-extrabold">Use your rights</p>
            <p className="mt-2 leading-relaxed text-white/90">
              Email{' '}
              <a
                href={`mailto:${CONTACT.privacy}`}
                className="font-bold underline underline-offset-4"
              >
                {CONTACT.privacy}
              </a>
              . You can also complain to {regime.regulator}.
            </p>
            <div className="mt-5">
              <LinkButton href={L('/legal/privacy/')} variant="light" arrow>
                Read the privacy policy
              </LinkButton>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="ai"
        eyebrow="Responsible AI"
        title="AI that helps,"
        highlight="with people in charge"
        intro="The same pattern across our AI-native products."
      >
        <Timeline steps={TRUST.ai} icons={[Bot, UserCheck, Check]} />
      </Section>

      <Section
        id="shared"
        surface
        eyebrow="Shared responsibility"
        title="Security is"
        highlight="a joint effort"
      >
        <Tiles country={country} items={SHARED_SECURITY} icons={[ShieldCheck, User]} columns={2} />
      </Section>

      <Section
        id="report"
        eyebrow="Security reports"
        title="Found a weakness?"
        highlight="Tell us"
        intro="Reports made in good faith help us protect everyone who uses the site."
      >
        <Timeline steps={TRUST.report} icons={[Mail, FileText, ShieldCheck]} />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href={`mailto:${CONTACT.general}?subject=Security%20report`} arrow>
            Email a security report
          </LinkButton>
          <LinkButton
            href={L(`${COMPANY_PAGES.contact.path}?topic=security#message`)}
            variant="outline-brand"
          >
            Use the contact form
          </LinkButton>
        </div>
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Common questions"
        title="Security questions,"
        highlight="answered"
        items={[...TRUST.faq, ...TRUST_MORE_FAQ]}
        intro={
          <>
            Cookie choices are explained in the{' '}
            <Link href={L('/legal/cookies/')} className={inline}>
              cookie policy
            </Link>
            .
          </>
        }
        help={{
          title: 'A security question?',
          text: 'Ask before you share data. We will tell you what is in place.',
          cta: { label: 'Ask about security', href: '/contact/?topic=security#message' },
        }}
      />
      <Explore country={country} current="trust" />
    </>
  );
}
