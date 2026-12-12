/**
 * Scalric Impact: the initiative for local businesses and NGOs, carried over from the previous
 * website. Confirm the discounted-rate and pro-bono wording before launch.
 */
export interface ImpactCard {
  slug: string;
  title: string;
  text: string;
  tag: string;
}

export const IMPACT_INTRO = {
  kicker: 'Scalric Impact',
  title: 'We build with local businesses and NGOs,',
  highlight: 'listening first, creating practical technology',
  tail: 'together and learning as things change',
  link: { label: 'See how it works', href: '#how' },
};

export const IMPACT_CARDS: ImpactCard[] = [
  {
    slug: 'local-businesses',
    title: 'Local businesses',
    text: 'Discounted digital and SaaS support, so growing businesses can use good technology without the usual cost',
    tag: 'Discounted support',
  },
  {
    slug: 'practical-technology',
    title: 'Practical technology',
    text: 'Tools designed around a real need, shaped with the people who will use them every day',
    tag: 'Built around need',
  },
  {
    slug: 'artists',
    title: 'Artists and creators',
    text: 'Simple digital tools so artists can show their work, take bookings and reach buyers',
    tag: 'Creative',
  },
  {
    slug: 'photo-studios',
    title: 'Photography studios',
    text: 'Online booking, galleries and client delivery that save studios hours every week',
    tag: 'Creative',
  },
  {
    slug: 'event-photographers',
    title: 'Event and wedding photographers',
    text: 'Packages, proofing and payments handled in one place, from first enquiry to final album',
    tag: 'Creative',
  },
  {
    slug: 'yoga',
    title: 'Yoga studios',
    text: 'Class schedules, memberships and reminders that keep students coming back',
    tag: 'Health and wellness',
  },
  {
    slug: 'dental',
    title: 'Dental clinics',
    text: 'Appointment booking and patient follow-ups that cut missed visits',
    tag: 'Health and wellness',
  },
  {
    slug: 'hair-clinics',
    title: 'Hair transplant clinics',
    text: 'Consultation flows and secure patient records that build trust before the first visit',
    tag: 'Health and wellness',
  },
  {
    slug: 'interiors',
    title: 'Interior designers',
    text: 'Project portfolios, quotes and client approvals brought together in one clear workspace',
    tag: 'Home and design',
  },
  {
    slug: 'electrical',
    title: 'Electrical services',
    text: 'Job requests, scheduling and invoicing that keep small crews organised and paid on time',
    tag: 'Home services',
  },
  {
    slug: 'cafes',
    title: 'Cafés and casual dining',
    text: 'Online ordering, menus and reservations that turn local regulars into steady revenue',
    tag: 'Hospitality',
  },
  {
    slug: 'fine-dining',
    title: 'Restaurants',
    text: 'Table management and guest insights that make every service run smoother',
    tag: 'Hospitality',
  },
  {
    slug: 'football',
    title: 'Football clubs',
    text: 'Team rosters, fixtures and fee collection without the spreadsheets',
    tag: 'Sports',
  },
  {
    slug: 'tennis',
    title: 'Tennis academies',
    text: 'Court bookings, coaching schedules and memberships in a single easy system',
    tag: 'Sports',
  },
  {
    slug: 'dance',
    title: 'Dance studios',
    text: 'Class sign-ups, recital planning and parent updates handled with less effort',
    tag: 'Creative',
  },
  {
    slug: 'music',
    title: 'Music schools',
    text: 'Lesson scheduling, practice tracking and payments that let teachers focus on teaching',
    tag: 'Creative',
  },
  {
    slug: 'gyms',
    title: 'Gyms and fitness centres',
    text: 'Memberships, check-ins and progress tracking that help members stay on course',
    tag: 'Health and wellness',
  },
  {
    slug: 'salons',
    title: 'Salons and beauty',
    text: 'Online booking, stylist calendars and loyalty rewards that fill the diary',
    tag: 'Beauty',
  },
];

export const IMPACT_STEPS = [
  {
    title: 'Listen closely',
    text: 'Understand the people, goals and constraints behind the challenge',
    image: '/images/impact/step-listen.webp',
  },
  {
    title: 'Build together',
    text: 'Shape an appropriate technology response with the organisation',
    image: '/images/impact/step-build.webp',
  },
  {
    title: 'Learn and improve',
    text: 'Review what is working and identify what should happen next',
    image: '/images/impact/step-learn.webp',
  },
];
