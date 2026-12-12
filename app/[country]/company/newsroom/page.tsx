import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Building2,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Mail,
  Mic,
  Phone,
  Rss,
} from 'lucide-react';
import { PageHero } from '@/components/blocks/company/PageHero';
import { Banner, bannerButton, Explore, Section, Tiles } from '@/components/blocks/company/Blocks';
import { NewsList } from '@/components/blocks/company/NewsList';
import { formatDate, newsPath } from '@/components/blocks/company/NewsCards';
import { LinkButton } from '@/components/ui/LinkButton';
import { ScalHelper } from '@/components/ui/ScalMascot';
import { JsonLd } from '@/components/seo/JsonLd';
import { ABOUT, COMPANY_PAGES, NEWSROOM } from '@/lib/site/company-content';
import { BRAND, HIGHLIGHTS, MEDIA_HELP } from '@/lib/site/company-details';
import { COVERAGE, LEADERS, MEDIA_CONTACT, NEWSROOM_LIVE, newsFor } from '@/lib/site/company-facts';
import { INDUSTRIES } from '@/lib/site/catalog';
import { SITE } from '@/lib/site/config';
import { COUNTRIES, COUNTRY_CODES, countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.newsroom;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
    // Kept out of search until there is enough news for the page to be worth finding.
    noindex: !NEWSROOM_LIVE,
  });
}

