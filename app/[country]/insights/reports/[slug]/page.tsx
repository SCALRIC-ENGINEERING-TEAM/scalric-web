import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/blocks/insights/ArticleView';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { REPORTS, articlePath, findReport } from '@/lib/site/insights-facts';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = () => REPORTS.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const report = findReport(slug);
  if (!isCountryCode(country) || !report) return {};
  return buildMetadata({
    country,
    path: articlePath(report),
    title: report.title,
    description: report.excerpt,
    type: 'article',
  });
}

export default async function ReportPage({ params }: Props) {
  const { country, slug } = await params;
  const report = findReport(slug);
  if (!isCountryCode(country) || !report) notFound();
  return <ArticleView country={country} article={report} />;
}
