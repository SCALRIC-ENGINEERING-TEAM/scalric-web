import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { INDUSTRIES, industryPath, productPath, verticalPath } from '@/lib/site/catalog';
import { MAIN_NAV, SERVICES_ADVISE, SERVICES_BUILD, CTA } from '@/lib/site/navigation';
import { insightsIndex } from './insights-index';
import type { SearchItem } from './match';

/** Everything on the country site that the header search can find. */
export function siteIndex(country: CountryCode): SearchItem[] {
  const L = (href: string) => localHref(country, href);
  const items: SearchItem[] = [];

  for (const industry of INDUSTRIES) {
    for (const p of industry.products) {
      items.push({
        id: `p:${industry.slug}:${p.slug}`,
        type: 'product',
        title: p.name,
        excerpt: p.summary,
        href: L(productPath(industry, p)),
        tag: industry.shortName,
        keywords: `${industry.name} ${p.kind === 'saas' ? 'SaaS software' : 'AI-native AI'}`,
      });
    }
    items.push({
      id: `i:${industry.slug}`,
      type: 'industry',
      title: industry.name,
      excerpt: industry.promise,
      href: L(industryPath(industry)),
      tag: 'Industry',
      keywords: industry.verticals.map((v) => v.name).join(' '),
    });
    for (const v of industry.verticals) {
      items.push({
        id: `v:${industry.slug}:${v.slug}`,
        type: 'industry',
        title: v.name,
        excerpt: v.blurb,
        href: L(verticalPath(industry, v)),
        tag: industry.shortName,
        keywords: industry.name,
      });
    }
  }

  for (const s of [...SERVICES_BUILD, ...SERVICES_ADVISE]) {
    items.push({
      id: `s:${s.href}`,
      type: 'service',
      title: s.label,
      excerpt: s.description ?? '',
      href: L(s.href),
      tag: 'Services',
      keywords: 'service consultancy custom development',
    });
  }

  const pages = [
    ...MAIN_NAV.flatMap((n) =>
      n.menu.type === 'columns' ? n.menu.columns.flatMap((c) => c.links) : [],
    ),
    { label: 'Pricing', href: '/pricing/', description: 'Plans for SaaS and AI-native products' },
    {
      label: CTA.demo.label,
      href: CTA.demo.href,
      description: 'See the products on your business',
    },
    { label: 'Contact us', href: '/contact/', description: 'Talk to sales or support' },
    { label: 'All products', href: '/products/', description: 'Browse every product' },
    { label: 'All services', href: '/services/', description: 'Build, connect and advise' },
  ];
  for (const page of pages) {
    items.push({
      id: `n:${page.href}`,
      type: 'page',
      title: page.label,
      excerpt: page.description ?? '',
      href: L(page.href),
      tag: 'Page',
      keywords: '',
    });
  }

  const seen = new Set<string>();
  return [...items, ...insightsIndex(country)].filter(
    (item) => !seen.has(item.href) && seen.add(item.href),
  );
}
