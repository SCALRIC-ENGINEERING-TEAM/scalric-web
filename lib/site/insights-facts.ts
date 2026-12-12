/**
 * Insights content. Articles, authors and reports stay empty until real, sourced pieces exist:
 * a page with nothing to read is kept out of search and the sitemap, and says so honestly.
 * The admin (scalric-api posts module) and Scalric One will fill these lists.
 *
 * Every piece lives at exactly one address. Case studies stay under Services and news under the
 * Newsroom; Insights links to them and never copies them.
 */
import { INDUSTRIES } from './catalog';
import { LAUNCH_ARTICLES } from './insights-articles';

export interface Topic {
  slug: string;
  name: string;
  /** Industry slug, or null for the cross-industry AI topic. */
  industry: string | null;
  /** Working pillar title. Hypothesis until keyword research confirms it. */
  pillar: string;
  intro: string;
  covers: string[];
  /** Products that pair with the topic: industry slug and product slug. */
  products: { industry: string; product: string }[];
}

export const TOPICS: Topic[] = [
  {
    slug: 'clinic-appointment-automation',
    name: 'Healthcare',
    industry: 'healthcare-medical',
    pillar: 'Appointment and patient communication automation for clinics',
    intro: 'Fewer missed calls, fewer no-shows and less paperwork for clinics and practices.',
    covers: [
      'Reducing no-shows',
      'Reminder timing',
      'Waitlists',
      'Intake forms',
      'Careful messaging',
    ],
    products: [
      { industry: 'healthcare-medical', product: 'patient-engage' },
      { industry: 'healthcare-medical', product: 'voice-receptionist' },
      { industry: 'healthcare-medical', product: 'ai-scribe' },
    ],
  },
  {
    slug: 'digital-operations-for-schools',
    name: 'Education',
    industry: 'education-training',
    pillar: 'Digital operations for schools and training providers',
    intro: 'Timetables, families and admissions without the admin.',
    covers: ['Admissions workflows', 'Parent communication', 'Scheduling', 'Reporting'],
    products: [
      { industry: 'education-training', product: 'scalric-academy' },
      { industry: 'education-training', product: 'lesson-scheduler' },
      { industry: 'education-training', product: 'front-desk-ai' },
    ],
  },
  {
    slug: 'sports-facility-management',
    name: 'Sports and fitness',
    industry: 'sports-fitness',
    pillar: 'Managing sports facilities and academies',
    intro: 'Bookings, memberships and coaching schedules that run themselves.',
    covers: ['Bookings', 'Memberships', 'Coaching schedules', 'Payments'],
    products: [
      { industry: 'sports-fitness', product: 'scalric-fit' },
      { industry: 'sports-fitness', product: 'retention-ai' },
      { industry: 'sports-fitness', product: 'front-desk-ai' },
    ],
  },
  {
    slug: 'travel-business-operations',
    name: 'Travel and tourism',
    industry: 'travel-tourism',
    pillar: 'Operations software for travel businesses',
    intro: 'Itineraries, suppliers and customer messages in one place.',
    covers: ['Itinerary workflows', 'Supplier management', 'Customer communication'],
    products: [],
  },
  {
    slug: 'run-a-home-services-business',
    name: 'Home services',
    industry: 'home-property',
    pillar: 'Running a home services business digitally',
    intro: 'Quote faster, schedule jobs and get paid on time.',
    covers: ['Job scheduling', 'Quotes', 'Dispatch', 'Reviews'],
    products: [],
  },
  {
    slug: 'digital-tools-for-restaurants',
    name: 'Restaurants',
    industry: 'restaurants-food',
    pillar: 'Digital tools for restaurants',
    intro: 'Reservations, ordering and staff scheduling without the juggling.',
    covers: ['Reservations', 'Ordering', 'Staff scheduling', 'Loyalty'],
    products: [],
  },
  {
    slug: 'ai-in-business-operations',
    name: 'AI in business',
    industry: null,
    pillar: 'AI in business operations',
    intro: 'Where AI helps a small team, where it does not, and how to buy it safely.',
    covers: ['AI assistants', 'Automation', 'Data readiness', 'Buying AI safely'],
    products: [{ industry: 'healthcare-medical', product: 'ai-scribe' }],
  },
];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
export const topicPath = (t: Topic) => `/insights/${t.slug}/`;

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  /** 4:5 portrait. */
  photo: string;
  linkedin?: string;
  /** A team byline rather than a named person. */
  team?: boolean;
}

