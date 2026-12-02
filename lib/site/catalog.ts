/**
 * Product catalogue: 6 industries x (3 verticals, 4 SaaS, 4 AI-native) = 48 products.
 * Mirrors the Industry Product Portfolio. Menus, cards and hubs all read from here
 * (later: from scalric-api). Card summaries stay at 12 words or fewer.
 */
export type ProductKind = 'saas' | 'ai_native';

export interface Product {
  slug: string;
  name: string;
  kind: ProductKind;
  summary: string;
  flagship?: boolean;
}
export interface Vertical {
  slug: string;
  name: string;
}
export interface Industry {
  slug: string;
  name: string;
  shortName: string;
  icon: 'heart-pulse' | 'graduation-cap' | 'dumbbell' | 'plane' | 'house' | 'utensils-crossed';
  promise: string;
  verticals: Vertical[];
  products: Product[];
}

const saas = (slug: string, name: string, summary: string): Product => ({
  slug,
  name,
  summary,
  kind: 'saas',
});
const ai = (slug: string, name: string, summary: string, flagship = false): Product => ({
  slug,
  name,
  summary,
  kind: 'ai_native',
  ...(flagship && { flagship }),
});

export const INDUSTRIES: Industry[] = [
  {
    slug: 'healthcare-medical',
    name: 'Healthcare and Medical',
    shortName: 'Healthcare & Medical',
    icon: 'heart-pulse',
    promise: 'Fewer missed calls, fewer no-shows, less charting after hours.',
    verticals: [
      { slug: 'dental-clinics', name: 'Dental clinics' },
      { slug: 'womens-healthcare-ivf', name: "Women's healthcare, IVF and fertility" },
      { slug: 'hair-transplant-cosmetic', name: 'Hair transplant and cosmetic surgery' },
    ],
    products: [
      saas('scalric-clinic', 'Scalric Clinic', 'Calendar, patient records and treatment plans in one place.'),
      saas('patient-engage', 'Patient Engage', 'Reminders, waitlist and recalls that keep chairs full.'),
      saas('carepath', 'CarePath', 'Track IVF, hair and cosmetic treatment journeys end to end.'),
      saas('clinic-pay', 'Clinic Pay', 'Estimates, deposits and instalments, collected faster.'),
      ai('voice-receptionist', 'Voice Receptionist', 'Answers every call and books the appointment, 24/7.'),
      ai('ai-scribe', 'AI Scribe', 'Writes the visit note while the clinician talks.', true),
      ai('care-assistant', 'Care Assistant', 'Intake and aftercare answers from your own clinic protocols.'),
      ai('claims-billing-ai', 'Claims and Billing AI', 'Suggests codes and catches claim errors before submission.'),
    ],
  },
  {
    slug: 'education-training',
    name: 'Education and Training',
    shortName: 'Education & Training',
    icon: 'graduation-cap',
    promise: 'Spend your time teaching, not chasing admin.',
    verticals: [
      { slug: 'music-academies', name: 'Music academies' },
      { slug: 'dance-academies', name: 'Dance academies' },
      { slug: 'tutoring-test-prep', name: 'Tutoring and test prep' },
    ],
    products: [
      saas('scalric-academy', 'Scalric Academy', 'Students, families and timetables in one system.'),
      saas('lesson-scheduler', 'Lesson Scheduler', 'Weekly slots and make-up credits without phone calls.'),
      saas('progress', 'Progress', 'Practice logs, grades and reports parents can see.'),
      saas('showcase', 'Showcase', 'Run recitals, exams and ticketed events with ease.'),
      ai('class-planner-ai', 'Class Planner AI', 'Drafts lesson plans and parent summaries for you to approve.'),
      ai('front-desk-ai', 'Front Desk AI', 'Answers enquiries and books trial lessons any time.'),
      ai('learn-ai', 'Learn AI', 'Adaptive practice that shows tutors who is falling behind.'),
      ai('student-retention-ai', 'Student Retention AI', 'Spots families likely to leave and prompts early outreach.'),
    ],
  },
  {
    slug: 'sports-fitness',
    name: 'Sports and Fitness',
    shortName: 'Sports & Fitness',
    icon: 'dumbbell',
    promise: 'Keep new members past day 90.',
    verticals: [
      { slug: 'gyms-yoga', name: 'Gyms and yoga' },
      { slug: 'martial-arts', name: 'Martial arts' },
      { slug: 'sports-academies', name: 'Sports academies' },
    ],
    products: [
      saas('scalric-fit', 'Scalric Fit', 'Memberships, classes and billing in one system.'),
      saas('member-app', 'Member App', 'Your branded app for booking, check-in and streaks.'),
      saas('coach', 'Coach', 'Belts, levels and gradings tracked for every student.'),
      saas('leagues-and-courts', 'Leagues and Courts', 'Court bookings, fixtures and fees for clubs and academies.'),
      ai('retention-ai', 'Retention AI', 'Flags at-risk members and triggers a personal check-in.'),
      ai('fit-coach-ai', 'Fit Coach AI', 'Weekly plans and nudges, with a human coach on call.'),
      ai('front-desk-ai', 'Front Desk AI', 'Turns evening enquiries into booked trial classes.'),
      ai('class-fill-ai', 'Class Fill AI', 'Fills quiet class slots with targeted offers.'),
    ],
  },
  {
    slug: 'travel-tourism',
    name: 'Travel and Tourism',
    shortName: 'Travel & Tourism',
    icon: 'plane',
    promise: 'More direct bookings and bigger guest spend.',
    verticals: [
      { slug: 'resorts-boutique-hotels', name: 'Resorts and boutique hotels' },
      { slug: 'vacation-rentals', name: 'Vacation rentals' },
      { slug: 'adventure-tourism', name: 'Adventure tourism and tour operators' },
    ],
    products: [
      saas('scalric-stay', 'Scalric Stay', 'Rooms, rates and housekeeping for small hotels and resorts.'),
      saas('guest-journey', 'Guest Journey', 'In-room QR ordering, spa booking and online check-in.'),
      saas('rentals', 'Rentals', 'Direct bookings and channel sync for vacation rentals.'),
      saas('tours', 'Tours', 'Availability, waivers and manifests for tour operators.'),
      ai('concierge-ai', 'Concierge AI', 'Answers guests and sells experiences by text and WhatsApp.'),
      ai('revenue-ai', 'Revenue AI', 'Suggests rates and minimum stays from demand signals.'),
      ai('trip-planner-ai', 'Trip Planner AI', 'Builds priced itineraries from your own tours.'),
      ai('booking-recovery-ai', 'Booking Recovery AI', 'Wins back abandoned bookings and unanswered enquiries.'),
    ],
  },
  {
    slug: 'home-property',
    name: 'Home and Property Services',
    shortName: 'Home & Property',
    icon: 'house',
    promise: 'Answer faster, quote sooner, win the job.',
    verticals: [
      { slug: 'landscaping', name: 'Landscaping' },
      { slug: 'plumbing', name: 'Plumbing' },
      { slug: 'roofing-construction', name: 'Roofing and construction' },
    ],
    products: [
      saas('field-service', 'Field Service', 'Jobs, dispatch and a technician app in one tool.'),
      saas('quote-and-invoice', 'Quote and Invoice', 'Send signed proposals and get paid the same day.'),
      saas('customer-growth', 'Customer Growth', 'A lead inbox with follow-up that never forgets.'),
      saas('project-tracker', 'Project Tracker', 'Milestones, site photos and change orders for longer jobs.'),
      ai('call-catcher-ai', 'Call Catcher AI', 'Answers every call, qualifies the job and alerts a technician.'),
      ai('instant-quote-ai', 'Instant Quote AI', 'Drafts a first quote in minutes, for human review.'),
      ai('dispatch-ai', 'Dispatch AI', 'Plans the day’s routes and re-slots emergency jobs.'),
      ai('review-follow-up-ai', 'Review and Follow-up AI', 'Wins reviews, repeat work and referrals after each job.'),
    ],
  },
  {
    slug: 'restaurants-food',
    name: 'Restaurants and Food',
    shortName: 'Restaurants & Food',
    icon: 'utensils-crossed',
    promise: 'Fill tables, speed up orders, bring guests back.',
    verticals: [
      { slug: 'bakeries', name: 'Bakeries and custom cakes' },
      { slug: 'independent-restaurants', name: 'Independent restaurants' },
      { slug: 'cafes-coffee-shops', name: 'Cafes and coffee shops' },
    ],
    products: [
      saas('order-online', 'Order Online', 'QR menus, table ordering and pay at table.'),
      saas('reservations-and-tables', 'Reservations and Tables', 'Bookings with deposits that cut no-shows.'),
      saas('loyalty-and-subscriptions', 'Loyalty and Subscriptions', 'Stamps, points and monthly passes that bring guests back.'),
      saas('kitchen-and-stock', 'Kitchen and Stock', 'Prep lists, stock counts and a cake order calendar.'),
      ai('ai-host', 'AI Host', 'Takes phone and chat bookings during the lunch rush.'),
      ai('custom-order-ai', 'Custom Order AI', 'Turns messy DMs into clean cake orders with deposits.'),
      ai('demand-ai', 'Demand AI', 'Forecasts covers and prep so you bake what sells.'),
      ai('menu-marketing-ai', 'Menu and Marketing AI', 'Improves menu copy and promotes your best sellers.'),
    ],
  },
];

export const PRODUCT_COUNT = INDUSTRIES.reduce((n, i) => n + i.products.length, 0); // 48
export const VERTICAL_COUNT = INDUSTRIES.reduce((n, i) => n + i.verticals.length, 0); // 18

export const productPath = (industry: Industry, product: Product) =>
  `/products/${industry.slug}/${product.slug}/`;
export const industryPath = (industry: Industry) => `/industries/${industry.slug}/`;
export const verticalPath = (industry: Industry, vertical: Vertical) =>
  `/industries/${industry.slug}/${vertical.slug}/`;

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
export const saasOf = (i: Industry) => i.products.filter((p) => p.kind === 'saas');
export const aiOf = (i: Industry) => i.products.filter((p) => p.kind === 'ai_native');
