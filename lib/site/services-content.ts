/**
 * Services zone. The service set follows the Services plan and must be confirmed against what
 * Scalric sells before launch. Nothing here states a price, duration, customer, result or
 * technology that is not confirmed: those blocks stay hidden until real material exists.
 */
export interface Service {
  slug: string;
  group: 'build' | 'help';
  /** Sentence-case label for menus and cards. */
  label: string;
  /** One line under the label in the menu: 6 to 10 words. */
  navLine: string;
  image: string;
  title: string;
  highlight: string;
  seoTitle: string;
  description: string;
  /** What the buyer gets, in one sentence. */
  outcome: string;
  problem: string;
  deliverables: { title: string; text: string }[];
  capabilities: { title: string; items: string[] }[];
  fit: string[];
  costDrivers: string[];
  /** Products that pair with the service: industry slug and product slug. */
  related: { industry: string; product: string }[];
  faq: { q: string; a: string }[];
}

export const SERVICES_HERO = {
  eyebrow: 'Services',
  title: 'Software and AI services for',
  highlight: 'service businesses',
  sub: 'Engineering, AI, design and support from one team, so your plan becomes working software.',
  description:
    'Scalric builds custom software, AI and automation, apps, integrations and data work for clinics, academies, gyms, travel firms, trades and restaurants.',
} as const;

const SHARED_FAQ: Service['faq'] = [
  {
    q: 'How is the work priced?',
    a: 'It depends on scope, team size and how long the work runs. After a first conversation we send a written proposal, so you see the cost before anything starts.',
  },
  {
    q: 'Who owns what we build?',
    a: 'Ownership of code and data is agreed in writing before work starts. Raise it in your first conversation and we will put it in the proposal.',
  },
  {
    q: 'How do you keep our data safe?',
    a: 'We agree what data we need and why, limit who can see it, and do not ask for patient or card details in the enquiry form. See our trust and security page for how we handle data.',
  },
  {
    q: 'What happens after launch?',
    a: 'We can stay on to fix, maintain and improve what we built. Support after launch is part of the proposal, not an afterthought.',
  },
];

