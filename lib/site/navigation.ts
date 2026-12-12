import { INSIGHT_TYPES, TOPICS, topicPath } from './insights-facts';
import { SERVICES, servicePath, type Service } from './services-content';
import { INDUSTRIES, industryPath } from './catalog';
import { NEWSROOM_LIVE } from './company-facts';

/**
 * Single source for the header mega-menus, mobile drawer and footer.
 * Change a link here and it changes everywhere. Every menu follows one system:
 * one-line column headers, a name plus a grey one-line description per row,
 * an optional featured card and a bottom action bar.
 */
export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
export interface NavColumn {
  title: string;
  links: NavLink[];
}
export type NavMenu =
  | { type: 'products' }
  | { type: 'industries' }
  | {
      type: 'columns';
      /** One or two sentences for the menu's first column. */
      intro: string;
      columns: NavColumn[];
      /** Bottom action bar: equal cells, always shown. */
      bar: NavLink[];
      /** Replaces "Featured reads" in the right-hand zone. */
      featured?: 'careers';
    };

export interface NavItem {
  id: string;
  label: string;
  href: string;
  menu: NavMenu;
}

export const CTA = {
  demo: { label: 'Book a demo', href: '/book-a-demo/' },
  trial: { label: 'Start a trial', href: '/start-a-trial/' },
  pricing: { label: 'See pricing', href: '/pricing/' },
  expert: { label: 'Talk to an expert', href: '/contact/' },
  contact: { label: 'Contact us', href: '/contact/' },
} as const;

/** Every Book a demo button says where it sits, so each booking can be traced to it. */
export const demoHref = (source: string) => `${CTA.demo.href}?src=${source}`;

const serviceLink = (s: Service): NavLink => ({
  label: s.label,
  href: servicePath(s),
  description: s.navLine,
});
export const SERVICES_BUILD: NavLink[] = SERVICES.filter((s) => s.group === 'build').map(
  serviceLink,
);
export const SERVICES_ADVISE: NavLink[] = SERVICES.filter((s) => s.group === 'help').map(
  serviceLink,
);

/** Listed only once there is enough news to show. */
const NEWSROOM_LINK: NavLink[] = NEWSROOM_LIVE
  ? [{ label: 'Newsroom', href: '/company/newsroom/', description: 'Press releases and news' }]
  : [];

/** Shared bar link used by menus that end with a demo action. */
const BAR_DEMO: NavLink = { label: CTA.demo.label, href: CTA.demo.href };

