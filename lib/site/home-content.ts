import type { CountryCode } from '@/lib/countries';

/**
 * Homepage copy. Follows the Segment 4 blueprint: 12 blocks, outcome-led,
 * plain words, every number carries a source and an "as of" date.
 * Moves to the database (pages + page_blocks) once scalric-api exists.
 */
export const HOME_SEO = {
  title: 'Scalric: SaaS and AI Software for 6 Industries',
  primaryKeyword: 'AI and SaaS software for small businesses',
} as const;

/**
 * "Trades" means different things in different places, so the last word of the H1 and the meta
 * description is swapped per country. The rest of the sentence, and the keyword, stay the same.
 */
const TRADES_WORD: Record<CountryCode, string> = {
  us: 'trades',
  uk: 'tradespeople',
  au: 'tradies',
  in: 'service businesses',
};

/** The page's single H1, localised. */
export const heroH1 = (country: CountryCode) =>
  `SaaS and AI software for clinics, studios, hotels, restaurants and ${TRADES_WORD[country]}`;

/** Meta description, localised. Stays between 120 and 158 characters for every country. */
export const homeDescription = (country: CountryCode) =>
  `SaaS and AI software for clinics, studios, hotels, restaurants and ${TRADES_WORD[country]} in the US, UK, Australia and India. Explore 48 products and book a demo.`;

export const HERO = {
  eyebrow: { label: 'SaaS and AI-native products', href: '/products/' },
  sub: 'Run appointments, orders and bookings in one platform, with AI assistants built for your industry. Available in the US, UK, Australia and India.',
} as const;

export const PRODUCT_TYPES = {
  heading: 'Two kinds of product. One platform.',
  intro:
    'Every Scalric industry pack has software that runs the business and AI that does a job end to end. Use one or both.',
  saas: {
    label: 'SaaS',
    title: 'Software that runs one area of your business',
    points: [
      'Calendar, records, orders, billing and reports in one place',
      'Replaces spreadsheets, paper diaries and a pile of separate tools',
      'Per location, per month. Start with a trial',
    ],
    cta: { label: 'Browse SaaS products', href: '/products/#saas' },
  },
  ai: {
    label: 'AI-native',
    title: 'An assistant that does one job, end to end',
    points: [
      'Answers calls, books slots and drafts notes and quotes',
      'Hands over to your team when a person is needed',
      'Add-on or usage-based. See it in a demo',
    ],
    cta: { label: 'Browse AI-native products', href: '/products/#ai-native' },
  },
} as const;

