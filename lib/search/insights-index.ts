import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { getIndustry } from '@/lib/site/catalog';
import { ARTICLES, GLOSSARY, TOPICS, articlePath, termPath } from '@/lib/site/insights-facts';
import type { SearchItem } from './match';

/** Everything that can be found by searching the insights, with links for the given country site. */
export function insightsIndex(country: CountryCode): SearchItem[] {
  const topicName = (slug: string) => TOPICS.find((t) => t.slug === slug)?.name ?? '';
  return [
    ...ARTICLES.map((a): SearchItem => ({
      id: `a:${a.slug}`,
      type: a.kind === 'report' ? 'report' : a.kind === 'guide' ? 'guide' : 'article',
      title: a.title,
      excerpt: a.excerpt,
      href: localHref(country, articlePath(a)),
      tag: getIndustry(a.industry)?.shortName ?? topicName(a.topic),
      keywords: `${topicName(a.topic)} ${a.industry}`,
    })),
    ...GLOSSARY.map((g): SearchItem => ({
      id: `g:${g.slug}`,
      type: 'term',
      title: g.term,
      excerpt: g.definition.split('. ')[0] + '.',
      href: localHref(country, termPath(g)),
      tag: 'Glossary',
      keywords: g.definition.slice(0, 240),
    })),
  ];
}
