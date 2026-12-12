/**
 * Events. Empty until a real session is scheduled: nothing is invented, and the pages say so.
 * The admin will fill this list; the shape below is what the API and admin will store.
 */
import type { CountryCode } from '@/lib/countries';
import type { Step } from './company-content';
import type { Feature } from './company-visuals';

export type EventKind = 'webinar' | 'conference' | 'launch' | 'workshop' | 'meetup';
export type EventFormat = 'online' | 'in-person' | 'hybrid';

export const EVENT_KIND_LABEL: Record<EventKind, string> = {
  webinar: 'Webinar',
  conference: 'Conference',
  launch: 'Product launch',
  workshop: 'Workshop',
  meetup: 'Meetup',
};

export interface EventSpeaker {
  name: string;
  role: string;
  organisation: string;
  bio: string;
  /** Real photo under public/images/events, never a stock avatar. */
  photo?: string;
}

export interface ScalricEvent {
  /** Permanent. No year in it: a repeat event keeps the page and updates the content. */
  slug: string;
  /** Written around a problem and the topic, not only a product name. */
  title: string;
  kind: EventKind;
  /** The topic people search for, such as "appointment reminders". */
  topic: string;
  /** ISO date and time with a UTC offset, such as 2027-02-10T15:00:00+00:00. */
  start: string;
  end: string;
  /** IANA time zone the session is run in, such as Europe/London. */
  timeZone: string;
  format: EventFormat;
  location?: { name: string; address: string; city: string };
  /** Two or three sentences: who it is for and the one takeaway. */
  summary: string;
  host: string;
  learn: string[];
  agenda: { time: string; title: string; speaker?: string }[];
  speakers: EventSpeaker[];
  audience: string[];
  faq: { q: string; a: string }[];
  /** Hidden until this ISO time: the page shows "Registration opens" and the alert sign-up. */
  registrationOpens?: string;
  status?: 'scheduled' | 'postponed' | 'cancelled';
  /** Country sites that show it. All of them when left out. */
  countries?: CountryCode[];
  /** Matching product, service or article pages. */
  related?: { label: string; href: string }[];
  /** Set once the session is over and a recording exists. */
  recordingUrl?: string;
  /** Written takeaways and notes for the on-demand page. */
  takeaways?: string[];
}

export const EVENTS: ScalricEvent[] = [];

export type EventState = 'announced' | 'open' | 'postponed' | 'cancelled' | 'past' | 'on-demand';

export function eventState(event: ScalricEvent, now = new Date()): EventState {
  if (event.status === 'cancelled') return 'cancelled';
  if (event.status === 'postponed') return 'postponed';
  if (new Date(event.end) < now) return event.recordingUrl ? 'on-demand' : 'past';
  if (event.registrationOpens && new Date(event.registrationOpens) > now) return 'announced';
  return 'open';
}

const shownIn = (event: ScalricEvent, country?: CountryCode) =>
  !country || !event.countries || event.countries.includes(country);

const byStart = (a: ScalricEvent, b: ScalricEvent) =>
  new Date(a.start).getTime() - new Date(b.start).getTime();

export const upcomingEvents = (
  country?: CountryCode,
  now = new Date(),
  events: readonly ScalricEvent[] = EVENTS,
) =>
  events
    .filter((e) => {
      const state = eventState(e, now);
      return (state === 'open' || state === 'announced') && shownIn(e, country);
    })
    .sort(byStart);

export const recordings = (
  country?: CountryCode,
  now = new Date(),
  events: readonly ScalricEvent[] = EVENTS,
) =>
  events
    .filter((e) => eventState(e, now) === 'on-demand' && shownIn(e, country))
    .sort((a, b) => byStart(b, a));

export const findEvent = (slug: string, events: readonly ScalricEvent[] = EVENTS) =>
  events.find((e) => e.slug === slug);