export const FLAGSHIP = {
  eyebrow: 'Flagship AI product',
  title: 'AI Scribe: finish your charting in the room, not after hours',
  sub: 'AI Scribe writes the visit note while the clinician talks to the patient. Review, edit, sign and move on to the next patient.',
  benefits: [
    {
      title: 'Structured notes',
      text: 'Clear, consistent notes in the format your specialty expects.',
    },
    {
      title: 'Templates per specialty',
      text: 'Start from a template that fits how your clinic documents.',
    },
    {
      title: 'You stay in control',
      text: 'Edit and sign every note before it reaches the record.',
    },
  ],
  cta: { label: 'Start a trial', href: '/start-a-trial/' },
  secondary: { label: 'Explore AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
} as const;

/** Lead product per industry, from the Product Portfolio "first launches" list. */
export const FEATURED_PRODUCTS = [
  {
    industry: 'restaurants-food',
    product: 'order-online',
    outcome: 'Guests scan, order and pay from the table.',
  },
  {
    industry: 'healthcare-medical',
    product: 'voice-receptionist',
    outcome: 'Every call answered and booked, even at 9 pm.',
  },
  {
    industry: 'home-property',
    product: 'call-catcher-ai',
    outcome: 'Capture the job before a competitor picks up.',
  },
  {
    industry: 'sports-fitness',
    product: 'retention-ai',
    outcome: 'Catch drop-off in the first 90 days.',
  },
  {
    industry: 'travel-tourism',
    product: 'guest-journey',
    outcome: 'Room-service and spa bookings from one QR code.',
  },
  {
    industry: 'education-training',
    product: 'scalric-academy',
    outcome: 'Replace spreadsheets and paper registers.',
  },
] as const;

export const HOW_IT_WORKS = {
  heading: 'Live in three steps',
  steps: [
    {
      icon: 'plug',
      title: 'Connect',
      text: 'Import your clients, calendar and price list. We help with the move.',
    },
    {
      icon: 'settings',
      title: 'Configure',
      text: 'Pick your industry pack. Set your services, hours and rules.',
    },
    {
      icon: 'rocket',
      title: 'Go live',
      text: 'Take bookings and orders, and let the AI handle the busy hours.',
    },
  ],
} as const;

export const PLATFORM = {
  heading: 'One platform underneath everything',
  intro:
    'Scalric Core shares your customer data, billing and messaging across every product you add. Start with one tool. Add the next without starting over.',
  layers: [
    { title: 'Industry products', text: 'SaaS and AI-native products for your business type.' },
    { title: 'Vertical pack', text: 'Terms, templates and workflows for your trade.' },
    { title: 'Scalric Core', text: 'Shared customers, billing, messaging, reports and security.' },
  ],
} as const;

/**
 * Industry benchmarks, NOT Scalric customer results. Vendor-reported and directional;
 * re-link each to its exact source page before launch (Segment 4, rule 9).
 */
export const BENCHMARKS = {
  heading: 'The problems we build against',
  note: 'Industry figures reported by vendors in 2025 to 2026. Directional, not Scalric customer results.',
  items: [
    {
      value: '32%',
      label: 'of calls missed by dental practices',
      source: 'CallRail',
      industry: 'Healthcare',
    },
    {
      value: '45%',
      label: 'of new gym members cancel within 90 days',
      source: 'Wodify via BarBend',
      industry: 'Fitness',
    },
    {
      value: '9%',
      label: 'larger average check reported with QR ordering',
      source: 'ChowNow',
      industry: 'Restaurants',
    },
  ],
} as const;

export const SERVICES_STRIP = {
  eyebrow: 'Research, consultancy and AI solutions',
  heading: 'Need something custom?',
  intro:
    'Our team also builds, integrates and advises. Ready-made products first, custom work when you need it.',
  cards: [
    {
      icon: 'code',
      title: 'Build',
      text: 'Custom software, AI agents, websites and apps.',
      href: '/services/custom-software-development/',
    },
    {
      icon: 'plug',
      title: 'Integrate',
      text: 'Connect your systems and move your data safely.',
      href: '/services/software-integration/',
    },
    {
      icon: 'brain',
      title: 'Advise',
      text: 'AI and digital strategy that fits a small team.',
      href: '/services/ai-consultancy/',
    },
  ],
  cta: { label: 'Explore our services', href: '/services/' },
  secondary: { label: 'See customer results', href: '/insights/case-studies/' },
} as const;

/** Planned launch articles (keyword plan). Block hides itself when this list is empty. */
export interface InsightCard {
  type: string;
  title: string;
  /** One or two sentences shown under the title. */
  excerpt: string;
  href: string;
  industry: string;
  readTime: string;
  /** Cover art in /public, 480x300. */
  image: string;
}

export const LATEST_INSIGHTS: readonly InsightCard[] = [
  {
    type: 'Guide',
    title: 'How to reduce dental no-shows: a practical guide',
    excerpt:
      'Reminders, deposits and a waitlist that refills cancelled slots: the steps clinics use to keep chairs full.',
    href: '/insights/guides/reduce-dental-no-shows/',
    industry: 'Healthcare',
    readTime: '9 min read',
    image: '/images/insights/reduce-dental-no-shows.svg',
  },
  {
    type: 'Guide',
    title: 'The complete guide to QR code ordering for restaurants',
    excerpt: 'How QR menus, table ordering and payment fit together, and what to set up first.',
    href: '/insights/guides/qr-code-ordering-restaurants/',
    industry: 'Restaurants',
    readTime: '11 min read',
    image: '/images/insights/qr-code-ordering-restaurants.svg',
  },
  {
    type: 'Blog',
    title: 'Why 45% of new gym members quit, and how to keep them',
    excerpt:
      'Why new members drift away in the first weeks, and the follow-ups that bring them back.',
    href: '/insights/blog/gym-member-retention/',
    industry: 'Fitness',
    readTime: '7 min read',
    image: '/images/insights/gym-member-retention.svg',
  },
];

export const FINAL_CTA = {
  title: 'Run your clinic, studio or hotel on one platform',
  text: 'Appointments, orders and bookings in one place, with AI assistants built for your industry. Book a demo and see the products for your business, set up around how you already work.',
} as const;
