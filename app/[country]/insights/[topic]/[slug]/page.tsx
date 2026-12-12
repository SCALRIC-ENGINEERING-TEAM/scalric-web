import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/blocks/insights/ArticleView';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { ARTICLES, articlePath, findArticle } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string; topic: string; slug: string }> };

export const generateStaticParams = () =>
  ARTICLES.filter((a) => a.kind !== 'report').map((a) => ({ topic: a.topic, slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, topic, slug } = await params;
  const article = findArticle(topic, slug);
  if (!isCountryCode(country) || !article) return {};
  return buildMetadata({
    country,
    path: articlePath(article),
    title: article.title,
    description: article.excerpt,
    type: 'article',
  });
}

export default async function ArticlePage({ params }: Props) {
  const { country, topic, slug } = await params;
  const article = findArticle(topic, slug);
  if (!isCountryCode(country) || !article) notFound();
  return <ArticleView country={country} article={article} />;
}
