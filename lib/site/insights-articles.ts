import type { Article } from './insights-facts';

const PUBLISHED = '2026-12-12T09:00:00+00:00';
const AUTHOR = 'scalric-editorial-team';

export const LAUNCH_ARTICLES: Article[] = [
  {
    slug: 'reduce-dental-no-shows',
    kind: 'guide',
    topic: 'clinic-appointment-automation',
    title: 'How to Reduce Dental No-Shows: A Practical Clinic Guide',
    excerpt:
      'Cut missed dental appointments with well-timed reminders, easy rescheduling, clear deposit rules and a waitlist that refills cancelled slots.',
    answer:
      'To reduce dental no-shows, confirm each booking at once, send a reminder two days before and again on the day, and make rescheduling a single tap. Ask for a deposit on long treatments, keep a waitlist for cancelled slots, and review your no-show numbers every month to see what works.',
    industry: 'Healthcare',
    readTime: '4 min read',
    published: PUBLISHED,
    updated: PUBLISHED,
    author: AUTHOR,
    image: '/images/insights/reduce-dental-no-shows.webp',
    imageAlt: 'Dentists and patients in a bright dental clinic',
    body: [
      {
        id: 'why',
        heading: 'Why patients miss appointments',
        paragraphs: [
          'Most missed appointments are not deliberate. People forget, the time stops suiting them, or cancelling means a phone call during working hours. Some are nervous about treatment and put it off without saying.',
          'Each cause needs its own answer, so start by writing down the reason whenever you can learn it. After a few weeks you will see which ones matter most in your practice.',
        ],
        cta: { label: 'What counts as a no-show', href: '/insights/glossary/no-show/' },
      },
      {
        id: 'reminders',
        heading: 'Send reminders people can act on',
        paragraphs: [
          'A good reminder states the date, time and clinician, and lets the patient confirm or move the booking from the same message. One sent two days before leaves time to refill the slot; a short one on the day helps with forgetfulness.',
          'Keep messages brief and leave clinical details out of them. Respect each patient’s choice of channel and let them opt out.',
        ],
        cta: {
          label: 'Reminders and recalls with Patient Engage',
          href: '/products/healthcare-medical/patient-engage/',
        },
      },
      {
        id: 'deposits',
        heading: 'Use deposits with care',
        paragraphs: [
          'A deposit on long or specialist treatments gives patients a reason to cancel in good time. State the amount, when it is refunded and how much notice you need before they book, not afterwards.',
          'Check the consumer rules where you practise, and let your team waive the charge when there is a genuine emergency.',
        ],
        cta: {
          label: 'Collect deposits with Clinic Pay',
          href: '/products/healthcare-medical/clinic-pay/',
        },
      },
      {
        id: 'waitlist',
        heading: 'Refill cancelled slots',
        paragraphs: [
          'A cancellation only costs you if the chair stays empty. Keep a waitlist of patients who want an earlier time and offer them the slot as soon as it opens.',
          'Also check that new callers can reach you. A call that goes unanswered is often a booking that goes elsewhere.',
        ],
        cta: {
          label: 'Answer every call with Voice Receptionist',
          href: '/products/healthcare-medical/voice-receptionist/',
        },
      },
    ],
    faq: [
      {
        q: 'When should a dental reminder be sent?',
        a: 'A common pattern is one message two days before and a second on the morning of the visit. Adjust the timing after checking which reminders lead to replies.',
      },
      {
        q: 'Should every patient pay a deposit?',
        a: 'Not necessarily. Many practices ask only for long or specialist treatments, or after repeated missed visits.',
      },
    ],
    related: ['gym-member-retention'],
    internalLinks: [
      '/insights/glossary/no-show/',
      '/products/healthcare-medical/patient-engage/',
      '/products/healthcare-medical/clinic-pay/',
      '/products/healthcare-medical/voice-receptionist/',
    ],
  },
  {
    slug: 'qr-code-ordering-setup',
    kind: 'guide',
    topic: 'digital-tools-for-restaurants',
    title: 'QR Code Ordering for Restaurants: A Simple Setup Guide',
    excerpt:
      'Set up QR code ordering step by step: build a clear mobile menu, test table codes, connect the kitchen and keep a friendly option for every guest.',
    answer:
      'QR code ordering lets guests scan a code at the table, browse the menu on their phone, order and pay. To set it up, write a short mobile-friendly menu, create one code per table, send orders straight to the kitchen and test the whole journey before launch. Always keep a printed menu available.',
    industry: 'Restaurants',
    readTime: '4 min read',
    published: PUBLISHED,
    updated: PUBLISHED,
    author: AUTHOR,
    image: '/images/insights/qr-code-ordering-setup.webp',
    imageAlt: 'A plated meal on a restaurant table with diners in the background',
    body: [
      {
        id: 'menu',
        heading: 'Build a menu made for phones',
        paragraphs: [
          'A scanned PDF is hard to read on a small screen. Use short categories, plain dish names, clear prices and a line about each dish. Mark allergens and dietary options where guests can see them before ordering.',
          'Update availability during service so nobody orders something that has run out.',
        ],
        cta: {
          label: 'QR menus and table ordering with Order Online',
          href: '/products/restaurants-food/order-online/',
        },
      },
      {
        id: 'tables',
        heading: 'Prepare the tables and codes',
        paragraphs: [
          'Give each table its own code so orders arrive with the right number. Print on a durable stand, add the words “Scan to order” and test every code with more than one phone.',
          'Make sure guests have signal or Wi-Fi, especially in basements and corners.',
        ],
        cta: {
          label: 'Manage bookings and tables',
          href: '/products/restaurants-food/reservations-and-tables/',
        },
      },
      {
        id: 'kitchen',
        heading: 'Connect orders to the kitchen',
        paragraphs: [
          'Orders should reach the kitchen without anyone retyping them. Decide who sees new orders, how changes are handled and what happens if a payment fails.',
          'Run a quiet trial shift first. It will show you where tickets queue up and which dishes need clearer options.',
        ],
        cta: {
          label: 'Keep stock in step with Kitchen and Stock',
          href: '/products/restaurants-food/kitchen-and-stock/',
        },
      },
      {
        id: 'service',
        heading: 'Keep the hospitality',
        paragraphs: [
          'QR ordering should save waiting time, not remove the welcome. Let staff take orders for anyone who prefers it, and use the time saved to check on tables.',
          'Ask regular guests what slowed them down and fix that first.',
        ],
        cta: {
          label: 'Bring guests back with loyalty',
          href: '/products/restaurants-food/loyalty-and-subscriptions/',
        },
      },
    ],
    faq: [
      {
        q: 'Do guests need to install an app?',
        a: 'No. A well-built QR menu opens in the phone’s browser after scanning the code with the camera.',
      },
      {
        q: 'Should I remove printed menus?',
        a: 'Keep some available. Not every guest has a charged phone or wants to order on one.',
      },
    ],
    related: ['reduce-dental-no-shows'],
    internalLinks: [
      '/products/restaurants-food/order-online/',
      '/products/restaurants-food/reservations-and-tables/',
      '/products/restaurants-food/kitchen-and-stock/',
    ],
  },
  {
    slug: 'gym-member-retention',
    kind: 'article',
    topic: 'sports-facility-management',
    title: 'Gym Member Retention: How to Keep New Members Coming',
    excerpt:
      'Keep new gym members past the first weeks with a planned welcome, easy class booking, early warning signs and personal check-ins that feel human.',
    answer:
      'Gym member retention starts in the first weeks. Welcome each new member with a clear plan, help them book their next visit before they leave, notice when attendance drops and follow up personally. Make booking, paying and pausing easy, and ask people who leave what would have made them stay.',
    industry: 'Fitness',
    readTime: '3 min read',
    published: PUBLISHED,
    updated: PUBLISHED,
    author: AUTHOR,
    image: '/images/insights/gym-member-retention.webp',
    imageAlt: 'A coach guiding a member through dumbbell training in a gym',
    body: [
      {
        id: 'welcome',
        heading: 'Plan the first weeks',
        paragraphs: [
          'New members decide early whether the gym fits their life. Give them a simple plan: which days, which classes and one person to ask for help.',
          'Book the next session while they are still with you. A date in the diary is easier to keep than a general intention.',
        ],
        cta: {
          label: 'Memberships and classes in Scalric Fit',
          href: '/products/sports-fitness/scalric-fit/',
        },
      },
      {
        id: 'booking',
        heading: 'Make showing up easy',
        paragraphs: [
          'Friction costs visits. Members should be able to see the timetable, book, cancel and check in from their phone in a few taps.',
          'Send a reminder before classes and offer freed places to people waiting.',
        ],
        cta: {
          label: 'Booking and check-in with Member App',
          href: '/products/sports-fitness/member-app/',
        },
      },
      {
        id: 'signals',
        heading: 'Act when attendance drops',
        paragraphs: [
          'A member who stops coming usually goes quiet before they cancel. Agree what counts as a warning sign, such as two missed weeks, and decide who follows up.',
          'A short personal message asking how they are works better than a sales offer.',
        ],
        cta: {
          label: 'Spot at-risk members with Retention AI',
          href: '/products/sports-fitness/retention-ai/',
        },
      },
    ],
    faq: [
      {
        q: 'What is member retention?',
        a: 'It is the share of members who stay with you over a period. Measure it monthly and compare members by the month they joined.',
      },
      {
        q: 'Should members be able to pause?',
        a: 'A clear pause option can keep someone who is travelling or injured from cancelling altogether.',
      },
    ],
    related: ['reduce-dental-no-shows'],
    internalLinks: [
      '/products/sports-fitness/scalric-fit/',
      '/products/sports-fitness/member-app/',
      '/products/sports-fitness/retention-ai/',
    ],
  },
];
