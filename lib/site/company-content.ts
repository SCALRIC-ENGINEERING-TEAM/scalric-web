/**
 * Copy for the company section. Only statements we can stand behind: no invented people, press
 * releases, job openings, certifications or customer figures. People, news and jobs live in
 * company-facts.ts.
 */
import { INDUSTRIES, PRODUCT_COUNT, VERTICAL_COUNT } from './catalog';
import { NEWSROOM_LIVE } from './company-facts';

export type CompanyPageKey = 'about' | 'leadership' | 'trust' | 'newsroom' | 'careers' | 'contact';

export interface PageMeta {
  path: string;
  /** Short name for the section navigation and breadcrumbs. */
  label: string;
  /** One line shown on the cross-links between company pages. */
  blurb: string;
  /** Page <title>, 50 to 60 characters. */
  seoTitle: string;
  /** Meta description, 120 to 158 characters. */
  description: string;
}

export const COMPANY_PAGES: Record<CompanyPageKey, PageMeta> = {
  about: {
    path: '/company/',
    label: 'About',
    blurb: 'Who we are and what we build',
    seoTitle: 'About Scalric: SaaS and AI Software for 6 Industries',
    description:
      'Scalric is a software company building SaaS and AI-native products for six industries, with custom software development and AI consultancy from one team.',
  },
  leadership: {
    path: '/company/leadership/',
    label: 'Leadership',
    blurb: 'What our leaders answer for',
    seoTitle: 'Scalric Leadership Team: Who Runs Our Software Company',
    description:
      'How leadership works at Scalric: what leaders answer for on product quality, AI oversight, data protection and customer outcomes, and how to reach them.',
  },
  trust: {
    path: '/company/trust/',
    label: 'Trust and security',
    blurb: 'How we protect your data',
    seoTitle: 'Scalric Security and Privacy: Trust and Data Protection',
    description:
      'How Scalric protects data: encrypted connections, consent-first cookies, validated forms, human review of AI output and a clear way to report a vulnerability.',
  },
  newsroom: {
    path: '/company/newsroom/',
    label: 'Newsroom',
    blurb: 'Company news and media contact',
    seoTitle: 'Scalric News: Press Releases, Facts and Media Contact',
    description:
      'Scalric company news and press information: key facts, an approved company description, logo downloads and a direct contact for media enquiries.',
  },
  careers: {
    path: '/careers/',
    label: 'Careers',
    blurb: 'Areas we hire in and how to apply',
    seoTitle: 'Careers at Scalric: Software, AI and Consulting Jobs',
    description:
      'Work on SaaS products, AI assistants and custom software at Scalric. See the areas we hire in, how applying works, open roles and how to send us your CV.',
  },
  contact: {
    path: '/contact/',
    label: 'Contact',
    blurb: 'Sales, support, partnerships and media',
    seoTitle: 'Contact Scalric: Software, AI Consultancy and Support',
    description:
      'Contact Scalric about SaaS and AI products, custom software development, AI consultancy, support, partnerships or media. Send a message or email our team.',
  },
};

export const COMPANY_ORDER: CompanyPageKey[] = [
  'about',
  'leadership',
  'newsroom',
  'careers',
  'contact',
  'trust',
];

/** Pages offered in section navigation. The newsroom joins once it has enough to show. */
export const companyPagesShown = (current?: CompanyPageKey) =>
  COMPANY_ORDER.filter((key) => key !== 'newsroom' || NEWSROOM_LIVE || current === 'newsroom');

export interface Tile {
  title: string;
  text: string;
  link?: { label: string; href: string };
}
export interface Step {
  title: string;
  text: string;
  /** What the other person walks away with. */
  outcome?: string;
}
export interface Question {
  q: string;
  a: string;
}

/* ---------------------------------------------------------------- About */

export const ABOUT = {
  eyebrow: 'About Scalric',
  title: 'Scalric builds SaaS and',
  highlight: 'AI software',
  intro:
    'Our mission is to take missed calls, quiet follow-ups and slow admin off the people who run service businesses, so they can look after the people in front of them.',
  facts: [
    { value: String(INDUSTRIES.length), label: 'industries' },
    { value: String(VERTICAL_COUNT), label: 'business types' },
    { value: String(PRODUCT_COUNT), label: 'products' },
    { value: '4', label: 'country sites' },
  ],
  process: [
    {
      title: 'Discovery',
      text: 'We start with your business, your users and the goal behind the request.',
      outcome: 'A goal we both agree on',
    },
    {
      title: 'Review',
      text: 'We look at the systems you have today and where the real gains are.',
      outcome: 'A view of where the gains are',
    },
    {
      title: 'Plan',
      text: 'You get a prioritised plan with clear stages and what each one delivers.',
      outcome: 'Stages in priority order',
    },
    {
      title: 'Build',
      text: 'We release in tested steps, so you see working software early.',
      outcome: 'Working software, early',
    },
    {
      title: 'Improve',
      text: 'We watch how it is used, learn from it and refine.',
      outcome: 'Changes based on real use',
    },
  ] satisfies Step[],
  faq: [
    {
      q: 'What kind of company is Scalric?',
      a: 'Scalric is a software company. We build SaaS and AI-native products for service businesses and also offer custom software development, integrations and AI consultancy.',
    },
    {
      q: 'Which industries does Scalric work in?',
      a: `Healthcare and medical, education and training, sports and fitness, travel and tourism, home and property services, and restaurants and food.`,
    },
    {
      q: 'Where is Scalric available?',
      a: 'We have country sites for the United States, the United Kingdom, Australia and India, each with its own currency, spelling and privacy information.',
    },
  ] satisfies Question[],
};

