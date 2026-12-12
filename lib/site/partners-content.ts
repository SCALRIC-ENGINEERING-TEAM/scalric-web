/**
 * Partner programme copy. It states how we work with partners and invites a conversation.
 * No commission, tier or customer figure appears until it is agreed and confirmed.
 */
export interface PartnerPage {
  slug: string;
  label: string;
  title: string;
  highlight: string;
  intro: string;
  description: string;
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string; outcome: string }[];
  topic: 'partnership';
  cta: string;
}

const APPLY_STEPS: PartnerPage['steps'] = [
  {
    title: 'Tell us about you',
    text: 'Send a short message about your business, your customers and how you would like to work with us.',
    outcome: 'Your request in minutes',
  },
  {
    title: 'We talk',
    text: 'Someone from our team replies to discuss fit, and answers your questions.',
    outcome: 'A clear view of fit',
  },
  {
    title: 'Agree terms in writing',
    text: 'If we both want to go ahead, we agree the arrangement in writing before anything starts.',
    outcome: 'Written terms',
  },
];

export const PARTNER_PAGES: PartnerPage[] = [
  {
    slug: 'technology-partners',
    label: 'Technology partners',
    title: 'Technology partners',
    highlight: 'build with Scalric',
    intro:
      'If your product serves clinics, studios, restaurants, travel firms or trades, we can look at connecting it to ours so shared customers type things once.',
    description:
      'Become a Scalric technology partner: connect your software to Scalric products for service businesses.',
    benefits: [
      {
        title: 'Connected customers',
        text: 'Shared customers see information flow between your product and ours.',
      },
      {
        title: 'A named contact',
        text: 'You work with one person on our team, not a ticket queue.',
      },
      {
        title: 'Careful with data',
        text: 'We agree what is shared and why before anything is connected.',
      },
    ],
    steps: APPLY_STEPS,
    topic: 'partnership',
    cta: 'Talk to us about a connection',
  },
  {
    slug: 'integrations',
    label: 'Integrations',
    title: 'Integrations',
    highlight: 'with the tools you use',
    intro:
      'Tell us which tools your business runs on. We say plainly what connects today, what we can build, and what is not worth connecting.',
    description:
      'Scalric integrations: connect Scalric products to the tools your business already uses.',
    benefits: [
      {
        title: 'Honest answers',
        text: 'We tell you what connects now and what would need building.',
      },
      {
        title: 'Safe moves',
        text: 'We check records before and after a data move, and keep your originals.',
      },
      {
        title: 'Built when needed',
        text: 'If a connection is missing, our team can build it as a service.',
      },
    ],
    steps: APPLY_STEPS,
    topic: 'partnership',
    cta: 'Ask about an integration',
  },
  {
    slug: 'reseller-referral',
    label: 'Reseller and referral',
    title: 'Reseller and referral',
    highlight: 'partners',
    intro:
      'If you advise or serve service businesses, you can refer them to Scalric or offer our products alongside your own. We agree the arrangement with you in writing.',
    description:
      'Refer or resell Scalric products: a partner arrangement for advisers and agencies serving service businesses.',
    benefits: [
      {
        title: 'Products that fit your clients',
        text: 'SaaS and AI-native software for six industries.',
      },
      { title: 'Clear terms', text: 'What you get and what we expect is agreed in writing first.' },
      { title: 'Support for your clients', text: 'Our team helps your clients get set up.' },
    ],
    steps: APPLY_STEPS,
    topic: 'partnership',
    cta: 'Talk to us about referring',
  },
  {
    slug: 'become-a-partner',
    label: 'Become a partner',
    title: 'Become a',
    highlight: 'Scalric partner',
    intro:
      'Tell us who you are and how you would like to work together. A person reads every message and replies by email.',
    description:
      'Apply to become a Scalric partner: technology, integration, reseller or referral.',
    benefits: [
      { title: 'One conversation', text: 'Start with a short message. No forms to download.' },
      { title: 'Fit first', text: 'We say honestly whether a partnership suits both of us.' },
      { title: 'Written terms', text: 'Nothing starts until terms are agreed in writing.' },
    ],
    steps: APPLY_STEPS,
    topic: 'partnership',
    cta: 'Apply to partner with us',
  },
];

export const getPartnerPage = (slug: string) => PARTNER_PAGES.find((p) => p.slug === slug);
export const partnerPath = (p: PartnerPage) => `/partners/${p.slug}/`;

export const PARTNERS_FAQ = [
  {
    q: 'Does it cost anything to start a conversation?',
    a: 'No. Send a short message and a person on our team replies by email.',
  },
  {
    q: 'Do you publish commission or tiers?',
    a: 'Not yet. We agree the arrangement in writing with each partner before anything starts.',
  },
  {
    q: 'Who will I work with?',
    a: 'One named person on our team, not a ticket queue.',
  },
  {
    q: 'Which kinds of partners do you work with?',
    a: 'Technology and integration partners whose products serve service businesses, and referral or reseller partners who work with those businesses.',
  },
  {
    q: 'What happens to customer data?',
    a: 'We agree what is shared and why before anything is connected, and we do not sell personal data.',
    link: { label: 'Privacy policy', href: '/legal/privacy/' },
  },
];

/** Picture, label and flow drawing for each way to partner on the hub carousel. */
export const PARTNER_LOOK: Record<
  string,
  { topic: string; image: string; imageAlt: string; flow: 'source' | 'mix' | 'markets' | 'used' }
> = {
  'technology-partners': {
    topic: 'Build with us',
    image: '/images/art/saas.webp',
    imageAlt: 'Hands typing on a laptop that shows a software dashboard',
    flow: 'source',
  },
  integrations: {
    topic: 'Connect tools',
    image: '/images/platform-core.webp',
    imageAlt: 'Rows of server drives lit in a data centre',
    flow: 'mix',
  },
  'reseller-referral': {
    topic: 'Bring customers',
    image: '/images/services/consultancy.webp',
    imageAlt: 'A small group planning around a table and a whiteboard',
    flow: 'markets',
  },
  'become-a-partner': {
    topic: 'Start here',
    image: '/images/art/city-network.webp',
    imageAlt: 'A city seen from above with lines of light joining its streets',
    flow: 'used',
  },
};
