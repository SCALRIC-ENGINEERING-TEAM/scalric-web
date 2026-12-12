/**
 * Words for Book a demo and the ad landing pages. State only what is true: no customer names,
 * quotes, results or prices appear until real, permitted ones exist.
 */
import type { CountryCode } from '@/lib/countries';
import { INDUSTRIES } from './catalog';

export const DEMO_PAGE = {
  path: '/book-a-demo/',
  thanksPath: '/book-a-demo/thank-you/',
  seoTitle: 'Book a Demo of Scalric: SaaS and AI Business Software',
  description:
    'Book a Scalric demo: a 30-minute walkthrough of SaaS and AI-native products, set around how your business works. Choose a time that suits you.',
  eyebrow: 'Book a demo',
  title: 'Book a Scalric demo',
  highlight: 'built around your business',
  intro:
    'A 30-minute walkthrough with a product specialist, shaped around your industry and the jobs that slow you down.',
  bullets: [
    {
      title: 'What you will see',
      text: 'The SaaS and AI-native products for your business type, on the tasks you name.',
    },
    {
      title: 'Who it is for',
      text: 'Owners and managers of clinics, academies, gyms, travel firms, trades and restaurants.',
    },
    {
      title: 'What you leave with',
      text: 'A written summary, and a proposal if you want one. No obligation.',
    },
  ],
  steps: [
    {
      title: 'Choose a time',
      text: 'Give your details and pick a slot. We confirm it by email within one business day.',
      outcome: 'A time requested in minutes',
    },
    {
      title: 'See your workflow',
      text: 'A specialist walks through the products on the way your business actually runs.',
      outcome: 'Your workflow shown in 30 minutes',
    },
    {
      title: 'Get the summary',
      text: 'We write up what we covered and suggest next steps, with a proposal if wanted.',
      outcome: 'A written summary of next steps',
    },
  ],
  faq: [
    {
      q: 'How long is the demo?',
      a: 'About 30 minutes, with time for your questions.',
    },
    {
      q: 'Who should attend?',
      a: 'The person who runs the day and the person who approves the choice. Anyone who will use the software is welcome.',
    },
    {
      q: 'Will you talk about pricing?',
      a: 'Yes. SaaS products are priced per location each month, and AI-native products can be added on or paid for by usage. Your quote depends on your locations and modules.',
    },
    {
      q: 'Can you connect to what we use today, and move our data?',
      a: 'You can import your clients, calendar and price list, and our team helps with the move. Tell us your current tools so we can say what connects.',
      link: { label: 'Integration and migration', href: '/services/integrations-apis/' },
    },
    {
      q: 'Do I need to share any sensitive data?',
      a: 'No. Please do not include patient information, passwords or card details in the form. We only need your contact details and your type of business.',
      link: { label: 'Trust and security', href: '/company/trust/' },
    },
    {
      q: 'Which countries do you support?',
      a: 'The United States, the United Kingdom, Australia and India. Times in the calendar are shown in your own time zone.',
    },
  ],
};

export const PRICING_LINE: Record<CountryCode, string> = {
  us: 'US businesses are quoted in US dollars.',
  uk: 'UK businesses are quoted in pounds sterling.',
  au: 'Australian businesses are quoted in Australian dollars.',
  in: 'Businesses in India are quoted in rupees.',
};

export interface Campaign {
  slug: string;
  /** Industry slug that the form starts with. */
  industry: string;
  /** Repeated from the ad as the page's H1. */
  title: string;
  highlight: string;
  intro: string;
  benefits: { title: string; text: string }[];
}

const AD_NAMES: Record<string, { slug: string; software: string }> = {
  'healthcare-medical': { slug: 'healthcare-software-demo', software: 'clinic software' },
  'education-training': { slug: 'academy-software-demo', software: 'academy software' },
  'sports-fitness': { slug: 'gym-software-demo', software: 'gym and studio software' },
  'travel-tourism': { slug: 'travel-software-demo', software: 'travel business software' },
  'home-property': { slug: 'home-services-software-demo', software: 'home services software' },
  'restaurants-food': { slug: 'restaurant-software-demo', software: 'restaurant software' },
};

/** One landing page per industry for paid and email traffic: `/lp/{campaign}/`. */
export const CAMPAIGNS: Campaign[] = INDUSTRIES.map((industry) => {
  const { slug, software } = AD_NAMES[industry.slug]!;
  const saas = industry.products.filter((p) => p.kind === 'saas');
  const ai = industry.products.filter((p) => p.kind === 'ai_native');
  return {
    slug,
    industry: industry.slug,
    title: `See Scalric ${software}`,
    highlight: 'on your own workflow',
    intro: industry.promise,
    benefits: [saas[0]!, ai[0]!, ai[1]!].map((p) => ({ title: p.name, text: p.summary })),
  };
});