/* ----------------------------------------------------------- Leadership */

export const LEADERSHIP = {
  eyebrow: 'Leadership',
  title: 'Leadership that answers',
  highlight: 'for the work',
  intro:
    'Leading a software company means owning what the software does for the people who rely on it. These are the things our leadership is accountable for.',
  duties: [
    {
      title: 'Product quality',
      text: 'Each product should do its one job well, be easy to learn and keep working on a busy day.',
    },
    {
      title: 'Responsible AI',
      text: 'AI drafts, suggests and answers. People stay in charge of clinical, financial and other decisions that matter.',
    },
    {
      title: 'Data protection',
      text: 'Collect only what is needed, limit who can see it, and respect the privacy law where each customer is.',
    },
    {
      title: 'Honest claims',
      text: 'No invented customers, figures or certifications. Where a number comes from someone else, we name the source.',
    },
  ] satisfies Tile[],
};

/* ---------------------------------------------------- Trust and security */

export const TRUST = {
  eyebrow: 'Trust and security',
  title: 'Data protection you can',
  highlight: 'read in plain words',
  intro:
    'This page explains how we protect this website and the information you send us. It states what we do, and does not claim certifications we have not shown you.',
  measures: [
    {
      title: 'Encrypted connections',
      text: 'The website is served over HTTPS and tells browsers to keep using it.',
    },
    {
      title: 'Browser protections',
      text: 'Security headers limit framing by other sites, content-type guessing, referrer details and access to your camera, microphone and location.',
    },
    {
      title: 'Consent comes first',
      text: 'Analytics and marketing cookies stay off until you allow them, and you can change your mind at any time.',
      link: { label: 'Cookie policy', href: '/legal/cookies/' },
    },
    {
      title: 'Guarded forms',
      text: 'Form input is checked on the server, unexpected fields are refused and repeated attempts are limited.',
    },
    {
      title: 'No selling of data',
      text: 'We do not sell your personal data. Service providers may only use it to provide their service to us.',
      link: { label: 'Privacy policy', href: '/legal/privacy/' },
    },
    {
      title: 'Least access',
      text: 'The database that holds form submissions refuses direct access from the browser. Access is limited to people who need it.',
    },
  ] satisfies Tile[],
  ai: [
    { title: 'AI drafts', text: 'An assistant prepares the note, reply, quote or suggestion.' },
    {
      title: 'A person checks',
      text: 'You review and edit it. AI Scribe notes are always signed by the clinician.',
    },
    {
      title: 'You decide',
      text: 'Nothing that matters is treated as final just because software wrote it.',
    },
  ] satisfies Step[],
  report: [
    {
      title: 'Write to us',
      text: 'Email us with the subject "Security report", or choose the security topic on the contact form.',
    },
    {
      title: 'Describe the issue',
      text: 'Include the page address, the steps to repeat it and the effect you expect.',
    },
    {
      title: 'Protect others',
      text: 'Do not access other people’s data, disrupt the service or publish details before we have had a chance to fix it.',
    },
  ] satisfies Step[],
  faq: [
    {
      q: 'Is Scalric certified for HIPAA, ISO 27001 or SOC 2?',
      a: 'We do not claim a certification on this website. If your purchase depends on a particular standard, ask us and we will tell you exactly what is and is not in place.',
    },
    {
      q: 'Do you sell personal data?',
      a: 'No. We never sell personal data. The privacy policy explains what we collect, why and how long we keep it.',
    },
    {
      q: 'How do I ask for my data to be deleted?',
      a: 'Email us or use the contact form. The privacy policy for your country lists your rights and who you can complain to.',
    },
  ] satisfies Question[],
};

/* ------------------------------------------------------------- Newsroom */

