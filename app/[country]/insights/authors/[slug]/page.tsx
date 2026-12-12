import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { ArticleCards } from '@/components/blocks/hub/ArticleCards';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkedInIcon } from '@/components/ui/SocialIcons';
import { countryPath, isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { SITE } from '@/lib/site/config';
import { ARTICLES, AUTHORS, articlePath, authorPath, getAuthor } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = () => AUTHORS.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const author = getAuthor(slug);
  if (!isCountryCode(country) || !author) return {};
  return buildMetadata({
    country,
    path: authorPath(author),
    title: `${author.name}, ${author.role} | Scalric Insights`,
    description: author.bio.slice(0, 155),
  });
}

export default async function AuthorPage({ params }: Props) {
  const { country, slug } = await params;
  const author = getAuthor(slug);
  if (!isCountryCode(country) || !author) notFound();
  const pieces = ARTICLES.filter((a) => a.author === author.slug);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': author.team ? 'Organization' : 'Person',
          name: author.name,
          ...(!author.team && { jobTitle: author.role }),
          description: author.bio,
          url: `${SITE.url}${countryPath(country, authorPath(author))}`,
          image: `${SITE.url}${author.photo}`,
          [author.team ? 'parentOrganization' : 'worksFor']: {
            '@id': `${SITE.url}/#organization`,
          },
          ...(author.linkedin && { sameAs: [author.linkedin] }),
        }}
      />
      <CatalogHero
        country={country}
        plain
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: author.name, path: authorPath(author) },
        ]}
        eyebrow={author.role}
        title={author.name}
        highlight=""
        intro={author.bio}
        description={author.bio}
        visual={
          <span className="relative mx-auto block aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src={author.photo}
              alt={`${author.name}, ${author.role} at Scalric`}
              fill
              priority
              sizes="320px"
              className="object-cover"
            />
          </span>
        }
      >
        {author.linkedin && (
          <a
            href={author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700"
          >
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
        )}
      </CatalogHero>
      {pieces.length > 0 && (
        <Section id="writing" surface eyebrow="Writing" title="Articles by" highlight={author.name}>
          <ArticleCards
            country={country}
            items={pieces.map((a) => ({
              href: articlePath(a),
              title: a.title,
              excerpt: a.excerpt,
              industry: 'Insights',
              readTime: a.readTime,
              image: a.image,
            }))}
          />
        </Section>
      )}
    </>
  );
}
