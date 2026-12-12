import { ARTICLES, articlePath } from './insights-facts';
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

/** The brand line that opens the H1. */
export const HERO_TAGLINE = 'Engineering the difference';

/** The second half of the H1: what we make and what it does for the owner. */
export const HERO_OUTCOME = 'AI and SaaS software that runs the busy parts of your business';

/** The page's single H1. */
export const heroH1 = () => `${HERO_TAGLINE}. ${HERO_OUTCOME}`;

/** Who it is for, with the last word swapped per country. */
export const heroSub = (country: CountryCode) =>
  `Built for clinics, studios, hotels, restaurants and ${TRADES_WORD[country]}. Run appointments, orders and bookings in one platform, with AI assistants for your industry. When you need more, our team builds custom software and advises on AI.`;

/** Meta description, localised. Stays between 120 and 158 characters for every country. */
export const homeDescription = (country: CountryCode) =>
  `SaaS and AI software for clinics, studios, hotels, restaurants and ${TRADES_WORD[country]} in the US, UK, Australia and India. Explore 48 products and book a demo.`;

export const HERO = {
  eyebrow: { label: 'SaaS and AI-native products', href: '/products/' },
} as const;

export const FLAGSHIP = {
  eyebrow: 'Flagship AI product',
  title: 'AI Scribe: finish your charting',
  titleHighlight: 'in the room, not after hours',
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
  eyebrow: 'How it works',
  heading: 'From first conversation to your first booking',
  intro:
    'Three steps to move your business onto Scalric, without losing customers, bookings or data on the way.',
  steps: [
    {
      title: 'Connect your customers and calendar',
      text: 'Import your clients, calendar and price list. Our team helps with the move, so you never start from a blank page.',
    },
    {
      title: 'Set up your industry pack',
      text: 'Choose the pack for your business type, then set your services, opening hours and rules. Templates and terms for your trade are ready to use.',
    },
    {
      title: 'Go live and let AI take the busy hours',
      text: 'Take bookings and orders online and switch on assistants for calls, reminders and notes. You review what matters, and we keep improving it with you.',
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
      percent: 32,
      helps: {
        industry: 'healthcare-medical',
        product: 'voice-receptionist',
        label: 'See Voice Receptionist',
      },
      label: 'of calls missed by dental practices',
      source: 'CallRail',
      industry: 'Healthcare',
    },
    {
      value: '45%',
      percent: 45,
      helps: {
        industry: 'sports-fitness',
        product: 'retention-ai',
        label: 'See Retention AI',
      },
      label: 'of new gym members cancel within 90 days',
      source: 'Wodify via BarBend',
      industry: 'Fitness',
    },
    {
      value: '9%',
      percent: 9,
      helps: {
        industry: 'restaurants-food',
        product: 'order-online',
        label: 'See Order Online',
      },
      label: 'larger average check reported with QR ordering',
      source: 'ChowNow',
      industry: 'Restaurants',
    },
  ],
} as const;

export const SERVICES_STRIP = {
  eyebrow: 'Services and consultancy',
  heading: 'Custom software, integrations and AI consultancy',
  introLink: { label: 'Our products', href: '/products/' },
  intro:
    ' cover most needs. When yours are different, our team builds custom software, connects your systems and advises on where AI fits.',
  cards: [
    {
      icon: 'code',
      title: 'Custom software development',
      text: 'Web and mobile apps, internal tools and AI agents built around how you work.',
      points: [
        { label: 'Web and mobile apps', href: '/services/web-mobile-apps/' },
        { label: 'AI agents', href: '/services/ai-automation/' },
        { label: 'Internal tools' },
      ],
      href: '/services/product-engineering/',
    },
    {
      icon: 'plug',
      title: 'Integration and migration',
      text: 'Connect your booking, payment and records systems and move your data safely.',
      points: [{ label: 'Booking and payments' }, { label: 'Data migration' }, { label: 'APIs' }],
      href: '/services/integrations-apis/',
    },
    {
      icon: 'brain',
      title: 'AI consultancy and strategy',
      text: 'A practical AI plan, readiness review and team training for small businesses.',
      points: [
        { label: 'Digital transformation', href: '/services/digital-transformation/' },
        { label: 'AI readiness review' },
        { label: 'Team training' },
      ],
      href: '/services/ai-consultancy/',
    },
  ],
  cta: { label: 'Talk to an expert', href: '/contact/' },
  secondary: { label: 'Explore our services', href: '/services/' },
  proof: { label: 'See customer results', href: '/services/case-studies/' },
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

/** Planned launch articles. Shown on the home page only once the article itself is published. */
const PLANNED_INSIGHTS: readonly InsightCard[] = [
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

export const LATEST_INSIGHTS: readonly InsightCard[] = PLANNED_INSIGHTS.filter((card) =>
  ARTICLES.some((a) => articlePath(a) === card.href),
);

/**
 * Home FAQ. Every answer restates something the site already says; add no price, timeline or
 * security claim here without a confirmed source. The same text feeds the FAQPage schema.
 */
export const HOME_FAQ = {
  eyebrow: 'FAQ',
  heading: 'Questions owners ask before they start',
  intro: 'Short answers about our SaaS and AI products, moving across and getting started.',
  items: [
    {
      q: 'What does Scalric do?',
      a: 'Scalric builds SaaS and AI-native software for healthcare, education, sports and fitness, travel, home and property services, and restaurants. Our team also builds custom software, connects systems and advises on AI.',
      link: { label: 'Browse all products', href: '/products/' },
    },
    {
      q: 'What is the difference between SaaS and AI-native products?',
      a: 'SaaS products run the day-to-day: scheduling, records, orders and billing. AI-native products do a whole job, such as answering calls, drafting notes or writing quotes, and hand over to your team when a person is needed.',
      link: { label: 'Compare the product types', href: '/products/#saas' },
    },
    {
      q: 'Do I have to buy the whole platform at once?',
      a: 'No. Start with one product. Scalric Core shares customer data, billing and messaging across every product you add, so adding the next one does not mean starting over.',
    },
    {
      q: 'How is pricing worked out?',
      a: 'SaaS products are priced per location each month. AI-native products can be added on or paid for by usage.',
      link: { label: 'See pricing', href: '/pricing/' },
    },
    {
      q: 'Can you move our existing customers and calendar?',
      a: 'Yes. You can import your clients, calendar and price list, and our team helps with the move so you never start from a blank page.',
      link: { label: 'Integration and migration', href: '/services/integrations-apis/' },
    },
    {
      q: 'Does AI Scribe save a note without a clinician checking it?',
      a: 'No. AI Scribe drafts the visit note, and you review, edit and sign every note before it reaches the record.',
      link: { label: 'Explore AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
    },
    {
      q: 'Which countries is Scalric available in?',
      a: 'Scalric is available in the United States, the United Kingdom, Australia and India.',
    },
    {
      q: 'How do we get started?',
      a: 'Book a demo to see the products for your business type, or start a trial. If you need something that does not exist yet, talk to us about a custom build.',
      link: { label: 'Book a demo', href: '/book-a-demo/?src=home-faq' },
    },
  ],
  help: {
    title: 'Still have a question?',
    text: 'Tell us what you run and what is slowing you down.',
    cta: { label: 'Contact us', href: '/contact/' },
  },
} as const;

export const FINAL_CTA = {
  title: 'Run your clinic, studio or hotel',
  titleHighlight: 'on one platform',
  text: 'Appointments, orders and bookings in one place, with AI assistants built for your industry. Book a demo and see the products for your business, set up around how you already work.',
} as const;
