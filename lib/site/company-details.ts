/**
 * The longer, page-by-page copy of the company section. Same rule as company-content.ts: only
 * what we can stand behind. Data practices here must match the privacy policy.
 */
import { INDUSTRIES } from './catalog';
import type { Question, Step, Tile } from './company-content';
import type { Feature, PhotoCard } from './company-visuals';
import { CONTACT } from './config';

export interface DetailTile extends Tile {
  points?: string[];
}

export interface Highlight {
  title: string;
  text: string;
}

export const HIGHLIGHTS = {
  leadership: [
    { title: 'Quality', text: 'Software that holds up on a busy day' },
    { title: 'Oversight', text: 'People in charge of what AI drafts' },
    { title: 'Privacy', text: 'Customer data handled with restraint' },
    { title: 'Candour', text: 'Claims we can show the source for' },
  ],
  trust: [
    { title: 'HTTPS', text: 'Encrypted connection to this website' },
    { title: 'Consent first', text: 'Non-essential cookies off until you agree' },
    { title: 'No data sales', text: 'We never sell personal data' },
    { title: 'Human review', text: 'AI output is checked by a person' },
  ],
  newsroom: [
    { title: 'Fact sheet', text: 'Current figures about the company' },
    { title: 'Description', text: 'A paragraph you may quote' },
    { title: 'Press kit', text: 'Logos, brand colours and usage rules' },
    { title: 'Media contact', text: 'One address for press questions' },
  ],
  careers: [
    { title: 'Real problems', text: 'Work that reaches working businesses' },
    { title: 'Four areas', text: 'Engineering, AI, design and consulting' },
    { title: 'Five clear steps', text: 'Apply, screen, interview, task, offer' },
    { title: 'No fees, ever', text: 'We never ask candidates to pay' },
  ],
  contact: [
    { title: 'Sales and demos', text: 'Which products fit your business' },
    { title: 'Services', text: 'Custom builds and AI consultancy' },
    { title: 'Support', text: 'Help with an existing account' },
    { title: 'Hiring', text: 'Applications and questions about jobs' },
  ],
} satisfies Record<string, Highlight[]>;

/* ---------------------------------------------------------------- About */

export const ABOUT_STORY = {
  title: 'Why Scalric builds software',
  highlight: 'for service businesses',
  intro:
    'Scalric is a software company that offers SaaS products, AI-native products, custom software development and AI consultancy.',
  image: '/images/services-team.webp',
  imageAlt: 'Software developers working together at their computers in an office',
  sections: [
    {
      title: 'The problem: tools that do not connect',
      text: 'Many service businesses run on phone calls, notebooks, spreadsheets and apps that do not talk to each other. The owner ends up joining it all together, often after closing time.',
    },
    {
      title: 'SaaS and AI products for six industries',
      text: 'Our products serve healthcare, education, fitness, travel, home services and restaurants, covering online booking, customer records, ordering, billing and follow-up. AI assistants help, and a person keeps the final say.',
      link: { label: 'Browse industries and products', href: '#what-we-do' },
    },
    {
      title: 'Custom software and AI consultancy',
      text: 'When no product covers the way you work, we build custom software, integrate the systems you already use and advise where AI is worth using.',
      link: { label: 'Talk to us about your project', href: '/contact/' },
    },
  ],
  points: [
    'Products organised by industry, so you start with what fits',
    'One platform behind the products, and services when you need more',
    'Plain language on screens, in plans and in our advice',
    'Clear limits on what AI does without a person',
  ],
};

export const ABOUT_OFFER: PhotoCard[] = [
  {
    title: 'SaaS products',
    text: 'Cloud software that runs the daily work of one kind of business.',
    tags: ['Scheduling', 'Orders and payments', 'Memberships'],
    image: '/images/art/saas.webp',
    imageAlt: 'Hands typing on a laptop that shows a software dashboard',
    link: { label: 'Browse SaaS products', href: '/products/#saas' },
  },
  {
    title: 'AI-native products',
    text: 'AI assistants that take on one job, while a person keeps the final say.',
    tags: ['Call answering', 'Notes and quotes', 'Follow-ups'],
    image: '/images/art/ai.webp',
    imageAlt: 'A finger reaching towards a circuit board chip labelled AI',
    link: { label: 'Browse AI products', href: '/products/#ai-native' },
  },
  {
    title: 'Custom software and AI consultancy',
    text: 'Software built around how you work, with honest advice on using AI.',
    tags: ['Web and mobile apps', 'Integration', 'AI strategy'],
    image: '/images/art/services.webp',
    imageAlt: 'Screens of program code connected by a data flow diagram',
    link: { label: 'See our services', href: '/services/' },
  },
];