/** Shown in the event's own time zone, with the zone named, so a UK session is never mistaken for a US one. */
export function formatEventTime(event: ScalricEvent, locale = 'en-GB') {
  const date = new Date(event.start);
  const zone = { timeZone: event.timeZone };
  return {
    day: new Intl.DateTimeFormat(locale, { ...zone, dateStyle: 'full' }).format(date),
    time: new Intl.DateTimeFormat(locale, {
      ...zone,
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(date),
    month: new Intl.DateTimeFormat(locale, { ...zone, month: 'short' }).format(date),
    dayOfMonth: new Intl.DateTimeFormat(locale, { ...zone, day: 'numeric' }).format(date),
    minutes: Math.round((new Date(event.end).getTime() - date.getTime()) / 60_000),
  };
}

export const EVENT_SECTIONS = {
  webinars: {
    label: 'Webinars',
    title: 'Live sessions',
    highlight: 'with our team',
    intro:
      'Short live sessions on software and AI for service businesses, with time for questions.',
    description: 'Scalric webinars: live sessions on software and AI for service businesses.',
    list: ['Upcoming', 'webinars'],
    empty: 'No webinar is scheduled right now. Join the list and we will tell you when one opens.',
  },
  'on-demand': {
    label: 'Watch on demand',
    title: 'Watch the sessions',
    highlight: 'you missed',
    intro: 'Recordings of past sessions, free to watch.',
    description: 'Scalric on-demand library: watch earlier webinars on software and AI.',
    list: ['Recorded', 'sessions'],
    empty: 'No recordings are ready yet. Join the list and we will tell you when they are.',
  },
} as const;

export type EventSection = keyof typeof EVENT_SECTIONS;

/** How we plan to run sessions. A format here is a description, not a scheduled event. */
export const EVENT_FORMATS: Feature[] = [
  {
    topic: 'Live online',
    title: 'Webinars',
    text: 'Short live sessions on one problem, such as missed calls or no-shows, with time for your questions at the end.',
    image: '/images/industries/education-training.webp',
    imageAlt: 'A tutor teaching a small group over a video call',
    flow: 'person',
    example: 'About 45 minutes, free to join, and a recording is sent to everyone who registers.',
    link: { label: 'See webinars', href: '/events/webinars/' },
  },
  {
    topic: 'Hands on',
    title: 'Workshops',
    text: 'Small groups work through a real setup together, for example booking reminders or a call-handling flow for your own business.',
    image: '/images/services/consultancy.webp',
    imageAlt: 'A small group planning around a table and a whiteboard',
    flow: 'mix',
    example: 'Small groups so every question gets an answer. Bring your own questions.',
    link: { label: 'Ask about a workshop', href: '/contact/' },
  },
  {
    topic: 'In person',
    title: 'Conferences and meetups',
    text: 'Meet the team at industry events, see the products running and talk through what would suit your business.',
    image: '/images/problems/orders.webp',
    imageAlt: 'A waiter serving wine to guests at a restaurant table',
    flow: 'markets',
    example: 'Dates and places are listed here once confirmed, and you can book a short meeting.',
    link: { label: 'Book a meeting', href: '/book-a-demo/' },
  },
  {
    topic: 'Any time',
    title: 'Watch on demand',
    text: 'Recordings of past sessions with written takeaways, free to watch without signing up.',
    image: '/images/art/saas.webp',
    imageAlt: 'Hands typing on a laptop that shows a software dashboard',
    flow: 'source',
    example: 'Each recording comes with the key points written out, so you can skim first.',
    link: { label: 'Watch on demand', href: '/events/on-demand/' },
  },
];

export const EVENT_STEPS: Step[] = [
  {
    title: 'Register',
    text: 'Add your name, work email and business. It takes a minute and there is no payment.',
  },
  {
    title: 'Get a reminder',
    text: 'We email the joining details and a calendar file, and a reminder before the session.',
  },
  {
    title: 'Join and ask',
    text: 'Attend live and ask your questions in the session, or send them in advance.',
  },
  {
    title: 'Watch again',
    text: 'Online sessions are recorded, and registrants get the recording by email.',
  },
];

export const EVENTS_FAQ = [
  {
    q: 'Do events cost anything?',
    a: 'No. Webinars, workshops and recordings are free to join. If a session ever has a fee, the event page says so before you register.',
  },
  {
    q: 'What happens after I register?',
    a: 'We email the joining details and a calendar file straight away, then a reminder before the session starts.',
  },
  {
    q: 'Can I watch if I cannot attend live?',
    a: 'Online sessions are recorded. Registrants get the recording by email, and recordings are collected under Watch on demand.',
  },
  {
    q: 'Can I ask a question?',
    a: 'Yes. Live sessions leave time for questions, and you can send yours in advance when you register.',
  },
  {
    q: 'Who are the sessions for?',
    a: 'Owners and managers of service businesses such as clinics, studios, restaurants and trades, plus anyone curious about practical software and AI.',
  },
  {
    q: 'Can Scalric run a session for my team or event?',
    a: 'Yes. Write to us with your topic and audience, and we will tell you what we can offer.',
  },
];
