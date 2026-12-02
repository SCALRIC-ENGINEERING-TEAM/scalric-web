import { INDUSTRIES, industryPath, verticalPath } from './catalog';

/**
 * Single source for the header mega-menus, mobile drawer and footer.
 * Change a link here and it changes everywhere.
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
  | { type: 'columns'; columns: NavColumn[]; cta?: NavLink }
  | { type: 'simple'; links: NavLink[] };

export interface NavItem {
  id: string;
  label: string;
  href: string;
  menu: NavMenu;
}

export const SERVICES_BUILD: NavLink[] = [
  { label: 'Custom software development', href: '/services/custom-software-development/' },
  { label: 'AI agent and automation build', href: '/services/ai-automation-services/' },
  { label: 'Website and app development', href: '/services/web-app-development/' },
];
export const SERVICES_ADVISE: NavLink[] = [
  { label: 'AI consultancy and strategy', href: '/services/ai-consultancy/' },
  { label: 'Integration and data migration', href: '/services/software-integration/' },
  { label: 'Digital transformation consultancy', href: '/services/digital-transformation/' },
];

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
      cta: { label: 'Talk to an expert', href: '/contact/' },
    },
  },
  {
    id: 'partners',
    label: 'Partners',
    href: '/partners/',
    menu: {
      type: 'simple',
      links: [
        { label: 'Technology partners', href: '/partners/technology-partners/' },
        { label: 'Integrations', href: '/partners/integrations/' },
        { label: 'Reseller and referral', href: '/partners/reseller-referral/' },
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
            { label: 'Blog', href: '/insights/blog/' },
            { label: 'Guides', href: '/insights/guides/' },
            { label: 'Glossary', href: '/insights/glossary/' },
          ],
        },
        {
          title: 'Evidence',
          links: [
            { label: 'Case studies', href: '/insights/case-studies/' },
            { label: 'Compare', href: '/insights/compare/' },
            { label: 'Reports and benchmarks', href: '/insights/reports/' },
          ],
        },
      ],
    },
  },
  {
    id: 'events',
    label: 'Events',
    href: '/events/',
    menu: {
      type: 'simple',
      links: [
        { label: 'Upcoming events', href: '/events/' },
        { label: 'Webinars', href: '/events/webinars/' },
        { label: 'Past recordings', href: '/events/recordings/' },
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
            { label: 'About', href: '/company/' },
            { label: 'Leadership', href: '/company/leadership/' },
            { label: 'Trust and security', href: '/company/trust-security/' },
          ],
        },
        {
          title: 'Connect',
          links: [
            { label: 'Newsroom', href: '/company/newsroom/' },
            { label: 'Contact', href: '/contact/' },
            { label: 'Careers', href: '/careers/' },
          ],
        },
      ],
    },
  },
];

export const CTA = {
  demo: { label: 'Book a demo', href: '/book-a-demo/' },
  trial: { label: 'Start a trial', href: '/start-a-trial/' },
  pricing: { label: 'See pricing', href: '/pricing/' },
  expert: { label: 'Talk to an expert', href: '/contact/' },
} as const;

export const PRODUCTS_FOOTER_LINKS: NavLink[] = [
  { label: 'All products', href: '/products/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Compare plans', href: '/pricing/#compare' },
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
      ...l,
      label: l.label.replace(' and ', ' & '),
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

export { verticalPath };