export const MAIN_NAV: NavItem[] = [
  { id: 'products', label: 'Products', href: '/products/', menu: { type: 'products' } },
  { id: 'industries', label: 'Industries', href: '/industries/', menu: { type: 'industries' } },
  {
    id: 'services',
    label: 'Services',
    href: '/services/',
    menu: {
      type: 'columns',
      intro: 'Engineering, AI, design and support from one team.',
      columns: [
        { title: 'What we build', links: SERVICES_BUILD },
        { title: 'How we help', links: SERVICES_ADVISE },
      ],
      bar: [
        { label: 'All services', href: '/services/' },
        { label: 'Our process', href: '/services/process/' },
        { label: 'Engagement models', href: '/services/engagement-models/' },
        { label: 'Case studies', href: '/services/case-studies/' },
      ],
    },
  },
  {
    id: 'partners',
    label: 'Partners',
    href: '/partners/',
    menu: {
      type: 'columns',
      intro: 'Integrate with Scalric, or sell and refer our products.',
      columns: [
        {
          title: 'Partner programme',
          links: [
            {
              label: 'Technology partners',
              href: '/partners/technology-partners/',
              description: 'Integrate with Scalric and reach our customers',
            },
            {
              label: 'Integrations',
              href: '/partners/integrations/',
              description: 'Tools and systems that connect to Scalric',
            },
            {
              label: 'Reseller and referral',
              href: '/partners/reseller-referral/',
              description: 'Sell or refer Scalric products and earn',
            },
            {
              label: 'Become a partner',
              href: '/partners/become-a-partner/',
              description: 'Apply to join the partner programme',
            },
          ],
        },
      ],
      bar: [
        { label: 'Partner overview', href: '/partners/' },
        { label: 'Become a partner', href: '/partners/become-a-partner/' },
      ],
    },
  },
  {
    id: 'insights',
    label: 'Insights',
    href: '/insights/',
    menu: {
      type: 'columns',
      intro: 'Guides, reports and plain-English explanations for owners.',
      columns: [
        {
          title: 'Browse by topic',
          links: TOPICS.map((t) => ({
            label: t.name,
            href: topicPath(t),
            description: t.intro,
          })),
        },
        {
          title: 'Browse by type',
          links: INSIGHT_TYPES.map((t) => ({
            label: t.label,
            href: t.href,
            description: t.text,
          })),
        },
      ],
      bar: [
        { label: 'All insights', href: '/insights/' },
        { label: 'Subscribe to the newsletter', href: '/insights/newsletter/' },
      ],
    },
  },
  {
    id: 'events',
    label: 'Events',
    href: '/events/',
    menu: {
      type: 'columns',
      intro: 'Live sessions and recordings about running your business.',
      columns: [
        {
          title: 'Join us',
          links: [
            {
              label: 'Upcoming events',
              href: '/events/',
              description: 'Webinars, meetups and conferences',
            },
            {
              label: 'Webinars',
              href: '/events/webinars/',
              description: 'Live sessions with product and industry experts',
            },
            {
              label: 'Watch on demand',
              href: '/events/on-demand/',
              description: 'Recordings of sessions you missed',
            },
          ],
        },
      ],
      bar: [
        { label: 'All events', href: '/events/' },
        { label: CTA.expert.label, href: CTA.expert.href },
      ],
    },
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company/',
    menu: {
      type: 'columns',
      intro: 'Who we are, how we protect data and how to reach us.',
      featured: 'careers',
      columns: [
        {
          title: 'Scalric',
          links: [
            {
              label: 'About Scalric',
              href: '/company/',
              description: 'Who we are and what we do',
            },
            {
              label: 'Leadership',
              href: '/company/leadership/',
              description: 'Who is accountable at Scalric',
            },
            ...NEWSROOM_LINK,
          ],
        },
        {
          title: 'Connect',
          links: [
            {
              label: 'Careers',
              href: '/careers/',
              description: 'Open roles, culture, how we hire',
            },
            { label: 'Contact', href: '/contact/', description: 'Sales, support and media' },
            {
              label: 'Trust and security',
              href: '/company/trust/',
              description: 'Privacy, security and compliance',
            },
          ],
        },
      ],
      bar: [{ label: 'About Scalric', href: '/company/' }, BAR_DEMO],
    },
  },
];

/** Products menu bottom bar: four equal cells. */
export const PRODUCTS_BAR: NavLink[] = [
  { label: 'All products', href: '/products/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Compare plans', href: '/pricing/#compare' },
  BAR_DEMO,
];

/** Footer columns. Industries are generated from the catalogue so they never drift. */
export const FOOTER_COLUMNS: NavColumn[] = [
  {
    title: 'Products',
    links: [
      { label: 'All products', href: '/products/' },
      { label: 'SaaS products', href: '/products/#saas' },
      { label: 'AI-native products', href: '/products/#ai-native' },
      { label: 'AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
      { label: 'Pricing', href: '/pricing/' },
    ],
  },
  {
    title: 'Industries',
    links: INDUSTRIES.map((i) => ({ label: i.shortName, href: industryPath(i) })),
  },
  {
    title: 'Services',
    links: [
      { label: 'All services', href: '/services/' },
      ...[...SERVICES_BUILD, ...SERVICES_ADVISE].slice(0, 6).map((l) => ({
        label: l.label.replace(' and ', ' & '),
        href: l.href,
      })),
    ],
  },
  {
    title: 'Insights',
    links: [
      { label: 'All insights', href: '/insights/' },
      { label: 'Case studies', href: '/services/case-studies/' },
      { label: 'Reports', href: '/insights/reports/' },
      { label: 'Glossary', href: '/insights/glossary/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Scalric', href: '/company/' },
      { label: 'Leadership', href: '/company/leadership/' },
      ...NEWSROOM_LINK.map(({ label, href }) => ({ label, href })),
      { label: 'Careers', href: '/careers/' },
      { label: 'Contact', href: '/contact/' },
      { label: 'Trust and security', href: '/company/trust/' },
      { label: 'Partners', href: '/partners/' },
      { label: 'Events', href: '/events/' },
    ],
  },
];

export const LEGAL_LINKS: NavLink[] = [
  { label: 'Privacy', href: '/legal/privacy/' },
  { label: 'Terms', href: '/legal/terms/' },
  { label: 'Cookie settings', href: '/legal/cookies/' },
  { label: 'Accessibility statement', href: '/legal/accessibility/' },
  { label: 'Sitemap', href: '/sitemap/' },
];
