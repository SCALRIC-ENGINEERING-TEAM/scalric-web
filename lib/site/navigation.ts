import { INDUSTRIES, industryPath } from './catalog';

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
      columns: NavColumn[];
      /** Bottom action bar: equal cells, always shown. */
      bar: NavLink[];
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
} as const;

export const SERVICES_BUILD: NavLink[] = [
  {
    label: 'Custom software development',
    href: '/services/custom-software-development/',
    description: 'Web platforms and internal tools, built for you',
  },
  {
    label: 'AI agent and automation build',
    href: '/services/ai-automation-services/',
    description: 'AI assistants and workflows that take on routine work',
  },
  {
    label: 'Website and app development',
    href: '/services/web-app-development/',
    description: 'Fast, search-ready websites and mobile apps',
  },
];
export const SERVICES_ADVISE: NavLink[] = [
  {
    label: 'AI consultancy and strategy',
    href: '/services/ai-consultancy/',
    description: 'A practical AI plan for a small team',
  },
  {
    label: 'Integration and data migration',
    href: '/services/software-integration/',
    description: 'Connect your systems and move data safely',
  },
  {
    label: 'Digital transformation consultancy',
    href: '/services/digital-transformation/',
    description: 'Modernise how your business runs, step by step',
  },
];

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
      columns: [
        { title: 'Build', links: SERVICES_BUILD },
        { title: 'Advise and run', links: SERVICES_ADVISE },
      ],
      bar: [
        { label: 'All services', href: '/services/' },
        { label: 'Industries we serve', href: '/industries/' },
        { label: CTA.expert.label, href: CTA.expert.href },
      ],
    },
  },
  {
    id: 'partners',
    label: 'Partners',
    href: '/partners/',
    menu: {
      type: 'columns',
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
      columns: [
        {
          title: 'Learn',
          links: [
            {
              label: 'Blog',
              href: '/insights/blog/',
              description: 'Practical advice for busy owners',
            },
            {
              label: 'Guides',
              href: '/insights/guides/',
              description: 'In-depth how-tos for each industry',
            },
            {
              label: 'Glossary',
              href: '/insights/glossary/',
              description: 'Plain-English software and AI terms',
            },
          ],
        },
        {
          title: 'Evidence',
          links: [
            {
              label: 'Case studies',
              href: '/insights/case-studies/',
              description: 'How businesses use Scalric, with results',
            },
            {
              label: 'Compare',
              href: '/insights/compare/',
              description: 'Honest side-by-side software comparisons',
            },
            {
              label: 'Reports and benchmarks',
              href: '/insights/reports/',
              description: 'Industry data, with sources',
            },
          ],
        },
      ],
      bar: [{ label: 'All insights', href: '/insights/' }, BAR_DEMO],
    },
  },
  {
    id: 'events',
    label: 'Events',
    href: '/events/',
    menu: {
      type: 'columns',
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
              label: 'Past recordings',
              href: '/events/recordings/',
              description: 'Watch the sessions you missed',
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
      columns: [
        {
          title: 'Scalric',
          links: [
            { label: 'About', href: '/company/', description: 'Who we are and what we build' },
            {
              label: 'Leadership',
              href: '/company/leadership/',
              description: 'The people behind Scalric',
            },
            {
              label: 'Trust and security',
              href: '/company/trust-security/',
              description: 'How we protect your data',
            },
          ],
        },
        {
          title: 'Connect',
          links: [
            {
              label: 'Newsroom',
              href: '/company/newsroom/',
              description: 'Press releases and company news',
            },
            { label: 'Contact', href: '/contact/', description: 'Talk to sales or support' },
            { label: 'Careers', href: '/careers/', description: 'Open roles and life at Scalric' },
          ],
        },
      ],
      bar: [
        { label: 'Contact us', href: '/contact/' },
        { label: 'Careers', href: '/careers/' },
        BAR_DEMO,
      ],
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
    links: [...SERVICES_BUILD, ...SERVICES_ADVISE].map((l) => ({
      label: l.label.replace(' and ', ' & '),
      href: l.href,
    })),
  },
  {
    title: 'Insights',
    links: [
      { label: 'Blog', href: '/insights/blog/' },
      { label: 'Guides', href: '/insights/guides/' },
      { label: 'Case studies', href: '/insights/case-studies/' },
      { label: 'Reports', href: '/insights/reports/' },
      { label: 'Glossary', href: '/insights/glossary/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/company/' },
      { label: 'Leadership', href: '/company/leadership/' },
      { label: 'Trust and security', href: '/company/trust-security/' },
      { label: 'Newsroom', href: '/company/newsroom/' },
      { label: 'Partners', href: '/partners/' },
      { label: 'Events', href: '/events/' },
      { label: 'Careers', href: '/careers/' },
      { label: 'Contact', href: '/contact/' },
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
