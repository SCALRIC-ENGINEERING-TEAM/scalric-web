import type { Metadata } from 'next';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { ArticleCards } from '@/components/blocks/hub/ArticleCards';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { getIndustry } from '@/lib/site/catalog';
import { ARTICLES, articlePath } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string; n: string }> };

const PAGE_SIZE = 9;
const sorted = () => [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
const pageCount = () => Math.ceil(ARTICLES.length / PAGE_SIZE);

export const generateStaticParams = () =>
  Array.from({ length: Math.max(0, pageCount() - 1) }, (_, i) => ({ n: String(i + 2) }));

const pageNumber = (n: string) => (/^[2-9]\d{0,2}$/.test(n) ? Number(n) : null);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, n } = await params;
  const page = pageNumber(n);
  if (!isCountryCode(country) || !page || page > pageCount()) return {};
  return buildMetadata({
    country,
    path: `/insights/page/${page}/`,
    title: `Insights, page ${page} | Scalric`,
    description: `Older Scalric guides and articles, page ${page}.`,
  });
}

export default async function InsightsPagePage({ params }: Props) {
  const { country, n } = await params;
  const page = pageNumber(n);
  if (!isCountryCode(country) || !page || page > pageCount()) notFound();
  const items = sorted().slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: `Page ${page}`, path: `/insights/page/${page}/` },
        ]}
        eyebrow="Insights"
        title={`Older articles, page ${page}`}
        highlight=""
        intro="Earlier guides and articles from the Scalric team."
      />
      <Section id="list" surface eyebrow="Archive" title="More to" highlight="read">
        <ArticleCards
          country={country}
          items={items.map((a) => ({
            href: articlePath(a),
            title: a.title,
            excerpt: a.excerpt,
            industry: getIndustry(a.industry)?.shortName ?? a.industry,
            readTime: a.readTime,
            image: a.image,
          }))}
        />
        <nav aria-label="Pages" className="mt-8 flex gap-6 font-bold text-brand-700">
          <Link
            href={L(page === 2 ? '/insights/' : `/insights/page/${page - 1}/`)}
            className="hover:underline"
          >
            Newer
          </Link>
          {page < pageCount() && (
            <Link href={L(`/insights/page/${page + 1}/`)} className="hover:underline">
              Older
            </Link>
          )}
        </nav>
      </Section>
    </>
  );
}