/** What each industry photograph shows, for the About page. */
export const INDUSTRY_PHOTO_ALT: Record<string, string> = {
  'healthcare-medical': 'A surgical team at work in an operating room',
  'education-training': 'A tutor teaching a small group over a video call',
  'sports-fitness': 'A man lifting a dumbbell in a gym',
  'travel-tourism': 'Glass towers seen from street level under a blue sky',
  'home-property': 'Tradespeople working together in a workshop',
  'restaurants-food': 'A waiter serving wine to guests at a restaurant table',
};

export const ABOUT_PRINCIPLES: Feature[] = [
  {
    title: 'One job, done properly',
    topic: 'Products',
    image: '/images/scribe/listen.webp',
    imageAlt: 'A dentist treating a patient while a colleague works alongside',
    flow: 'job',
    text: 'Each product takes a single task and does it in the words of that kind of business.',
    example: 'AI Scribe writes the visit note while the clinician talks. That is its whole job.',
    link: { label: 'See AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
  },
  {
    title: 'A person keeps the final say',
    topic: 'AI',
    image: '/images/scribe/sign.webp',
    imageAlt: 'A doctor sitting at a desk with a laptop',
    flow: 'person',
    text: 'AI drafts, answers and suggests. Decisions that matter stay with people.',
    example: 'AI Scribe notes are reviewed and signed by the clinician before they count.',
    link: { label: 'How we use AI', href: '/company/trust/#ai' },
  },
  {
    title: 'Consent before tracking',
    topic: 'Privacy',
    image: '/images/platform-core.webp',
    imageAlt: 'Rows of server drives lit in a data centre',
    flow: 'consent',
    text: 'People choose what is collected about them, and can change their mind.',
    example: 'On this website, analytics and marketing cookies stay off until you allow them.',
    link: { label: 'Cookie policy', href: '/legal/cookies/' },
  },
  {
    title: 'Name the source',
    topic: 'Honesty',
    image: '/images/services-team.webp',
    imageAlt: 'A team working at computers in an office',
    flow: 'source',
    text: 'We would rather show a smaller claim you can check than a bigger one you cannot.',
    example:
      'The industry figures on our home page name their source and are not passed off as our results.',
    link: { label: 'See the figures', href: '/' },
  },
];

export const ABOUT_MORE_FAQ: Question[] = [
  {
    q: 'What is the difference between SaaS and AI-native products?',
    a: 'SaaS products are the tools you use to run the day, such as calendars, records and billing. AI-native products are assistants that carry out one task, such as answering calls or drafting notes, for you to review.',
  },
  {
    q: 'Can you build something that is not in the catalogue?',
    a: 'Yes. Our services cover custom software development, AI automation, websites and apps, integration, migration and AI consultancy.',
  },
  {
    q: 'How do I start?',
    a: 'Contact us with a short description of your business and what is slowing it down. We reply by email and suggest a next step.',
  },
];

/* ----------------------------------------------------------- Leadership */

export const LEADERSHIP_APPROACH = {
  steps: [
    {
      title: 'Listen',
      text: 'Decisions start with how customers actually work, not with a feature list.',
    },
    {
      title: 'Weigh',
      text: 'We consider value to the customer, risk to their data and the effort to support it.',
    },
    { title: 'Decide', text: 'Someone is named as responsible, with a clear measure of success.' },
    {
      title: 'Review',
      text: 'We check the result against that measure and change course when needed.',
    },
  ] satisfies Step[],
  promises: [
    {
      title: 'To customers',
      text: 'Software that is honest about what it does.',
      points: [
        'Clear scope before work starts',
        'Your data used only to serve you',
        'A real reply when something is wrong',
      ],
    },
    {
      title: 'To the team',
      text: 'Work with a purpose and room to do it well.',
      points: ['Clear goals', 'Honest feedback', 'Credit shared by those who did the work'],
    },
    {
      title: 'To partners',
      text: 'Agreements we can both explain in a sentence.',
      points: ['Straight answers', 'Written expectations', 'No surprises on customer data'],
    },
  ] satisfies DetailTile[],
  faq: [
    {
      q: 'How do I reach someone senior at Scalric?',
      a: 'Use the contact form or email contact@scalric.com with a short subject line. Say what the matter is, so it reaches the right person.',
    },
    {
      q: 'How are concerns about AI or data raised?',
      a: 'Send them through the contact form with the security topic, or follow the reporting steps on the trust and security page.',
    },
    {
      q: 'What does Scalric leadership answer for?',
      a: 'Product quality, responsible use of AI, data protection and honest claims. These apply to every product and every piece of client work.',
    },
    {
      q: 'Does AI make decisions without a person?',
      a: 'AI drafts, suggests and answers. People stay in charge of clinical, financial and other decisions that matter.',
    },
    {
      q: 'How are decisions made?',
      a: 'We start with how customers actually work, weigh value, data risk and support effort, name the person responsible and review the result against a clear measure.',
    },
    {
      q: 'How do you check the claims you publish?',
      a: 'We do not invent customers, figures or certifications. Where a number comes from someone else, we name the source.',
    },
  ] satisfies Question[],
};

/* ---------------------------------------------------- Trust and security */

export const DATA_TABLE = {
  columns: ['What we handle', 'Why', 'How long'],
  rows: [
    [
      'Newsletter email address',
      'To send what you subscribed to, with your consent',
      'Until you unsubscribe, then a minimal record',
    ],
    [
      'Contact, demo and trial requests',
      'To answer you',
      'Up to 24 months after our last conversation',
    ],
    ['Job applications and talent network', 'To consider you for work with us', 'Up to 12 months'],
    ['Cookie consent record', 'To respect and evidence your choice', '6 months, then we ask again'],
    [
      'Technical data about visits',
      'To keep the site secure, fast and working',
      'As described in the privacy policy',
    ],
  ],
};

/** What applies in each country. Nothing here claims a certificate. */
export const COMPLIANCE_NOTES: Record<'us' | 'uk' | 'au' | 'in', { law: string; note: string }> = {
  us: {
    law: 'HIPAA and state privacy laws',
    note: 'We claim no HIPAA certification. Ask us before putting patient information into any product, so we can confirm in writing what is in place, including whether a business associate agreement is available.',
  },
  uk: {
    law: 'UK GDPR and Data Protection Act 2018',
    note: 'Your rights are set out in our privacy policy. If a product will process personal data for you, ask us for data processing terms before you start.',
  },
  au: {
    law: 'Privacy Act 1988 and Australian Privacy Principles',
    note: 'You can ask what we hold about you and have it corrected. Ask us about health information before putting it into any product.',
  },
  in: {
    law: 'Digital Personal Data Protection Act, 2023',
    note: 'Consent, access, correction, erasure and grievance rights are described in the privacy policy for India.',
  },
};

/** The kinds of provider named in the privacy policy. Names are added once the list is confirmed. */
export const SUBPROCESSORS = [
  { category: 'Hosting and content delivery', purpose: 'Serving this website quickly and safely' },
  { category: 'Database', purpose: 'Storing what you send through our forms' },
  { category: 'Email delivery', purpose: 'Sending the email you asked for' },
  { category: 'Analytics and advertising', purpose: 'Only if you allow those cookies' },
];

export const SHARED_SECURITY: DetailTile[] = [
  {
    title: 'What we take care of',
    text: 'On this website and the information you send through it.',
    points: [
      'Encrypted connections and security headers',
      'Server-side checks on form input',
      'Limits on repeated requests',
      'No direct browser access to stored form data',
    ],
  },
  {
    title: 'What you can do',
    text: 'A few habits that protect you and your business.',
    points: [
      'Use a unique password and a password manager',
      'Never send passwords or card numbers by email or form',
      'Check that our email ends in @scalric.com',
      'Report anything that looks wrong',
    ],
  },
];

export const TRUST_MORE_FAQ: Question[] = [
  {
    q: 'Where can I read how personal data is used?',
    a: 'In the privacy policy. It covers what we collect, why, who sees it, how long we keep it and your rights in your country.',
  },
  {
    q: 'Do cookies run before I choose?',
    a: 'Only what the site needs to work. Analytics and marketing cookies stay off until you allow them.',
  },
  {
    q: 'How do I report a security problem?',
    a: 'Email us with the subject "Security report" or choose the security topic on the contact form. Include the page address, the steps to repeat it and the effect you expect.',
  },
];

/* ------------------------------------------------------------- Newsroom */

export const MEDIA_HELP: DetailTile[] = [
  {
    title: 'Company background',
    text: 'Who Scalric is and what we offer.',
    points: ['Fact sheet', 'Approved description', 'Industries and product types'],
  },
  {
    title: 'Interviews and comment',
    text: 'Tell us the topic and your deadline.',
    points: [
      'Software for service businesses',
      'AI with human review',
      'Industry problems we build against',
    ],
  },
  {
    title: 'Images and brand',
    text: 'Files and guidance for publication.',
    points: ['Wordmark downloads', 'Colour references', 'Naming guidance'],
  },
];

export const BRAND = {
  colours: [
    { name: 'Scalric blue', hex: '#1155D9', className: 'bg-brand-600' },
    { name: 'Deep blue', hex: '#0B3FB8', className: 'bg-[#0b3fb8]' },
    { name: 'Sky blue', hex: '#3F8CFF', className: 'bg-[#3f8cff]' },
    { name: 'Ink', hex: '#14213D', className: 'bg-[#14213d]' },
  ],
  rules: [
    { title: 'Write the name', text: 'Scalric, with one capital S.' },
    { title: 'Keep the shape', text: 'Do not stretch, recolour or add effects to the wordmark.' },
    { title: 'Give it room', text: 'Leave clear space around the logo and keep it legible.' },
    {
      title: 'No implied endorsement',
      text: 'Do not use the logo in a way that suggests we back a product or view.',
    },
  ] satisfies Tile[],
};

/* -------------------------------------------------------------- Careers */

export const CAREER_REASONS: Tile[] = [
  {
    title: 'Work that is used',
    text: 'The people on the other end run clinics, kitchens, studios and job sites. Good work shows quickly.',
  },
  {
    title: 'Range of problems',
    text: `${INDUSTRIES.length} industries mean new questions to understand, not the same screen forever.`,
  },
  {
    title: 'AI with judgement',
    text: 'Build assistants that are useful and know where a person has to decide.',
  },
  {
    title: 'Products and client work',
    text: 'Our own SaaS and AI-native products sit beside custom builds and consultancy, so you see both.',
  },
  {
    title: 'Four country markets',
    text: 'Software for the United States, the United Kingdom, Australia and India, each with its own rules and language.',
  },
  {
    title: 'Care is part of the job',
    text: 'Privacy, accessibility and honest wording are things we design for, not add at the end.',
  },
];

export const CAREER_AREAS: DetailTile[] = [
  {
    title: 'Software engineering',
    text: 'The platforms behind the products.',
    points: ['Web and mobile apps', 'APIs and integrations', 'Reliability and security'],
  },
  {
    title: 'AI and data',
    text: 'Assistants that do a job well.',
    points: ['Automation and agents', 'Evaluation and safety checks', 'Data pipelines'],
  },
  {
    title: 'Product and design',
    text: 'Making busy work obvious.',
    points: ['User research', 'Interface design', 'Content and accessibility'],
  },
  {
    title: 'Consulting and success',
    text: 'Helping businesses get value.',
    points: ['Discovery and planning', 'Onboarding and training', 'Customer support'],
  },
];

export const APPLICATION = {
  include: [
    'A CV in PDF form, ideally two pages or fewer',
    'The kind of role or work you want',
    'One or two examples: a product, project, repository or case',
    'Your location and when you could start',
  ],
  leaveOut: [
    'Identity or passport numbers',
    'Bank or card details',
    'Passwords or access keys',
    'Health or other sensitive personal information',
  ],
};

/* -------------------------------------------------------------- Contact */

/** Where each kind of enquiry goes: a page or the form, and the mailbox behind it. */
export const CONTACT_ROUTES: { title: string; text: string; href: string; email: string }[] = [
  {
    title: 'Sales and demos',
    text: 'Which products suit your business, custom builds and AI consultancy.',
    href: '/contact/?topic=products#message',
    email: CONTACT.general,
  },
  {
    title: 'Support',
    text: 'Help with an account. Say which product, what happened and when.',
    href: '/contact/?topic=support#message',
    email: CONTACT.general,
  },
  {
    title: 'Media',
    text: 'Press questions, interviews and brand files.',
    href: '/contact/?topic=media#message',
    email: CONTACT.general,
  },
  {
    title: 'Partners',
    text: 'Technology, reseller and referral ideas.',
    href: '/contact/?topic=partnership#message',
    email: CONTACT.general,
  },
  {
    title: 'Careers',
    text: 'Open roles, how we hire and the talent network.',
    href: '/careers/',
    email: CONTACT.careers,
  },
  {
    title: 'Security reports',
    text: 'Report a weakness privately so it can be fixed.',
    href: '/company/trust/#report',
    email: CONTACT.general,
  },
];

export const CONTACT_MORE_FAQ: Question[] = [
  {
    q: 'What helps you reply well the first time?',
    a: 'The type of business, roughly how big it is, the tools you use today, what is going wrong and when you want it solved.',
  },
  {
    q: 'What happens to the details I send?',
    a: 'We use them to answer you and keep contact requests for up to 24 months after our last conversation, as set out in the privacy policy.',
  },
  {
    q: 'Can I ask for a product demo?',
    a: 'Yes. Choose the topic "A product or demo" and tell us your type of business and which product or problem you have in mind.',
  },
  {
    q: 'How will you reply?',
    a: 'By email, to the address you give, with a suggested next step.',
  },
];
