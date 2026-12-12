import type { CountryCode } from '@/lib/countries';
import { CONTACT } from './config';

export type LegalSlug = 'privacy' | 'terms' | 'cookies' | 'accessibility';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  /** A comparison table shown after the paragraphs and items. */
  table?: { caption: string; head: string[]; rows: string[][] };
}

export interface LegalDoc {
  slug: LegalSlug;
  /** Page <title>, 50 to 60 characters. */
  seoTitle: string;
  /** Meta description, 120 to 158 characters. */
  description: string;
  h1: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_SLUGS: LegalSlug[] = ['privacy', 'terms', 'cookies', 'accessibility'];

/** The privacy law that applies to visitors of each country site, in plain words. */
const REGIME: Record<CountryCode, { law: string; rights: string[]; regulator: string }> = {
  us: {
    law: 'US state privacy laws such as the California Consumer Privacy Act (CCPA/CPRA)',
    rights: [
      'Know what personal information we collect and why',
      'Access and delete your personal information',
      'Correct inaccurate information',
      'Opt out of the sale or sharing of your personal information. We do not sell it, and you can use "Do not sell or share my personal information" in the cookie notice at any time',
      'Not be treated unfairly for using these rights',
    ],
    regulator: 'your state attorney general',
  },
  uk: {
    law: 'the UK GDPR and the Data Protection Act 2018',
    rights: [
      'Be informed about how we use your data',
      'Access, correct or erase your data',
      'Restrict or object to our processing',
      'Data portability',
      'Withdraw consent at any time, without affecting earlier processing',
    ],
    regulator: 'the Information Commissioner’s Office (ico.org.uk)',
  },
  au: {
    law: 'the Privacy Act 1988 and the Australian Privacy Principles',
    rights: [
      'Ask what personal information we hold about you',
      'Ask us to correct it',
      'Ask how to complain about a breach of the Australian Privacy Principles',
      'Deal with us anonymously or under a pseudonym where it is lawful and practical',
    ],
    regulator: 'the Office of the Australian Information Commissioner (oaic.gov.au)',
  },
  in: {
    law: 'the Digital Personal Data Protection Act, 2023 (DPDP Act)',
    rights: [
      'Access a summary of the personal data we process',
      'Correct, complete or update your data, or have it erased',
      'Withdraw your consent as easily as you gave it',
      'Grievance redressal, and nominating someone to exercise your rights on your behalf',
    ],
    regulator: 'the Data Protection Board of India',
  },
};

/** The privacy law, rights and regulator for one country site, for pages outside /legal/. */
export const privacyRegime = (country: CountryCode) => REGIME[country];

function privacy(country: CountryCode): LegalDoc {
  const r = REGIME[country];
  return {
    slug: 'privacy',
    seoTitle: 'Privacy Policy: How Scalric Handles Your Data',
    description:
      'What personal data Scalric collects on this website, why, how long we keep it, who sees it and how to use your privacy rights. Plain language, no small print.',
    h1: 'Privacy policy',
    intro:
      'This policy explains what personal data Scalric collects when you use this website, why we collect it, and the choices you have. It covers scalric.com and its country versions. Our products have their own terms and privacy notices.',
    sections: [
      {
        id: 'in-short',
        heading: 'In short',
        items: [
          'We never sell your personal data.',
          'We collect only what a form needs to do what you asked, such as send a newsletter, answer a request or register you for an event.',
          'Analytics and marketing cookies stay off until you allow them, and you can change your choice at any time.',
          `You can ask to see, correct or delete your data by emailing ${CONTACT.privacy}.`,
        ],
      },
      {
        id: 'who-we-are',
        heading: 'Who we are',
        paragraphs: [
          `Scalric is the controller of the personal data described here. For visitors to this country site we follow ${r.law}.`,
          `Questions about this policy or your data: ${CONTACT.privacy}.`,
        ],
      },
      {
        id: 'what-we-collect',
        heading: 'What we collect',
        items: [
          'Details you give us: your email address when you subscribe to the newsletter, and your name, company, phone and message when you book a demo, start a trial or contact us.',
          'Technical data: pages visited, device, browser and approximate location from your IP address at the network edge. We do not store your full IP address.',
          'Event registration details: your name, work email, company and industry when you register for a webinar, workshop or other event, and whether you chose to hear about future events.',
          'Cookie choices: a record of what you agreed to and when, so we can prove consent and respect it.',
          'Searches that find nothing: only if you allow analytics cookies, the words typed into the site search when it has no result. We discard entries that look like an email address, link, number or personal description. Please do not type personal or health details into the search box.',
          'Analytics and marketing data, only if you allow those cookies. See the cookie policy.',
        ],
      },
      {
        id: 'at-a-glance',
        heading: 'What we use it for, at a glance',
        paragraphs: ['The same information in one place, by the thing you did on the site.'],
        table: {
          caption: 'Personal data by activity, purpose and how long we keep it',
          head: ['When you', 'What we collect', 'Why', 'How long'],
          rows: [
            [
              'Subscribe to the newsletter',
              'Email address',
              'To send the newsletter, with your consent',
              'Until you unsubscribe',
            ],
            [
              'Book a demo, start a trial or contact us',
              'Name, company, phone, message',
              'To reply and set up what you asked for',
              'Up to 24 months after our last conversation',
            ],
            [
              'Register for an event',
              'Name, work email, company, industry',
              'To run the event and send joining details. Marketing only if you tick the box',
              'Up to 24 months after the event',
            ],
            [
              'Apply for a role or join the talent network',
              'Name, email, CV and interview notes',
              'To consider you for work with us',
              'Up to 12 months',
            ],
            [
              'Search the site and get no result',
              'The search words, after filtering',
              'To decide which pages to add. Only with analytics consent',
              'See the cookie policy',
            ],
            [
              'Choose your cookie settings',
              'Your choices and the time you made them',
              'To respect and prove your consent',
              '6 months',
            ],
            [
              'Visit the site',
              'Pages visited, device, browser, approximate location',
              'To keep the site secure and working. Analytics only with consent',
              'See the cookie policy',
            ],
          ],
        },
      },
      {
        id: 'why-we-use-it',
        heading: 'Why we use it',
        items: [
          'To send the newsletter you asked for. Your consent is the basis, and every email has an unsubscribe link.',
          'To answer demo, trial and contact requests. This is needed to respond to you.',
          'To keep the site secure, fast and working. This is our legitimate interest.',
          'To understand which pages help and to measure advertising, only with your consent.',
        ],
      },
      {
        id: 'who-sees-it',
        heading: 'Who sees it',
        paragraphs: [
          'We never sell your personal data. We share it only with service providers who work for us under contract: hosting and content delivery, our database provider, email delivery, and analytics or advertising tools you have allowed. They may only use it to provide their service to us.',
          'We may also disclose data when the law requires it, or to protect the rights, safety or property of Scalric and others.',
          'If Scalric is involved in a merger, acquisition or sale of assets, personal data may transfer to the new owner, who must honour this policy.',
        ],
      },
      {
        id: 'marketing-choices',
        heading: 'Marketing choices',
        paragraphs: [
          'We email you about our news, events and guides only if you subscribed or ticked a box asking for it. Every email has an unsubscribe link, and you can also write to us to stop. Unsubscribing does not affect messages we need to send about something you asked for, such as event joining details.',
        ],
      },
      {
        id: 'cookies-and-tracking',
        heading: 'Cookies and similar technologies',
        paragraphs: [
          'Necessary cookies keep the site working and remember your choices. Analytics and marketing cookies are off until you allow them, and no analytics or advertising tag loads before then. The cookie policy lists each cookie, what it does and how long it lasts.',
        ],
      },
      {
        id: 'automated-decisions',
        heading: 'Automated decisions and AI',
        paragraphs: [
          'We do not make decisions about visitors to this website using automated processing that has legal or similarly significant effects. Our AI products work for our customers under their own terms and privacy notices, and a person reviews what they draft.',
        ],
      },
      {
        id: 'how-long',
        heading: 'How long we keep it',
        items: [
          'Newsletter subscribers: until you unsubscribe, then only a minimal record so we do not email you again.',
          'Demo, trial and contact requests: up to 24 months after our last conversation.',
          'Event registrations: up to 24 months after the event, or until you ask us to delete them.',
          'Cookie consent record: 6 months, then we ask again.',
        ],
      },
      {
        id: 'job-applicants',
        heading: 'Job applicants and the talent network',
        paragraphs: [
          'When you apply for a role or join the talent network, we use what you send, such as your name, email address, CV and our notes from interviews, only to consider you for work with us. We rely on the steps you ask us to take before a contract, and on your consent for the talent network.',
        ],
        items: [
          'Applications: kept for up to 12 months after the role is filled or closed, unless you become an employee or the law requires longer.',
          'Talent network: kept for up to 12 months, or until you ask us to remove you.',
          `To withdraw an application or leave the list, email ${CONTACT.careers}.`,
        ],
      },
      {
        id: 'your-rights',
        heading: 'Your rights',
        paragraphs: ['Depending on where you live, you can:'],
        items: r.rights,
      },
      {
        id: 'use-your-rights',
        heading: 'How to use your rights or complain',
        paragraphs: [
          `Email ${CONTACT.privacy} and tell us what you would like us to do. We may ask you to confirm who you are so we do not give your data to someone else. We reply within 30 days. If you are not happy with our answer, you can complain to ${r.regulator}.`,
        ],
      },
      {
        id: 'security',
        heading: 'Security and transfers',
        paragraphs: [
          'Data is encrypted in transit and access is limited to people who need it. Our forms check what is sent, limit how often they can be used and filter automated spam before anything is stored.',
          'Our providers may process data in other countries. Where they do, we rely on contractual safeguards that protect it to the standard required where you live.',
          'If we ever find a breach that puts your data at risk, we will tell you and the regulator where the law requires it.',
        ],
      },
      {
        id: 'children',
        heading: 'Children',
        paragraphs: ['This website is for businesses and is not aimed at children under 16.'],
      },
      {
        id: 'changes',
        heading: 'Changes',
        paragraphs: [
          'When we change this policy in a way that matters, we update the date at the top of this page and, where the law requires it, tell you directly.',
        ],
      },
    ],
  };
}

const TERMS: LegalDoc = {
  slug: 'terms',
  seoTitle: 'Website Terms of Use | Scalric',
  description:
    'The terms for using the Scalric website: acceptable use, content and intellectual property, liability and how product agreements relate to these terms.',
  h1: 'Website terms of use',
  intro:
    'These terms cover your use of the Scalric website. Scalric products and services are provided under their own agreements, which take priority for those products.',
  sections: [
    {
      id: 'acceptance',
      heading: 'Using this website',
      paragraphs: [
        'By using this website you agree to these terms. If you do not agree, please do not use it.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      paragraphs: ['You agree not to:'],
      items: [
        'Break the law or infringe anyone’s rights',
        'Try to gain unauthorised access to the site, our systems or other users’ data',
        'Introduce malware, or overload the site with automated requests',
        'Scrape the site at scale or copy it to build a competing service',
        'Submit false, misleading or someone else’s personal information through our forms',
      ],
    },
    {
      id: 'content',
      heading: 'Our content and intellectual property',
      paragraphs: [
        'The site design, text, graphics, logos and software are owned by Scalric or its licensors and are protected by copyright and trade mark law. You may view and share links to pages for your own business use. You may not copy, modify or redistribute our content without written permission.',
      ],
    },
    {
      id: 'information',
      heading: 'Accuracy of information',
      paragraphs: [
        'We work to keep the information accurate, but the site is general information, not professional advice. Features, availability and prices shown here can change. Figures are sourced or labelled as illustrative. The price in your order or agreement is the price that applies.',
      ],
    },
    {
      id: 'links',
      heading: 'Links to other sites',
      paragraphs: [
        'We link to third-party sites for your convenience. We do not control them and are not responsible for their content or privacy practices.',
      ],
    },
    {
      id: 'liability',
      heading: 'Liability',
      paragraphs: [
        'The site is provided "as is". To the extent the law allows, Scalric is not liable for indirect or consequential loss arising from your use of the site. Nothing here limits liability that cannot be limited by law, including for death or personal injury caused by negligence, or for fraud.',
      ],
    },
    {
      id: 'law',
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by the laws that apply to the Scalric company serving your country site, and its courts have jurisdiction, except where consumer law gives you the right to bring a claim where you live.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes and contact',
      paragraphs: [
        `We may update these terms. The date at the top of the page shows the latest version. Questions: ${CONTACT.legal}.`,
      ],
    },
  ],
};

export const COOKIE_TABLE: { name: string; purpose: string; category: string; duration: string }[] =
  [
    {
      name: 'scalric_consent',
      purpose: 'Remembers your cookie choices and when you made them',
      category: 'Necessary',
      duration: '6 months',
    },
    {
      name: 'scalric_country',
      purpose: 'Remembers the country site you chose',
      category: 'Necessary',
      duration: '1 year',
    },
    {
      name: 'scalric_banner_ai_scribe_v1',
      purpose:
        'Remembers that you closed the announcement bar (kept in your browser, not sent to us)',
      category: 'Necessary',
      duration: 'Until cleared',
    },
    {
      name: '_ga, _ga_*, _gid',
      purpose: 'Google Analytics: counts visits and shows which pages are used',
      category: 'Analytics',
      duration: 'Up to 2 years',
    },
    {
      name: '_gcl_*, _fbp, _fbc',
      purpose: 'Measures advertising on Google and Meta and links ad clicks to sign-ups',
      category: 'Marketing',
      duration: 'Up to 90 days',
    },
  ];

const COOKIES: LegalDoc = {
  slug: 'cookies',
  seoTitle: 'Cookie Policy: What Scalric Stores and Why',
  description:
    'Which cookies the Scalric website uses, what each one does and how long it lasts. Non-essential cookies stay off until you agree, and you can change your mind.',
  h1: 'Cookie policy',
  intro:
    'Cookies are small files a website stores in your browser. We use as few as we can, and anything that is not strictly necessary stays off until you say yes.',
  sections: [
    {
      id: 'your-choice',
      heading: 'Your choice',
      paragraphs: [
        'The first time you visit, the cookie notice asks you to accept all, reject non-essential, or choose. Accepting and rejecting are equally easy. Your choice lasts 6 months, then we ask again. You can change it at any time with the button on this page or the "Cookie settings" link in the footer. Turning a category off also removes the cookies it already set.',
      ],
    },
    {
      id: 'categories',
      heading: 'The three kinds we use',
      items: [
        'Necessary: needed for the site to work and to remember your choices. Always on.',
        'Analytics: help us see which pages are useful. Off until you agree.',
        'Marketing: measure our advertising and show you more relevant ads. Off until you agree.',
      ],
    },
    {
      id: 'list',
      heading: 'Cookies we use',
      paragraphs: [
        'Analytics and marketing cookies are set by Google and Meta tools, and only load after you agree.',
      ],
    },
    {
      id: 'browser',
      heading: 'Controlling cookies in your browser',
      paragraphs: [
        'You can also block or delete cookies in your browser settings. Blocking necessary cookies means we cannot remember your choices, so the notice may reappear.',
      ],
    },
    {
      id: 'more',
      heading: 'More information',
      paragraphs: [`See the privacy policy for how we use data, or email ${CONTACT.privacy}.`],
    },
  ],
};

const ACCESSIBILITY: LegalDoc = {
  slug: 'accessibility',
  seoTitle: 'Accessibility Statement | Scalric Website',
  description:
    'Scalric’s commitment to an accessible website: the WCAG 2.2 AA standard we build to, what we have done, known gaps and how to report a barrier.',
  h1: 'Accessibility statement',
  intro:
    'We want everyone to be able to use the Scalric website, including people who use assistive technology. This statement says what we do, where we fall short, and how to reach us.',
  sections: [
    {
      id: 'standard',
      heading: 'Our standard',
      paragraphs: [
        'We build to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We test with a keyboard, a screen reader and automated tools, and check every new page before release.',
      ],
    },
    {
      id: 'what-we-do',
      heading: 'What we do',
      items: [
        'Every page works with a keyboard alone, with a visible focus indicator and a "Skip to main content" link',
        'One main heading per page and a logical heading order',
        'Menus can be opened with Enter, Space and arrow keys, and closed with Escape',
        'Text and controls meet colour-contrast requirements',
        'Images have text alternatives, and decorative images are hidden from screen readers',
        'Moving content can be paused, and motion is reduced if your device asks for it',
        'Forms have labels, clear errors and announce their result',
        'Pages reflow on small screens and when text is enlarged',
      ],
    },
    {
      id: 'known-issues',
      heading: 'Known limitations',
      paragraphs: [
        'We are still reviewing some areas. Embedded third-party content, such as videos from other providers, may not fully meet the standard. We will fix issues we find and list any that remain here.',
      ],
    },
    {
      id: 'feedback',
      heading: 'Tell us about a barrier',
      paragraphs: [
        `If something on this site is hard to use, email ${CONTACT.accessibility}. Please include the page address and what you were trying to do. We reply within 5 working days and will offer another way to get the information if we cannot fix it quickly.`,
      ],
    },
    {
      id: 'enforcement',
      heading: 'If you are not satisfied',
      paragraphs: [
        'If our reply does not resolve your concern, you can contact the accessibility or equality body in your country.',
      ],
    },
  ],
};

export function legalDoc(slug: string, country: CountryCode): LegalDoc | null {
  switch (slug) {
    case 'privacy':
      return privacy(country);
    case 'terms':
      return TERMS;
    case 'cookies':
      return COOKIES;
    case 'accessibility':
      return ACCESSIBILITY;
    default:
      return null;
  }
}
