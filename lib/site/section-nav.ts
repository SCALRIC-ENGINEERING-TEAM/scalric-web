import { EVENT_SECTIONS } from '@/lib/site/events-facts';
import { INDUSTRIES, industryPath, industryProductsPath } from '@/lib/site/catalog';
import { PARTNER_PAGES, partnerPath } from '@/lib/site/partners-content';

export interface SectionNavItem {
  label: string;
  /** Country-less path. */
  href: string;
}

/**
 * The row of links under the header for each part of the site, keyed by the section's own path.
 * A page picks its row from the second breadcrumb, so a new page in a section gets it for free.
 */
const SECTION_NAVS: Record<string, SectionNavItem[]> = {
  '/products/': [
    { label: 'All products', href: '/products/' },
    ...INDUSTRIES.map((i) => ({ label: i.shortName, href: industryProductsPath(i) })),
  ],
  '/industries/': [
    { label: 'All industries', href: '/industries/' },
    ...INDUSTRIES.map((i) => ({ label: i.shortName, href: industryPath(i) })),
  ],
  '/services/': [
    { label: 'All services', href: '/services/' },
    { label: 'Our process', href: '/services/process/' },
    { label: 'Engagement models', href: '/services/engagement-models/' },
    { label: 'Case studies', href: '/services/case-studies/' },
  ],
  '/insights/': [
    { label: 'All insights', href: '/insights/' },
    { label: 'Reports', href: '/insights/reports/' },
    { label: 'Case studies', href: '/insights/case-studies/' },
    { label: 'Glossary', href: '/insights/glossary/' },
    { label: 'Newsletter', href: '/insights/newsletter/' },
  ],
  '/partners/': [
    { label: 'All partners', href: '/partners/' },
    ...PARTNER_PAGES.map((p) => ({ label: p.label, href: partnerPath(p) })),
  ],
  '/events/': [
    { label: 'All events', href: '/events/' },
    ...Object.entries(EVENT_SECTIONS).map(([key, value]) => ({
      label: value.label,
      href: `/events/${key}/`,
    })),
  ],
};

export const sectionNavFor = (sectionPath: string | undefined) =>
  sectionPath ? SECTION_NAVS[sectionPath] : undefined;

/** The link for the page being shown: the longest one that starts the page's path. */
export function currentNavHref(items: readonly SectionNavItem[], pagePath: string) {
  return [...items]
    .sort((a, b) => b.href.length - a.href.length)
    .find((item) => pagePath.startsWith(item.href))?.href;
}