export const SERVICES: Service[] = [
  {
    slug: 'product-engineering',
    group: 'build',
    label: 'Product engineering',
    navLine: 'Custom software built around how you work',
    image: '/images/services/svc-code-screen.webp',
    title: 'Custom software',
    highlight: 'built around how you work',
    seoTitle: 'Custom Software Product Development Services | Scalric',
    description:
      'Scalric designs and builds custom software for service businesses, in stages you can review. Talk to our team about what you need built.',
    outcome: 'Software made for your process, delivered in stages you can try and approve.',
    problem:
      'Off-the-shelf software does not fit how your business runs, so staff work around it with spreadsheets and email. Every workaround costs time and invites mistakes. You want one system that matches your process.',
    deliverables: [
      {
        title: 'A written scope',
        text: 'What will be built, what will not, and how we will know it is done.',
      },
      { title: 'Designs you approve', text: 'Screens and flows you review before we build them.' },
      {
        title: 'Working software in stages',
        text: 'Releases you can try with your own team and give feedback on.',
      },
      {
        title: 'A tested launch',
        text: 'Checks on every release, and help moving your team onto it.',
      },
    ],
    capabilities: [
      {
        title: 'What we build',
        items: [
          'Web platforms',
          'Internal tools',
          'Client portals',
          'Booking and scheduling systems',
        ],
      },
      {
        title: 'How we build',
        items: [
          'Small, reviewable releases',
          'Testing on every release',
          'Security and privacy designed in',
        ],
      },
    ],
    fit: [
      'No product fits your process',
      'You want a product of your own to run or sell',
      'Your spreadsheets have outgrown themselves',
    ],
    costDrivers: [
      'The number of workflows and user types',
      'How many systems it must connect to',
      'How fast you need it delivered',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'education-training', product: 'scalric-academy' },
    ],
    faq: [
      {
        q: 'When should we build instead of buying a product?',
        a: 'Buy a product when one fits your process. Build when your process is your advantage or no product fits. We will say honestly which applies.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'ai-automation',
    group: 'build',
    label: 'AI and automation',
    navLine: 'AI assistants and workflows for routine work',
    image: '/images/services/svc-ai-chip.webp',
    title: 'AI and automation',
    highlight: 'that take on routine work',
    seoTitle: 'AI Development and Business Process Automation | Scalric',
    description:
      'Scalric builds AI assistants and automated workflows that take over repeat tasks, with a person reviewing what matters. Talk to our team.',
    outcome: 'Repeat tasks handled automatically, with a person approving what matters.',
    problem:
      'Your team repeats the same steps every day: answering the same questions, copying data between tools, drafting the same messages. It is slow and tiring. You want that time back without losing control of what is sent.',
    deliverables: [
      {
        title: 'A map of the work',
        text: 'Which tasks suit automation and which should stay with people.',
      },
      {
        title: 'A working assistant or workflow',
        text: 'Built for one clear job, tested on real examples.',
      },
      {
        title: 'Human review built in',
        text: 'Anything important is approved by a person before it goes out.',
      },
      { title: 'Clear limits', text: 'What the assistant will and will not do, written down.' },
    ],
    capabilities: [
      {
        title: 'What we build',
        items: [
          'AI assistants for calls and messages',
          'Document and note drafting',
          'Automated reminders and follow-ups',
        ],
      },
      {
        title: 'How we keep it safe',
        items: [
          'Person approves important output',
          'Clear record of what was done',
          'Personal data kept to what is needed',
        ],
      },
    ],
    fit: [
      'Your team repeats the same steps daily',
      'Enquiries or paperwork pile up',
      'You want AI used carefully',
    ],
    costDrivers: [
      'How many tasks and tools are involved',
      'How much review you need',
      'The volume it must handle',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'voice-receptionist' },
      { industry: 'sports-fitness', product: 'front-desk-ai' },
    ],
    faq: [
      {
        q: 'Will AI make decisions without a person?',
        a: 'Not on anything important. We design each assistant so a person reviews and approves what matters.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'web-mobile-apps',
    group: 'build',
    label: 'Web and mobile apps',
    navLine: 'Fast websites and apps that win enquiries',
    image: '/images/services/consultancy.webp',
    title: 'Websites and apps',
    highlight: 'that customers use',
    seoTitle: 'Web and Mobile App Development Company | Scalric',
    description:
      'Scalric builds fast, accessible websites and mobile apps that are easy to find and turn visitors into enquiries. Talk to our team about yours.',
    outcome: 'A fast, accessible site or app that is easy to find and easy to use.',
    problem:
      'Your website is slow, dated or hard to update, or customers ask for an app you do not have. Visitors leave before they enquire, and your team cannot make changes without help.',
    deliverables: [
      {
        title: 'A clear structure',
        text: 'Pages and screens organised around what visitors want to do.',
      },
      {
        title: 'A fast, accessible build',
        text: 'Works on every device, for every visitor, and loads quickly.',
      },
      {
        title: 'Search-ready foundations',
        text: 'Titles, structure and data that search engines can read.',
      },
      { title: 'Easy updates', text: 'Your team can change content without a developer.' },
    ],
    capabilities: [
      {
        title: 'What we build',
        items: [
          'Business websites',
          'Customer and staff mobile apps',
          'Online booking and enquiry flows',
        ],
      },
      {
        title: 'Built in',
        items: ['Accessibility checks', 'Privacy-friendly analytics', 'Search-ready structure'],
      },
    ],
    fit: [
      'Your website is slow or hard to update',
      'Customers ask for an app',
      'You want more enquiries from search',
    ],
    costDrivers: [
      'The number of pages or screens',
      'Booking, payments or accounts',
      'Content and design work',
    ],
    related: [
      { industry: 'sports-fitness', product: 'scalric-fit' },
      { industry: 'education-training', product: 'scalric-academy' },
    ],
    faq: [
      {
        q: 'Can you improve our existing site instead of replacing it?',
        a: 'Often yes. We review what you have and tell you whether to improve it or start fresh.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'ui-ux-design',
    group: 'build',
    label: 'UI and UX design',
    navLine: 'Clear screens people can use without training',
    image: '/images/services/svc-meeting.webp',
    title: 'UI and UX design',
    highlight: 'people can use without training',
    seoTitle: 'UI and UX Design Services for Business Software | Scalric',
    description:
      'Scalric designs clear, accessible screens and flows for business software, tested with the people who use them. Talk to our team.',
    outcome: 'Screens and flows that staff and customers can use without training.',
    problem:
      'Your software is hard to learn, so staff make mistakes and customers give up. Support questions pile up because the screens do not explain themselves.',
    deliverables: [
      {
        title: 'A clear picture of users',
        text: 'Who uses it, what they are trying to do and where they get stuck.',
      },
      {
        title: 'Flows and wireframes',
        text: 'The steps for each task, drawn before any screen is polished.',
      },
      { title: 'A visual design', text: 'Consistent screens that are accessible and on brand.' },
      {
        title: 'Tested with real users',
        text: 'We watch people try it and fix what confuses them.',
      },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['User research', 'Flows and wireframes', 'Visual and interface design'],
      },
      {
        title: 'Standards',
        items: ['Accessibility checks', 'Design systems for consistency', 'Usability testing'],
      },
    ],
    fit: [
      'Staff struggle to learn your software',
      'Customers drop out of a form or booking',
      'You are building something new',
    ],
    costDrivers: [
      'The number of screens and user types',
      'How much research is needed',
      'Whether a design system is included',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'sports-fitness', product: 'scalric-fit' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'integrations-apis',
    group: 'build',
    label: 'Integrations and APIs',
    navLine: 'Connect your systems so data flows once',
    image: '/images/services/integration.webp',
    title: 'Integrations and APIs',
    highlight: 'so information flows once',
    seoTitle: 'Software Integration and API Development | Scalric',
    description:
      'Scalric connects the systems you already use and builds APIs, with checks before and after each data move. Talk to our team about your tools.',
    outcome: 'Your tools share information, so nobody types the same thing twice.',
    problem:
      'Your booking, billing and records live in different tools that do not talk to each other. Staff re-type information, and errors creep in. You need the systems connected without risking your data.',
    deliverables: [
      {
        title: 'A map of your systems',
        text: 'What you use, what data moves and where it gets stuck.',
      },
      { title: 'Working connections', text: 'Information flows between your tools automatically.' },
      {
        title: 'Safe data moves',
        text: 'We compare records before and after, and keep your originals.',
      },
      { title: 'Documentation', text: 'A plain description of what is connected and how.' },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['Connect existing tools', 'Build APIs', 'Move data between systems'],
      },
      {
        title: 'How we protect data',
        items: [
          'Limit what is shared',
          'Check records before and after',
          'Keep a record of changes',
        ],
      },
    ],
    fit: [
      'Your tools do not share information',
      'You are moving to a new system',
      'You need an API for your own software',
    ],
    costDrivers: [
      'The number of systems to connect',
      'The condition of your data',
      'How many records must move',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'patient-engage' },
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
    ],
    faq: [
      {
        q: 'Will we lose any data in a migration?',
        a: 'We plan the move in stages, compare records before and after, and keep your original data until you have confirmed the result.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'digital-transformation',
    group: 'help',
    label: 'Digital transformation consulting',
    navLine: 'Modernise how you run, one step at a time',
    image: '/images/services/svc-data.webp',
    title: 'Digital transformation',
    highlight: 'one step at a time',
    seoTitle: 'Digital Transformation Consulting for Businesses | Scalric',
    description:
      'Scalric helps service businesses modernise how they run in steps, starting where effort is greatest. Talk to our team about your plan.',
    outcome: 'A plan to modernise your operations in steps that pay for themselves.',
    problem:
      'Work still runs on paper, spreadsheets and memory, and you cannot stop the business to change it. You need a plan that starts with the biggest time drains and that your team will follow.',
    deliverables: [
      {
        title: 'A review of how work runs',
        text: 'Where time and money go today, from talking to the people who do it.',
      },
      { title: 'A ranked list of options', text: 'What to change first, and what to leave alone.' },
      { title: 'A staged plan', text: 'Steps, owners and what each needs, in plain language.' },
      {
        title: 'Help with the first step',
        text: 'If you want it, we help your team carry it out.',
      },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['Process review', 'Roadmaps in stages', 'Change support for your team'],
      },
      {
        title: 'How we work',
        items: [
          'We listen to the people who do the work',
          'Plain-language recommendations',
          'No tool pushed for its own sake',
        ],
      },
    ],
    fit: [
      'Work runs on paper or spreadsheets',
      'You want change without stopping the business',
      'You need a plan your team will follow',
    ],
    costDrivers: [
      'The size of the business and number of teams',
      'How much we review',
      'Whether you want help carrying out the plan',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'education-training', product: 'scalric-academy' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'ai-consultancy',
    group: 'help',
    label: 'AI consultancy and strategy',
    navLine: 'A practical AI plan for a small team',
    image: '/images/services/svc-consulting-boardroom.webp',
    title: 'AI consultancy',
    highlight: 'a practical plan for a small team',
    seoTitle: 'AI Consultancy and Strategy for Small Businesses | Scalric',
    description:
      'Scalric helps small teams find where AI will really help, with a readiness review, a plain plan and team training. Talk to our team.',
    outcome: 'A clear view of where AI will help your team, and where it will not.',
    problem:
      'You hear that AI could save time, but do not know where to start, what is safe or what is hype. You want honest advice that is not tied to selling you one tool.',
    deliverables: [
      {
        title: 'A readiness review',
        text: 'Where AI could help, and what must be in place first.',
      },
      {
        title: 'A plain-language plan',
        text: 'Steps, risks and what each needs, ranked by value.',
      },
      {
        title: 'Safe-use guidance',
        text: 'Rules for what staff may and may not put into AI tools.',
      },
      { title: 'Team training', text: 'Your team learns to use AI well and with care.' },
    ],
    capabilities: [
      { title: 'What we do', items: ['Readiness review', 'AI roadmap', 'Team training'] },
      {
        title: 'Our stance',
        items: [
          'Advice not tied to one tool',
          'People stay in charge of decisions',
          'Privacy considered from the start',
        ],
      },
    ],
    fit: [
      'You are unsure where to start with AI',
      'You want independent advice',
      'You need your team trained',
    ],
    costDrivers: ['Team size', 'How many areas we review', 'Whether training is included'],
    related: [
      { industry: 'healthcare-medical', product: 'ai-scribe' },
      { industry: 'sports-fitness', product: 'front-desk-ai' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'data-analytics',
    group: 'help',
    label: 'Data and analytics',
    navLine: 'Reports you can trust to run the business',
    image: '/images/services/svc-data.webp',
    title: 'Data and analytics',
    highlight: 'you can trust to decide',
    seoTitle: 'Data Analytics and Reporting Services for Business | Scalric',
    description:
      'Scalric turns your business data into clear reports and dashboards you can trust, with privacy built in. Talk to our team about your data.',
    outcome: 'Clear reports on what is happening in your business, from data you can trust.',
    problem:
      'Your numbers sit in different tools and never agree, so decisions rest on guesses. Building a report takes days, and nobody is sure it is right.',
    deliverables: [
      { title: 'A data review', text: 'What you collect, where it lives and how reliable it is.' },
      { title: 'Cleaned, joined data', text: 'One consistent set of numbers instead of several.' },
      { title: 'Dashboards and reports', text: 'The few figures you need, updated automatically.' },
      {
        title: 'Privacy by design',
        text: 'Personal data is limited and protected in every report.',
      },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['Data cleaning and joining', 'Dashboards', 'Regular reports'],
      },
      {
        title: 'Care with data',
        items: [
          'Personal data kept to what is needed',
          'Access limited by role',
          'Sources named in every report',
        ],
      },
    ],
    fit: [
      'Your numbers come from several tools',
      'Reports take days to build',
      'You want decisions based on facts',
    ],
    costDrivers: [
      'The number of data sources',
      'Condition of the data',
      'How many reports you need',
    ],
    related: [
      { industry: 'sports-fitness', product: 'scalric-fit' },
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'cloud-devops',
    group: 'help',
    label: 'Cloud and DevOps',
    navLine: 'Reliable hosting, releases and backups',
    image: '/images/services/svc-cloud.webp',
    title: 'Cloud and DevOps',
    highlight: 'for reliable, secure software',
    seoTitle: 'Cloud Migration and DevOps Services for Business | Scalric',
    description:
      'Scalric moves software to the cloud and sets up reliable releases, monitoring and backups. Talk to our team about your hosting.',
    outcome: 'Software that stays up, releases safely and can be restored if something goes wrong.',
    problem:
      'Your software runs on hardware or hosting that nobody wants to touch. Releases are risky, outages are a surprise and backups are untested.',
    deliverables: [
      { title: 'A review of your set-up', text: 'What you run, where, and what could fail.' },
      { title: 'A safer environment', text: 'Hosting that is secured, monitored and documented.' },
      { title: 'Repeatable releases', text: 'Changes go live in a controlled, reversible way.' },
      { title: 'Backups that are tested', text: 'We prove that your data can be restored.' },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['Move to the cloud', 'Automate releases', 'Monitoring and alerts'],
      },
      {
        title: 'Security and resilience',
        items: ['Access limited by role', 'Backups tested regularly', 'Changes recorded'],
      },
    ],
    fit: ['Releases feel risky', 'You have had outages', 'You are moving away from old hosting'],
    costDrivers: ['The number of systems', 'Availability you need', 'How much has to move'],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'education-training', product: 'scalric-academy' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'qa-testing',
    group: 'help',
    label: 'QA and testing',
    navLine: 'Find problems before your customers do',
    image: '/images/services/svc-code-screen.webp',
    title: 'QA and testing',
    highlight: 'before your customers find the problems',
    seoTitle: 'Software Testing and QA Services for Businesses | Scalric',
    description:
      'Scalric tests your software for bugs, accessibility and security basics before customers see them. Talk to our team about testing your release.',
    outcome: 'Problems found and fixed before customers meet them.',
    problem:
      'Bugs reach customers after every release, and fixing them costs more than preventing them. Nobody has time to test everything properly.',
    deliverables: [
      { title: 'A test plan', text: 'What matters most to check, and how.' },
      { title: 'Manual and automated tests', text: 'Checks that run on every release.' },
      {
        title: 'A clear bug report',
        text: 'Each problem with steps to repeat it and how serious it is.',
      },
      {
        title: 'Accessibility and security basics',
        text: 'Checks for the common problems in both.',
      },
    ],
    capabilities: [
      {
        title: 'What we do',
        items: ['Test planning', 'Automated testing', 'Accessibility checks'],
      },
      {
        title: 'How we report',
        items: ['Steps to repeat each bug', 'Severity stated', 'Retest after fixes'],
      },
    ],
    fit: ['Bugs reach customers', 'You release often', 'You want an independent check'],
    costDrivers: [
      'The size of the software',
      'How often you release',
      'How much automation you need',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'sports-fitness', product: 'scalric-fit' },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'managed-support',
    group: 'help',
    label: 'Managed support',
    navLine: 'Fixes, updates and help after launch',
    image: '/images/services/svc-meeting.webp',
    title: 'Managed support',
    highlight: 'so your software keeps working',
    seoTitle: 'Software Maintenance and Managed Support | Scalric',
    description:
      'Scalric keeps your software fixed, updated and secure after launch, with a named contact. Talk to our team about support for your system.',
    outcome: 'Someone looks after your software, so problems are fixed and it keeps improving.',
    problem:
      'The developers have gone, updates are overdue and nobody owns the software. When something breaks, you do not know who to call.',
    deliverables: [
      {
        title: 'A support agreement',
        text: 'What is covered, how quickly we respond and how to reach us.',
      },
      { title: 'Fixes and updates', text: 'Problems fixed and software kept current.' },
      { title: 'Security care', text: 'Updates applied and access reviewed regularly.' },
      { title: 'Regular reviews', text: 'A short check-in on what to improve next.' },
    ],
    capabilities: [
      { title: 'What we do', items: ['Fix problems', 'Apply updates', 'Plan improvements'] },
      {
        title: 'How we work',
        items: ['A named contact', 'Response times agreed in writing', 'A record of every change'],
      },
    ],
    fit: ['Your developers are gone', 'Updates are overdue', 'You want one place to call'],
    costDrivers: [
      'The size of the system',
      'The response time you need',
      'How many changes you expect',
    ],
    related: [
      { industry: 'healthcare-medical', product: 'scalric-clinic' },
      { industry: 'education-training', product: 'scalric-academy' },
    ],
    faq: SHARED_FAQ,
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const servicePath = (s: Service) => `/services/${s.slug}/`;

export const PROCESS_PHASES = [
  {
    title: 'Discover',
    text: 'We learn how the work runs today, who is involved and what a good result looks like.',
    outcome: 'A written scope and plan',
    you: 'Tell us about your business and give us access to the people who do the work.',
  },
  {
    title: 'Design',
    text: 'We show you how it will work, in screens, flows or a plan, before building it.',
    outcome: 'Designs and a plan you approve',
    you: 'Review the designs and tell us what is wrong.',
  },
  {
    title: 'Build',
    text: 'We build in small releases and test each one.',
    outcome: 'Working software to try',
    you: 'Try each release with your team and give feedback.',
  },
  {
    title: 'Launch',
    text: 'We help you go live, move your data and train your team.',
    outcome: 'A live system and a trained team',
    you: 'Confirm that your data and set-up are right.',
  },
  {
    title: 'Support',
    text: 'We stay on to fix, maintain and improve what we built.',
    outcome: 'A system that keeps working',
    you: 'Tell us what needs changing as the business grows.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed scope',
    bestFor: 'A clear piece of work with a known end',
    pricing: 'A written price for an agreed scope.',
    changes: 'Changes are discussed and priced before they are done.',
    manager: 'Our project lead manages the work and reports to you.',
  },
  {
    title: 'Dedicated team',
    bestFor: 'Ongoing product work that will change as you learn',
    pricing: 'Based on the size of the team and how long it works with you.',
    changes: 'Priorities change in regular planning with you.',
    manager: 'You set priorities, and our lead runs delivery.',
  },
  {
    title: 'Retainer',
    bestFor: 'Support and steady improvements after launch',
    pricing: 'A regular fee for an agreed amount of support.',
    changes: 'Requests are queued and scheduled with you.',
    manager: 'A named contact on our team looks after your account.',
  },
];
