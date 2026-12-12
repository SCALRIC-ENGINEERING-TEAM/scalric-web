import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Mail } from 'lucide-react';
import { Explore } from '@/components/blocks/company/Blocks';
import { formatDate, newsPath } from '@/components/blocks/company/NewsCards';
import { Container } from '@/components/ui/Container';
import { SectionWash } from '@/components/ui/SectionHeading';
import { JsonLd } from '@/components/seo/JsonLd';
import { COMPANY_PAGES, NEWSROOM } from '@/lib/site/company-content';
import { MEDIA_CONTACT, newsFor } from '@/lib/site/company-facts';
import { SITE } from '@/lib/site/config';
import { countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = ({ params }: { params: { country: string } }) =>
  isCountryCode(params.country) ? newsFor(params.country).map((n) => ({ slug: n.slug })) : [];

async function load(params: Props['params']) {
  const { country, slug } = await params;
  if (!isCountryCode(country)) return null;
  const item = newsFor(country).find((n) => n.slug === slug);
  return item ? { country, item } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { country, item } = found;
  return buildMetadata({
    country,
    path: newsPath(item),
    title: `${item.headline} | ${SITE.name}`,
    description: item.subhead.slice(0, 158),
    availableIn: item.countries,
    type: 'article',
  });
}

export default async function NewsArticlePage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { country, item } = found;
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: item.headline,
          description: item.subhead,
          datePublished: item.date,
          author: { '@type': 'Person', name: item.author },
          publisher: { '@id': `${SITE.url}/#organization` },
          mainEntityOfPage: `${SITE.url}${countryPath(country, newsPath(item))}`,
        }}
      />
      <article className="relative isolate bg-white pb-16 pt-8">
        <SectionWash />
        <Container>
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-700">
              <Link
                href={L(COMPANY_PAGES.newsroom.path)}
                className="font-semibold hover:text-brand-600 hover:underline"
              >
                Newsroom
              </Link>
              <span aria-hidden> / </span>
              <span>{item.type}</span>
            </nav>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
              {item.headline}
            </h1>
            <p className="mt-4 text-xl leading-relaxed text-ink-700">{item.subhead}</p>
            <p className="mt-5 border-y border-line py-3 text-sm font-semibold text-ink-900">
              {item.location} · <time dateTime={item.date}>{formatDate(country, item.date)}</time> ·{' '}
              {item.author}
            </p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-900">
              {item.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              {item.quote && (
                <figure className="border-l-4 border-brand-600 pl-6">
                  <blockquote className="text-xl font-semibold">“{item.quote.text}”</blockquote>
                  <figcaption className="mt-2 text-base text-ink-700">
                    {item.quote.name}, {item.quote.role}
                  </figcaption>
                </figure>
              )}
            </div>

            <section aria-labelledby="boilerplate-h2" className="mt-12 border-t border-line pt-8">
              <h2 id="boilerplate-h2" className="text-xl">
                About {SITE.name}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-700">{NEWSROOM.boilerplate}</p>
            </section>

            <section aria-labelledby="media-h2" className="mt-8 rounded-2xl bg-brand-50 p-6">
              <h2 id="media-h2" className="text-xl">
                Media Contact
              </h2>
              <a
                href={`mailto:${MEDIA_CONTACT.email}`}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
              >
                <Mail aria-hidden className="size-4" />
                {MEDIA_CONTACT.name ? `${MEDIA_CONTACT.name}, ` : ''}
                {MEDIA_CONTACT.email}
              </a>
            </section>

            {item.related.length > 0 && (
              <nav aria-labelledby="related-h2" className="mt-8">
                <h2 id="related-h2" className="text-xl">
                  Related
                </h2>
                <ul className="mt-3 space-y-2">
                  {item.related.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={L(r.href)}
                        className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
                      >
                        {r.label}
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </Container>
      </article>
      <Explore country={country} current="newsroom" />
    </>
  );
}