export const NEWSROOM = {
  eyebrow: 'Scalric newsroom',
  title: 'Scalric news and',
  highlight: 'press information',
  intro:
    'Announcements, a media contact, key facts and brand files for journalists, partners and anyone writing about Scalric.',
  boilerplate: `Scalric is a software company that builds SaaS and AI-native products for service businesses, including clinics, academies, gyms, hotels, trades and restaurants. Its catalogue covers ${PRODUCT_COUNT} products across ${INDUSTRIES.length} industries, each shaped around one kind of work. The team also provides custom software development, integrations, data migration and AI consultancy. Scalric has country websites for the United States, the United Kingdom, Australia and India. Its brand line is Engineering the difference.`,
  assets: [
    { label: 'Logo, blue', format: 'PNG', file: '/brand/scalric-wordmark-blue.png', dark: false },
    {
      label: 'Logo, white',
      format: 'WebP',
      file: '/brand/scalric-wordmark-white.webp',
      dark: true,
    },
  ],
};

/* -------------------------------------------------------------- Careers */

export const CAREERS = {
  eyebrow: 'Software, AI and consulting jobs',
  title: 'Careers at',
  highlight: 'Scalric',
  intro:
    'Build software and AI that clinics, kitchens, studios and job sites use every working day.',
  areas: [
    {
      title: 'Software engineering',
      text: 'Web platforms, mobile apps, integrations and the services behind them.',
    },
    {
      title: 'AI and data',
      text: 'Assistants, automation and the checks that keep their output useful and safe.',
    },
    {
      title: 'Product and design',
      text: 'Turning a busy owner’s problem into screens that are obvious to use.',
    },
    {
      title: 'Consulting and customer success',
      text: 'Understanding a business, planning the work and helping it succeed after launch.',
    },
  ] satisfies Tile[],
  process: [
    { title: 'Apply', text: 'Send your CV and a short note about the work you want to do.' },
    { title: 'Screen', text: 'We read it and, if there is a fit, arrange a short first call.' },
    { title: 'Interview', text: 'Meet people you would work with and talk through real problems.' },
    { title: 'Task', text: 'A small, relevant exercise. We say how long it should take.' },
    {
      title: 'Offer',
      text: 'If it is a match, you receive the terms in writing before you decide.',
    },
  ] satisfies Step[],
  equalOpportunity:
    'Scalric is an equal opportunity employer. We consider every applicant on their skills and the work, without regard to race, colour, religion, caste, sex, gender identity, sexual orientation, pregnancy, national origin, age, disability, veteran status or any other characteristic protected by law. If you need an adjustment at any stage, tell us and we will help.',
  safety:
    'Protect yourself from fake job offers: we do not ask candidates to pay any fee, buy equipment from a named seller or share bank details to apply. Check that email comes from an address ending in @scalric.com.',
  faq: [
    {
      q: 'How do I apply when no role is listed?',
      a: 'Join the talent network on this page, or email your CV to our recruitment address with the kind of work you are looking for.',
    },
    {
      q: 'Do you take interns and recent graduates?',
      a: 'You are welcome to write to us. Tell us what you study or studied, what you have built and when you are available.',
    },
    {
      q: 'What should I leave out of my CV?',
      a: 'Leave out identity numbers, bank details, passwords and health information. We do not need them to consider you.',
    },
    {
      q: 'What happens after I apply?',
      a: 'We read your application and, if there is a fit, arrange a short first call. Then come interviews, a small relevant task and, if it is a match, terms in writing.',
    },
    {
      q: 'Will I ever be asked to pay to apply?',
      a: 'No. We do not ask candidates to pay a fee, buy equipment from a named seller or share bank details to apply. Check that our email ends in @scalric.com.',
    },
    {
      q: 'Can I ask for an adjustment during hiring?',
      a: 'Yes. If you need an adjustment at any stage, tell us and we will help.',
    },
  ] satisfies Question[],
};

/* -------------------------------------------------------------- Contact */

export const CONTACT_PAGE = {
  eyebrow: 'Sales, support, media and careers',
  title: 'Contact',
  highlight: 'Scalric',
  intro:
    'Send a message or email our team and we reply to the address you give. Pick a topic so it reaches the right people.',
  next: [
    { title: 'Choose a topic', text: 'It tells us who should read your message.' },
    {
      title: 'Describe the need',
      text: 'Two or three lines on the business, the problem and the goal are plenty.',
    },
    {
      title: 'We reply by email',
      text: 'We answer to the address you give and suggest a next step.',
    },
  ] satisfies Step[],
  faq: [
    {
      q: 'Which email should I use?',
      a: 'Use contact@scalric.com for products, services, support, partnerships and media, and recruiter@scalric.com for jobs.',
    },
    {
      q: 'What should I not send?',
      a: 'Do not send passwords, card numbers, identity numbers or patient information through the form or by email.',
    },
  ] satisfies Question[],
};