/** Named people need a photo and a short bio; until they are confirmed, pieces carry the team byline. */
export const AUTHORS: Author[] = [
  {
    slug: 'scalric-editorial-team',
    name: 'Scalric Editorial Team',
    role: 'Product and content team',
    bio: 'The Scalric team writes practical guides on bookings, orders and daily operations for the industries our software serves.',
    photo: '/images/services-team.webp',
    team: true,
  },
];
export const getAuthor = (slug: string) => AUTHORS.find((a) => a.slug === slug);
export const authorPath = (a: Author) => `/insights/authors/${a.slug}/`;

export type ArticleKind = 'guide' | 'article' | 'checklist' | 'report';

export interface Article {
  slug: string;
  kind: ArticleKind;
  topic: string;
  title: string;
  /** The meta description, 120 to 158 characters. */
  excerpt: string;
  /** A direct answer in 40 to 60 words, shown at the top. */
  answer: string;
  industry: string;
  readTime: string;
  /** ISO date with time zone, for example 2026-12-07T09:00:00+00:00. */
  published: string;
  updated: string;
  author: string;
  reviewedBy?: { name: string; role: string; date: string };
  /** Cover in /public, 16:9. */
  image: string;
  imageAlt: string;
  body: {
    id: string;
    heading: string;
    paragraphs: string[];
    /** A real example or customer quote, only if true and permitted. */
    inPractice?: string;
    /** One contextual link after the section that earns it. */
    cta?: { label: string; href: string };
  }[];
  faq: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  /** Other pieces in the same cluster, by slug. */
  related: string[];
  /** Internal links used in the body, counted by the publish gate. */
  internalLinks: string[];
}

const RAW_ARTICLES: Article[] = LAUNCH_ARTICLES;

export const articlePath = (a: Article) =>
  a.kind === 'report' ? `/insights/reports/${a.slug}/` : `/insights/${a.topic}/${a.slug}/`;

/** Reasons an article may not go live. A post that fails cannot be published. */
export function publishProblems(a: Article): string[] {
  const problems: string[] = [];
  const title = a.title.length;
  if (title < 50 || title > 60) problems.push(`title is ${title} characters, needs 50 to 60`);
  if (a.excerpt.length < 120 || a.excerpt.length > 158)
    problems.push(`description is ${a.excerpt.length} characters, needs 120 to 158`);
  if (!getTopic(a.topic)) problems.push('topic is unknown');
  if (!getAuthor(a.author)) problems.push('author is missing or unknown');
  if (!a.published || !a.updated) problems.push('dates are missing');
  if (!a.imageAlt) problems.push('image has no alt text');
  if (a.internalLinks.length < 3) problems.push('fewer than 3 internal links');
  if (a.answer.split(/\s+/).length < 40 || a.answer.split(/\s+/).length > 60)
    problems.push('answer summary is not 40 to 60 words');
  if (new Set(RAW_ARTICLES.filter((x) => x.slug === a.slug)).size > 1)
    problems.push('duplicate slug');
  return problems;
}

export const ARTICLES: Article[] = RAW_ARTICLES.filter((a) => publishProblems(a).length === 0);
export const articlesIn = (topic: string) =>
  ARTICLES.filter((a) => a.topic === topic && a.kind !== 'report');
