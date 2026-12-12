import { COUNTRY_CODES, type CountryCode } from '@/lib/countries';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import { LEADERS, NEWSROOM_LIVE, newsFor } from '@/lib/site/company-facts';
import type { Role } from '@/lib/site/company-facts';
import type { ScalricEvent } from '@/lib/site/events-facts';
import { LEGAL_SLUGS } from '@/lib/site/legal-content';
import { DEMO_PAGE } from '@/lib/site/demo-content';
import {
  INDUSTRIES,
  industryPath,
  industryProductsPath,
  productPath,
  verticalPath,
} from '@/lib/site/catalog';
import {
  ARTICLES,
  AUTHORS,
  GLOSSARY,
  REPORTS,
  TOPICS,
  articlePath,
  articlesIn,
  authorPath,
  termPath,
  topicPath,
} from '@/lib/site/insights-facts';
import { EVENT_SECTIONS, eventState, recordings, upcomingEvents } from '@/lib/site/events-facts';
import { PARTNER_PAGES, partnerPath } from '@/lib/site/partners-content';
import { SERVICES, servicePath } from '@/lib/site/services-content';

export interface SitemapPath {
  /** Country-less path. */
  path: string;
  /** Country sites that really have this page. */
  countries: CountryCode[];
  lastModified?: string;
}

/** Only pages that exist and may be indexed. Add a template here when it is built. */
export function sitemapPaths(
  country: CountryCode,
  roles: readonly Role[] = [],
  events: readonly ScalricEvent[] = [],
): SitemapPath[] {
  const everywhere = (path: string): SitemapPath => ({ path, countries: COUNTRY_CODES });
  return [
    everywhere('/'),
    everywhere(DEMO_PAGE.path),
    everywhere('/pricing/'),
    everywhere('/start-a-trial/'),
    everywhere('/partners/'),
    ...PARTNER_PAGES.map((p) => everywhere(partnerPath(p))),
    everywhere('/insights/'),
    everywhere('/insights/glossary/'),
    ...GLOSSARY.map((g) => everywhere(termPath(g))),
    everywhere('/insights/newsletter/'),
    everywhere('/insights/how-we-write/'),
    ...(REPORTS.length > 0 ? [everywhere('/insights/reports/')] : []),
    ...TOPICS.filter((t) => articlesIn(t.slug).length > 0).map((t) => everywhere(topicPath(t))),
    ...AUTHORS.map((a) => everywhere(authorPath(a))),
    ...ARTICLES.map((a) => ({
      path: articlePath(a),
      countries: COUNTRY_CODES,
      lastModified: a.updated,
    })),
    ...(upcomingEvents(undefined, new Date(), events).length +
      recordings(undefined, new Date(), events).length >
    0
      ? [everywhere('/events/')]
      : []),
    ...(events.length > 0
      ? (Object.keys(EVENT_SECTIONS) as (keyof typeof EVENT_SECTIONS)[])
          .filter((k) =>
            k === 'on-demand'
              ? recordings(undefined, new Date(), events).length > 0
              : upcomingEvents(undefined, new Date(), events).length > 0,
          )
          .map((k) => everywhere(`/events/${k}/`))
      : []),
    ...events
      .filter((e) => eventState(e) !== 'past')
      .map((e) => ({
        path: `/events/${e.slug}/`,
        countries: e.countries ?? COUNTRY_CODES,
        lastModified: e.start.slice(0, 10),
      })),
    everywhere('/products/'),
    everywhere('/industries/'),
    everywhere('/services/'),
    everywhere('/services/process/'),
    everywhere('/services/engagement-models/'),
    ...SERVICES.map((s) => everywhere(servicePath(s))),
    ...INDUSTRIES.flatMap((i) => [
      everywhere(industryProductsPath(i)),
      everywhere(industryPath(i)),
      ...i.products.map((p) => everywhere(productPath(i, p))),
      ...i.verticals.map((v) => everywhere(verticalPath(i, v))),
    ]),
    everywhere(COMPANY_PAGES.about.path),
    ...(LEADERS.length > 0
      ? [
          everywhere(COMPANY_PAGES.leadership.path),
          ...LEADERS.map((p) => everywhere(`${COMPANY_PAGES.leadership.path}${p.slug}/`)),
        ]
      : []),
    ...(NEWSROOM_LIVE
      ? [
          everywhere(COMPANY_PAGES.newsroom.path),
          ...newsFor(country).map((n) => ({
            path: `${COMPANY_PAGES.newsroom.path}${n.slug}/`,
            countries: n.countries ?? COUNTRY_CODES,
            lastModified: n.date,
          })),
        ]
      : []),
    everywhere(COMPANY_PAGES.careers.path),
    ...roles
      .filter((r) => r.locationCountry === country)
      .map((r) => ({
        path: `${COMPANY_PAGES.careers.path}${r.slug}/`,
        countries: [r.locationCountry],
        lastModified: r.datePosted,
      })),
    everywhere(COMPANY_PAGES.contact.path),
    everywhere(COMPANY_PAGES.trust.path),
    ...LEGAL_SLUGS.map((slug) => everywhere(`/legal/${slug}/`)),
    everywhere('/sitemap/'),
  ];
}