export default async function NewsroomPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const news = newsFor(country);
  const mediaMail = `mailto:${MEDIA_CONTACT.email}?subject=Media%20enquiry`;
  const feed = L(`${COMPANY_PAGES.newsroom.path}rss.xml`).replace(/\/$/, '');
  const sheet = [
    ['Company name', SITE.name],
    ['Brand line', SITE.tagline],
    ['What we do', 'SaaS and AI-native products, custom software and AI consultancy'],
    ['Industries', INDUSTRIES.map((i) => i.shortName).join(', ')],
    ['Country sites', COUNTRY_CODES.map((c) => COUNTRIES[c].name).join(', ')],
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          url: `${SITE.url}${countryPath(country, COMPANY_PAGES.newsroom.path)}`,
          name: COMPANY_PAGES.newsroom.seoTitle,
          publisher: { '@id': `${SITE.url}/#organization` },
          hasPart: news.map((n) => ({
            '@type': 'NewsArticle',
            headline: n.headline,
            datePublished: n.date,
            url: `${SITE.url}${countryPath(country, newsPath(n))}`,
          })),
        }}
      />
      <PageHero
        country={country}
        page="newsroom"
        eyebrow={NEWSROOM.eyebrow}
        title={NEWSROOM.title}
        highlight={NEWSROOM.highlight}
        intro={NEWSROOM.intro}
        highlights={HIGHLIGHTS.newsroom}
        icons={[Building2, FileText, ImageIcon, Mail]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="#media-contact" arrow>
            Media contact
          </LinkButton>
          <LinkButton href="#newsletter" variant="outline-brand">
            Subscribe by email
          </LinkButton>
          <a
            href={feed}
            type="application/rss+xml"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-brand-600/40 bg-white px-5 font-semibold text-brand-700 hover:border-brand-600 hover:bg-brand-50"
          >
            <Rss aria-hidden className="size-4" /> RSS feed
          </a>
        </div>
      </PageHero>

      <Section
        id="media-contact"
        surface
        eyebrow="For press"
        title="Media"
        highlight="Contact"
        intro="Tell us your publication, topic and deadline."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col rounded-[1.75rem] bg-gradient-to-br from-ink-950 via-[#0b2a6b] to-brand-700 p-6 text-white sm:p-8">
            <p className="text-2xl font-extrabold">{MEDIA_CONTACT.name ?? 'Scalric press desk'}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={mediaMail}
                  className="flex min-h-14 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-4 font-extrabold hover:bg-white/20"
                >
                  <Mail aria-hidden className="size-5 shrink-0" />
                  <span className="break-all">{MEDIA_CONTACT.email}</span>
                </a>
              </li>
              {MEDIA_CONTACT.phone && (
                <li>
                  <a
                    href={`tel:${MEDIA_CONTACT.phone.replace(/[^+\d]/g, '')}`}
                    className="flex min-h-14 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-4 font-extrabold hover:bg-white/20"
                  >
                    <Phone aria-hidden className="size-5 shrink-0" />
                    {MEDIA_CONTACT.phone}
                  </a>
                </li>
              )}
            </ul>
            <p className="mt-auto pt-6 text-sm text-white/85">
              Use “Media enquiry” as the subject so it is read as one.
            </p>
          </div>
          <figure className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-8">
            <figcaption className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
              About Scalric: company description you may quote
            </figcaption>
            <blockquote className="mt-4 border-l-4 border-brand-600 pl-5 text-lg leading-relaxed text-ink-900">
              {NEWSROOM.boilerplate}
            </blockquote>
          </figure>
        </div>
      </Section>

      <Section
        id="announcements"
        eyebrow="Announcements"
        title="Latest news"
        highlight="from Scalric"
        intro="Releases, launches, awards and partner news, newest first."
      >
        {news.length > 0 ? (
          <NewsList
            items={news.map((n) => ({
              href: L(newsPath(n)),
              type: n.type,
              headline: n.headline,
              subhead: n.subhead,
              date: n.date,
              dateLabel: formatDate(country, n.date),
            }))}
          />
        ) : (
          <Banner
            character={<ScalHelper className="w-36" />}
            title="No announcements yet"
            text="Press releases and company news will appear here. For questions in the meantime, email our team."
          >
            <a href={mediaMail} className={bannerButton}>
              <Mail aria-hidden className="size-4" />
              {MEDIA_CONTACT.email}
            </a>
          </Banner>
        )}
      </Section>

      {COVERAGE.length > 0 && (
        <Section id="coverage" surface eyebrow="In the news" title="Coverage" highlight="elsewhere">
          <ul className="grid gap-4 md:grid-cols-2">
            {COVERAGE.map((c) => (
              <li key={c.url}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-card hover:border-brand-600"
                >
                  <span>
                    <span className="block text-sm font-bold text-brand-700">
                      {c.outlet} · <time dateTime={c.date}>{formatDate(country, c.date)}</time>
                    </span>
                    <span className="mt-1 block text-lg font-extrabold leading-snug text-ink-950">
                      {c.title}
                    </span>
                  </span>
                  <ExternalLink aria-hidden className="size-5 shrink-0 text-brand-600" />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section
        id="facts"
        surface
        eyebrow="Fact sheet"
        title="Scalric"
        highlight="at a glance"
        intro={
          <>
            More background is on the{' '}
            <Link
              href={L(COMPANY_PAGES.about.path)}
              className="font-bold text-brand-700 underline underline-offset-4"
            >
              about page
            </Link>
            .
          </>
        }
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <dl className="divide-y divide-line overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card">
            {sheet.map(([term, value]) => (
              <div
                key={term}
                className="grid gap-1 px-6 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-extrabold text-ink-950">{term}</dt>
                <dd className="leading-relaxed text-ink-700">{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line shadow-card">
            {ABOUT.facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col-reverse items-center justify-center bg-white p-5 text-center"
              >
                <dt className="text-sm font-bold text-ink-700">{f.label}</dt>
                <dd className="text-4xl font-extrabold text-brand-700">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        id="media-help"
        eyebrow="For journalists"
        title="How we can help"
        highlight="with your story"
      >
        <Tiles country={country} items={MEDIA_HELP} icons={[Building2, Mic, ImageIcon]} />
      </Section>

      <Section
        id="media-kit"
        surface
        eyebrow="Press kit"
        title="Logos, colours"
        highlight="and usage rules"
        intro="Use the logo as supplied and keep these few rules."
      >
        <ul className="grid gap-5 md:grid-cols-2">
          {NEWSROOM.assets.map((a) => (
            <li
              key={a.file}
              className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card"
            >
              <div
                className={`grid h-48 place-items-center px-10 ${a.dark ? 'bg-ink-950' : 'bg-white'}`}
              >
                <span className="relative block h-14 w-full max-w-64">
                  <Image
                    src={a.file}
                    alt={`Scalric ${a.label.toLowerCase()}`}
                    fill
                    sizes="256px"
                    className="object-contain"
                  />
                </span>
              </div>
              <a
                href={a.file}
                download
                className="flex min-h-14 items-center justify-between gap-4 border-t border-line px-6 font-bold text-brand-700 hover:bg-brand-50"
              >
                Download {a.label.toLowerCase()} ({a.format})
                <Download aria-hidden className="size-4" />
              </a>
            </li>
          ))}
        </ul>
        {LEADERS.length > 0 && (
          <ul className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {LEADERS.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.photo}
                  download
                  className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 font-bold text-brand-700 hover:border-brand-600"
                >
                  Photo of {p.name}
                  <Download aria-hidden className="size-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {BRAND.colours.map((c) => (
            <li
              key={c.hex}
              className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card"
            >
              <span aria-hidden className={`block h-24 ${c.className}`} />
              <p className="px-5 py-3">
                <span className="block font-extrabold text-ink-950">{c.name}</span>
                <span className="block text-sm font-medium text-ink-700">{c.hex}</span>
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {BRAND.rules.map((r) => (
            <li key={r.title} className="bg-white p-5">
              <h3 className="text-base font-extrabold text-ink-950">{r.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Explore country={country} current="newsroom" />
    </>
  );
}
