import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Boxes,
  Briefcase,
  Handshake,
  Headset,
  Clock,
  MapPin,
  Phone,
  LifeBuoy,
  Mail,
  Newspaper,
  ShieldCheck,
  Wrench,
  ListChecks,
  PenLine,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PageHero } from '@/components/blocks/company/PageHero';
import { PhotoCards } from '@/components/blocks/company/PhotoCards';
import { CONTACT_CARDS } from '@/lib/site/company-visuals';
import { Explore, Section, Timeline } from '@/components/blocks/company/Blocks';
import { ContactForm } from '@/components/forms/ContactForm';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { LinkButton } from '@/components/ui/LinkButton';
import { Container } from '@/components/ui/Container';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationJsonLd } from '@/lib/schema/organization';
import { COMPANY, SUPPORT_LINKS } from '@/lib/site/company-facts';
import { COMPANY_PAGES, CONTACT_PAGE } from '@/lib/site/company-content';
import { CONTACT_MORE_FAQ, HIGHLIGHTS } from '@/lib/site/company-details';
import { CONTACT, SITE } from '@/lib/site/config';
import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.contact;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
  });
}

const MESSAGE_TIPS = [
  'Your type of business and roughly how big it is',
  'The tools you use today and what is going wrong',
  'When you would like it solved',
];

const MAILBOXES = [
  { Icon: Mail, title: 'Products, services and support', email: CONTACT.general },
  { Icon: Briefcase, title: 'Jobs and applications', email: CONTACT.careers },
];

export default async function ContactPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE.url}${countryPath(country, COMPANY_PAGES.contact.path)}`,
    name: COMPANY_PAGES.contact.seoTitle,
    mainEntity: organizationJsonLd(),
  };
  // The visitor's own country first.
  const offices = [...COMPANY.offices].sort(
    (x, y) => Number(y.country === country) - Number(x.country === country),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        country={country}
        page="contact"
        eyebrow={CONTACT_PAGE.eyebrow}
        title={CONTACT_PAGE.title}
        highlight={CONTACT_PAGE.highlight}
        intro={CONTACT_PAGE.intro}
        highlights={HIGHLIGHTS.contact}
        icons={[Boxes, Wrench, Headset, Briefcase]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="#message" arrow>
            Write a message
          </LinkButton>
          <LinkButton href={`mailto:${CONTACT.general}`} variant="outline-brand">
            {CONTACT.general}
          </LinkButton>
        </div>
      </PageHero>

      <Section
        id="topics"
        surface
        eyebrow="How can we help"
        title="Choose what"
        highlight="you need"
        intro="Pick a topic and the form below is set up for it."
      >
        <PhotoCards
          country={country}
          items={CONTACT_CARDS}
          icons={[Boxes, LifeBuoy, Newspaper, Handshake, Briefcase, ShieldCheck]}
        />
      </Section>

      <section
        id="message"
        aria-labelledby="message-h2"
        className="relative isolate scroll-mt-32 bg-white py-14 lg:py-20"
      >
        <SectionWash />
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div>
              <SectionHeading
                id="message-h2"
                align="stack"
                size="md"
                eyebrow="Send a message"
                title="Send us a"
                highlight="message"
                intro="Tell us about your business and what you need. We reply to the email address you give."
              />

              <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                Or email us
              </h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {MAILBOXES.map((m) => (
                  <li key={m.email}>
                    <a href={`mailto:${m.email}`} className="group flex items-center gap-4 py-4">
                      <span
                        aria-hidden
                        className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white"
                      >
                        <m.Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-ink-700">{m.title}</span>
                        <span className="block break-all font-extrabold text-ink-950 group-hover:text-brand-700">
                          {m.email}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden
                        className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                Helpful to include
              </h3>
              <ul className="mt-3 space-y-2.5">
                {MESSAGE_TIPS.map((tip) => (
                  <li key={tip} className="flex gap-3 font-medium text-ink-900">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    {tip}
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
                Country sites
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {COUNTRY_CODES.map((c) => (
                  <li key={c}>
                    <a
                      href={countryPath(c, COMPANY_PAGES.contact.path)}
                      hrefLang={COUNTRIES[c].hreflang}
                      aria-current={c === country ? 'true' : undefined}
                      className={`flex min-h-11 items-center gap-2.5 rounded-full border bg-white py-1.5 pl-2.5 pr-4 text-sm font-bold text-ink-950 transition-colors hover:border-brand-600 ${
                        c === country ? 'border-brand-600 ring-1 ring-brand-600' : 'border-line'
                      }`}
                    >
                      <CountryFlag code={c} />
                      {COUNTRIES[c].name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="self-start rounded-2xl border border-t-4 border-line border-t-brand-600 bg-white shadow-[0_30px_60px_-36px_rgb(17_85_217/0.5)]">
              <div className="border-b border-line px-5 py-5 sm:px-8">
                <p className="text-xl font-extrabold text-ink-950">Your enquiry</p>
                <p className="mt-1 text-sm text-ink-700">All fields are required.</p>
              </div>
              <div className="p-5 sm:p-8">
                <ContactForm country={country} privacyHref={L('/legal/privacy/')} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {offices.length > 0 && (
        <Section id="offices" surface eyebrow="Offices" title="Find us" highlight="near you">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {offices.map((o) => (
              <li
                key={o.address.join()}
                className="rounded-[1.5rem] border border-line bg-white p-6 shadow-card"
              >
                <h3 className="flex items-center gap-3 text-lg font-extrabold">
                  <CountryFlag code={o.country} />
                  {COUNTRIES[o.country].name}
                </h3>
                <address className="mt-4 space-y-3 not-italic">
                  <p className="flex gap-3">
                    <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                    <span>
                      {o.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </p>
                  <p className="flex gap-3">
                    <Phone aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                    <a href={`tel:${o.phone.replace(/[^+\d]/g, '')}`} className="font-bold">
                      {o.phone}
                    </a>
                  </p>
                  <p className="flex gap-3">
                    <Clock aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                    <span>
                      {o.hours} ({o.timeZone})
                    </span>
                  </p>
                </address>
                <a
                  href={o.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center font-bold text-brand-700 underline"
                >
                  Open the map
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {SUPPORT_LINKS.length > 0 && (
        <Section id="support" eyebrow="Support" title="Help" highlight="and system status">
          <ul className="flex flex-wrap justify-center gap-3">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.href}>
                <LinkButton href={L(link.href)} variant="outline-brand" arrow>
                  {link.label}
                </LinkButton>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="next" surface eyebrow="After you send" title="What happens" highlight="next">
        <Timeline steps={CONTACT_PAGE.next} icons={[ListChecks, PenLine, Mail]} />
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Before you write"
        title="Contact questions,"
        highlight="answered"
        items={[...CONTACT_PAGE.faq, ...CONTACT_MORE_FAQ]}
        intro={
          <>
            Reporting a weakness? Read{' '}
            <Link
              href={L(`${COMPANY_PAGES.trust.path}#report`)}
              className="font-bold text-brand-700 underline underline-offset-4"
            >
              how to report it safely
            </Link>
            .
          </>
        }
        help={{
          title: 'Ready to write?',
          text: 'Pick a topic and tell us what is going on.',
          cta: { label: 'Go to the form', href: '#message' },
        }}
      />
      <Explore country={country} current="contact" />
    </>
  );
}
