import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { ArticleTracker } from '@/components/blocks/insights/ArticleTracker';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/LinkButton';
import { countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { SITE } from '@/lib/site/config';
import {
  ARTICLES,
  articlePath,
  authorPath,
  getAuthor,
  getTopic,
  topicPath,
  type Article,
} from '@/lib/site/insights-facts';
import { demoHref } from '@/lib/site/navigation';

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

/** The one article template, used for guides, articles, checklists and reports. */
export function ArticleView({ country, article }: { country: CountryCode; article: Article }) {
  const L = (href: string) => localHref(country, href);
  const topic = getTopic(article.topic)!;
  const author = getAuthor(article.author)!;
  const url = `${SITE.url}${countryPath(country, articlePath(article))}`;
  const related = article.related
    .map((slug) => ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a))
    .slice(0, 3);

  return (
    <>
      <ArticleTracker article={article.slug} topic={article.topic} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.published,
          dateModified: article.updated,
          image: `${SITE.url}${article.image}`,
          url,
          mainEntityOfPage: url,
          author: {
            '@type': 'Person',
            name: author.name,
            url: `${SITE.url}${countryPath(country, authorPath(author))}`,
          },
          publisher: { '@id': `${SITE.url}/#organization` },
        }}
      />
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          ...(article.kind === 'report'
            ? [{ name: 'Reports', path: '/insights/reports/' }]
            : [{ name: topic.name, path: topicPath(topic) }]),
          { name: article.title, path: articlePath(article) },
        ]}
        eyebrow={`${topic.name} · ${article.readTime}`}
        title={article.title}
        highlight=""
        intro={article.excerpt}
        description={article.excerpt}
        plain
        visual={
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white">
            <Image
              src={article.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        }
      >
        <p className="mt-5 text-sm text-ink-700">
          By{' '}
          <Link href={L(authorPath(author))} className="font-bold text-brand-700 hover:underline">
            {author.name}
          </Link>
          , {author.role}. Published{' '}
          <time dateTime={article.published}>{date.format(new Date(article.published))}</time>
          {article.updated !== article.published && (
            <>
              . Updated{' '}
              <time dateTime={article.updated}>{date.format(new Date(article.updated))}</time>
            </>
          )}
          .
          {article.reviewedBy && (
            <>
              {' '}
              Reviewed by {article.reviewedBy.name}, {article.reviewedBy.role},{' '}
              {date.format(new Date(article.reviewedBy.date))}.
            </>
          )}
        </p>
      </CatalogHero>

      <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:px-6 xl:grid-cols-[14rem_minmax(0,44rem)] xl:justify-center xl:px-8">
        <aside className="xl:sticky xl:top-28 xl:self-start">
          <details
            className="rounded-xl border border-line bg-white p-4 xl:border-0 xl:bg-transparent xl:p-0"
            open
          >
            <summary className="cursor-pointer text-sm font-extrabold uppercase tracking-[0.12em] text-brand-700 xl:cursor-default">
              In this article
            </summary>
            <ol className="mt-3 space-y-2 text-sm">
              {article.body.map((part) => (
                <li key={part.id}>
                  <a
                    href={`#${part.id}`}
                    data-insight="toc"
                    className="text-ink-700 hover:text-brand-700 hover:underline"
                  >
                    {part.heading}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm">
              <Link href={L(topicPath(topic))} className="font-bold text-brand-700 hover:underline">
                More on {topic.name.toLowerCase()}
              </Link>
            </p>
          </details>
        </aside>

        <article className="min-w-0 text-lg leading-[1.65] text-ink-900">
          <p className="rounded-xl bg-brand-50 p-5 font-semibold text-ink-950">{article.answer}</p>
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={1280}
            height={720}
            sizes="(min-width:1280px) 704px, 90vw"
            priority
            className="mt-8 aspect-video w-full rounded-xl object-cover"
          />
          {article.body.map((part) => (
            <section key={part.id} id={part.id} className="mt-10 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-ink-950 sm:text-3xl">{part.heading}</h2>
              <div className="mt-3 space-y-4">
                {part.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              {part.inPractice && (
                <aside className="mt-5 rounded-xl border-l-4 border-brand-600 bg-surface p-5">
                  <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-700">
                    In practice
                  </p>
                  <p className="mt-1">{part.inPractice}</p>
                </aside>
              )}
              {part.cta && (
                <p className="mt-5">
                  <Link
                    href={L(part.cta.href)}
                    data-insight="inline"
                    className="inline-flex items-center gap-2 font-bold text-brand-700 hover:underline"
                  >
                    {part.cta.label} <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </p>
              )}
            </section>
          ))}

          {article.sources && article.sources.length > 0 && (
            <section className="mt-10" aria-labelledby="sources-h2">
              <h2 id="sources-h2" className="text-xl font-extrabold text-ink-950">
                Sources
              </h2>
              <ul className="mt-3 space-y-1.5 text-base">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-700 underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section
            className="mt-12 rounded-xl border border-line bg-white p-6"
            aria-labelledby="author-h2"
          >
            <h2
              id="author-h2"
              className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-700"
            >
              About the author
            </h2>
            <p className="mt-2 text-xl font-extrabold text-ink-950">
              <Link href={L(authorPath(author))} className="hover:underline">
                {author.name}
              </Link>
            </p>
            <p className="text-base text-ink-700">{author.role}</p>
            <p className="mt-2 text-base">{author.bio}</p>
          </section>

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-h2">
              <h2 id="related-h2" className="text-xl font-extrabold text-ink-950">
                Related reading
              </h2>
              <ul className="mt-3 space-y-2 text-base">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={L(articlePath(r))}
                      className="font-bold text-brand-700 hover:underline"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={L(topicPath(topic))}
                    className="font-bold text-brand-700 hover:underline"
                  >
                    The full guide: {topic.pillar}
                  </Link>
                </li>
              </ul>
            </section>
          )}

          <div className="mt-12 flex flex-wrap gap-3">
            <LinkButton
              href={L(demoHref(`insight-${article.slug}`))}
              data-insight="end"
              size="lg"
              arrow
            >
              Book a demo
            </LinkButton>
            <LinkButton
              href={L('/insights/newsletter/')}
              data-insight="end-newsletter"
              size="lg"
              variant="outline-brand"
            >
              Get the newsletter
            </LinkButton>
          </div>
        </article>
      </div>

      {article.faq.length > 0 && (
        <FaqBlock
          country={country}
          eyebrow="Questions"
          title="Common"
          highlight="questions"
          intro="Short answers to what readers ask."
          items={article.faq}
          help={{
            title: 'Have another question?',
            text: 'Send it to our team and we reply by email.',
            cta: { label: 'Contact us', href: '/contact/' },
          }}
        />
      )}
    </>
  );
}