export const REPORTS = ARTICLES.filter((a) => a.kind === 'report');
export const GUIDES = ARTICLES.filter((a) => a.kind === 'guide');
export const findArticle = (topic: string, slug: string) =>
  ARTICLES.find((a) => a.topic === topic && a.slug === slug && a.kind !== 'report');
export const findReport = (slug: string) => REPORTS.find((a) => a.slug === slug);

export interface GlossaryEntry {
  slug: string;
  term: string;
  /** The one definition, used wherever the term appears. 40 to 60 words. */
  definition: string;
  why: string;
  example: string;
  misconception: string;
  related: string[];
  /** Product or guide the entry links to. */
  link?: { label: string; href: string };
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    slug: 'saas',
    term: 'SaaS',
    definition:
      'SaaS means software as a service. You use the software online and pay a regular fee, instead of buying it and installing it yourself. The provider looks after hosting, updates and security, and you sign in from any device with a connection.',
    why: 'It lowers the cost of starting, because there is nothing to install, and it means you always use the current version.',
    example:
      'A dental practice signs in to its booking system from the front desk and from home. When the provider releases an update, every user gets it the same day.',
    misconception:
      'SaaS is not always cheaper over time. Compare the full cost over several years, including extra users and modules.',
    related: ['ai-native-software', 'integration'],
    link: { label: 'Scalric SaaS products', href: '/products/' },
  },
  {
    slug: 'ai-native-software',
    term: 'AI-native software',
    definition:
      'AI-native software is built around AI from the start, so that it does a whole task, such as answering calls or drafting a clinical note, instead of adding an AI feature to an older product. A person stays in charge of anything important.',
    why: 'It can take over routine work rather than only speed it up, which is where small teams gain the most time.',
    example:
      'A receptionist assistant answers a call, books the appointment and sends a confirmation. When a caller asks something unusual, it hands over to a person.',
    misconception:
      'AI-native does not mean unsupervised. Good products show you what the AI did and let a person approve it.',
    related: ['ai-assistant', 'human-review'],
    link: { label: 'Scalric AI-native products', href: '/products/' },
  },
  {
    slug: 'ai-assistant',
    term: 'AI assistant',
    definition:
      'An AI assistant is software that uses artificial intelligence to do part of a job, such as answering a question, drafting a message or booking a time. Good assistants hand over to a person when a human is needed, and they show what they did.',
    why: 'It frees staff from repeat tasks, so they spend their time on the work that needs a person.',
    example:
      'A gym uses an assistant to answer common questions on its website. Questions about billing go to a staff member with the conversation attached.',
    misconception:
      'An assistant is only as good as the information you give it. It needs your own policies and prices, not generic answers.',
    related: ['human-review', 'ai-native-software'],
  },
  {
    slug: 'api',
    term: 'API',
    definition:
      'An API, or application programming interface, is the agreed way for two programs to exchange information. It defines what one program can ask for and how the other replies, so your booking system and your accounting software can share data without anyone typing it twice.',
    why: 'APIs are how separate tools become one working system, and they decide how easily you can switch tools later.',
    example:
      'When a client pays an invoice in your payments tool, an API tells your records system, which marks the invoice as paid.',
    misconception:
      'Having an API does not mean two tools already work together. Someone still has to build and test the connection.',
    related: ['integration', 'data-migration'],
    link: { label: 'Integrations and APIs', href: '/services/integrations-apis/' },
  },
  {
    slug: 'audit-log',
    term: 'Audit log',
    definition:
      'An audit log is a record of who did what in a system and when. It shows who viewed, changed or deleted a record. It lets you check changes, investigate problems and show that access to personal data is controlled.',
    why: 'Without a log, you cannot tell who changed a record or whether information was seen by someone who should not have seen it.',
    example:
      'A manager finds a wrong appointment time. The audit log shows which user changed it, and when.',
    misconception:
      'An audit log is not a backup. It records actions; it does not restore deleted data.',
    related: ['role-based-access', 'data-retention'],
    link: { label: 'Trust and security', href: '/company/trust/' },
  },
  {
    slug: 'consent',
    term: 'Consent',
    definition:
      'Consent is a person’s clear, informed agreement to how their data is used. It must be freely given, specific and easy to withdraw. Pre-ticked boxes and silence do not count, and people must be told what they are agreeing to.',
    why: 'Data protection rules in the countries we serve depend on a lawful basis for using personal data, and consent is one of them.',
    example:
      'A newsletter sign-up has an unticked box and a link to the privacy policy. The sign-up is stored with the date the person agreed.',
    misconception:
      'Consent is not the only lawful basis. Some processing is allowed for other reasons, so ask a qualified adviser which applies.',
    related: ['data-retention'],
    link: { label: 'Privacy policy', href: '/legal/privacy/' },
  },
  {
    slug: 'data-migration',
    term: 'Data migration',
    definition:
      'Data migration is moving your records, such as clients, appointments and price lists, from one system to another. A careful migration maps each field, tests with a sample, compares the records before and after, and keeps the original data until you confirm the result.',
    why: 'Migrations fail quietly when records are lost or changed, and the problem is often found weeks later.',
    example:
      'A clinic moves 10 years of client records. The team tests with a small batch, compares counts and spot-checks records before moving the rest.',
    misconception:
      'A migration is not just a copy. Different systems store the same information differently, so fields have to be mapped.',
    related: ['integration', 'api'],
    link: { label: 'Integrations and APIs', href: '/services/integrations-apis/' },
  },
  {
    slug: 'data-retention',
    term: 'Data retention',
    definition:
      'Data retention is how long information is kept before it is deleted. Good practice is to keep personal data no longer than you need it for the reason you collected it, and to say how long that is. Some records must be kept for a set time by law.',
    why: 'Keeping data you no longer need adds risk and cost, and keeping it too briefly can break legal duties.',
    example:
      'A business keeps contact messages for a stated period after the last conversation, then deletes them automatically.',
    misconception:
      'Keeping everything forever is not safer. More stored data means more to protect and more to lose in a breach.',
    related: ['consent', 'audit-log'],
    link: { label: 'Trust and security', href: '/company/trust/' },
  },
  {
    slug: 'human-review',
    term: 'Human review',
    definition:
      'Human review means a person checks and approves what software or AI produced before it is used or sent. It keeps important decisions and anything sensitive with people, and gives someone a clear responsibility for the result.',
    why: 'AI can be wrong while sounding certain. A review step catches mistakes before they reach a client or a record.',
    example:
      'An AI drafts a visit note while the clinician speaks. The clinician reads it, corrects it and signs it before it is saved.',
    misconception:
      'A review step only works if reviewing is easy. If checking takes longer than writing, people skip it.',
    related: ['ai-assistant', 'ai-native-software'],
    link: { label: 'AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
  },
  {
    slug: 'integration',
    term: 'Integration',
    definition:
      'An integration is a connection between two tools so that information entered in one appears in the other, without typing it twice. It can run in one direction or both, and it usually relies on an API.',
    why: 'Disconnected tools mean double entry, mistakes and out-of-date records.',
    example:
      'A new booking in the scheduling tool creates the client record in the billing tool, with no one re-typing the details.',
    misconception:
      'Integrations are not set-and-forget. When either tool changes, the connection may need updating.',
    related: ['api', 'data-migration'],
    link: { label: 'Integrations and APIs', href: '/services/integrations-apis/' },
  },
  {
    slug: 'no-show',
    term: 'No-show',
    definition:
      'A no-show is a client who books an appointment and neither attends nor cancels. Each one leaves an empty slot that could have gone to someone else. Reminders, easy rescheduling, deposits and a waitlist are the usual ways to reduce them.',
    why: 'Empty slots cost income and staff time, and in healthcare they delay care for other patients.',
    example:
      'A practice sends a reminder two days before and a second the morning of the visit, with a link to reschedule. Cancelled slots are offered to the waitlist.',
    misconception:
      'More reminders are not always better. Too many messages annoy clients, so timing and an easy reply matter more.',
    related: ['waitlist', 'recall'],
    link: { label: 'Patient Engage', href: '/products/healthcare-medical/patient-engage/' },
  },
  {
    slug: 'recall',
    term: 'Recall',
    definition:
      'A recall is a reminder sent to a client when they are due to return, such as for a check-up or a repeat service. Recalls are usually based on the date of the last visit and the interval that suits the service.',
    why: 'Many clients intend to return but forget. A timely recall keeps them coming back without any selling.',
    example:
      'Six months after a dental check-up, the client receives a message with a link to book their next one.',
    misconception:
      'A recall is not marketing. It is a reminder about care or service the client already needs.',
    related: ['no-show', 'waitlist'],
    link: { label: 'Patient Engage', href: '/products/healthcare-medical/patient-engage/' },
  },
  {
    slug: 'role-based-access',
    term: 'Role-based access',
    definition:
      'Role-based access gives each person access only to what their job needs. A receptionist, a manager and an owner each see different information and can do different things. Access changes when the role changes or the person leaves.',
    why: 'It limits the harm from mistakes and stolen passwords, and it is a basic protection for personal data.',
    example:
      'A front-desk user can book appointments but cannot export the full client list. Only the owner can change prices.',
    misconception:
      'Roles are not a one-time set-up. Review them regularly, especially when staff change jobs or leave.',
    related: ['audit-log', 'two-factor-authentication'],
    link: { label: 'Trust and security', href: '/company/trust/' },
  },
  {
    slug: 'two-factor-authentication',
    term: 'Two-factor authentication',
    definition:
      'Two-factor authentication adds a second check when you sign in, such as a code from an app or a text message, on top of your password. A stolen password alone is then not enough to get into the account.',
    why: 'Stolen or reused passwords are a common way into business accounts, and a second factor stops most of those attempts.',
    example:
      'After entering a password, the user types a six-digit code from their phone before the system lets them in.',
    misconception:
      'Not all second factors are equal. Codes from an app are generally safer than text messages, which can be intercepted.',
    related: ['role-based-access', 'audit-log'],
  },
  {
    slug: 'waitlist',
    term: 'Waitlist',
    definition:
      'A waitlist is a list of clients who want a slot if one becomes free. When someone cancels, software can offer the slot to the people on the list in order, so the gap is filled without staff making calls.',
    why: 'It turns cancellations into bookings instead of lost income.',
    example:
      'A client cancels a morning appointment. The system messages the first person on the list, who accepts with one tap.',
    misconception:
      'A waitlist is not a substitute for reminders. Fewer cancellations are better than faster refilling.',
    related: ['no-show', 'recall'],
    link: { label: 'Patient Engage', href: '/products/healthcare-medical/patient-engage/' },
  },
];

export const getTerm = (slug: string) => GLOSSARY.find((g) => g.slug === slug);
export const termPath = (g: GlossaryEntry) => `/insights/glossary/${g.slug}/`;

export const INSIGHT_TYPES = [
  { label: 'Guides', href: '/insights/#guides', text: 'In-depth pillar guides' },
  { label: 'Reports', href: '/insights/reports/', text: 'Industry data, with sources' },
  { label: 'Glossary', href: '/insights/glossary/', text: 'Plain-English terms' },
  {
    label: 'Case studies',
    href: '/services/case-studies/',
    text: 'Customer results, with permission',
  },
  { label: 'Event recordings', href: '/events/on-demand/', text: 'Sessions you missed' },
] as const;

export const topicIndustry = (t: Topic) => INDUSTRIES.find((i) => i.slug === t.industry);
