/**
 * Pictures and labels for the company pages. The words live in company-content.ts and
 * company-details.ts. These photographs illustrate the work: none of them may be captioned as our
 * own people or offices.
 */
import {
  CAREER_AREAS,
  CAREER_REASONS,
  CONTACT_ROUTES,
  LEADERSHIP_APPROACH,
} from './company-details';
import { LEADERSHIP } from './company-content';

export interface PhotoCard {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  tags?: string[];
  points?: string[];
  link?: { label: string; href: string };
  reload?: boolean;
  email?: string;
}

export interface Feature {
  title: string;
  topic: string;
  text: string;
  image: string;
  imageAlt: string;
  /** Which three-step drawing sits over the picture. */
  flow:
    | 'job'
    | 'person'
    | 'consent'
    | 'source'
    | 'quality'
    | 'data'
    | 'used'
    | 'range'
    | 'mix'
    | 'markets';
  example?: string;
  link?: { label: string; href: string };
}

const PHOTO = {
  meeting: ['services/consultancy', 'A small group planning around a table and a whiteboard'],
  headset: ['problems/calls', 'A woman wearing a headset and talking in front of a computer'],
  clinic: ['featured/voice-receptionist', 'Patients and staff in a bright treatment clinic'],
  showroom: ['featured/call-catcher-ai', 'Customers choosing furnishings with staff in a showroom'],
  gym: ['featured/retention-ai', 'A trainer coaching a member through an exercise in a gym'],
  music: ['featured/scalric-academy', "A teacher leading a children's guitar class"],
  office: ['services-team', 'A team working at computers in an office'],
  code: ['art/services', 'Screens of program code connected by a data flow diagram'],
  laptop: ['art/saas', 'Hands typing on a laptop that shows a software dashboard'],
  ai: ['art/ai', 'A finger reaching towards a circuit board chip labelled AI'],
  servers: ['platform-core', 'Rows of server drives lit in a data centre'],
  city: ['art/city-network', 'A city seen from above with lines of light joining its streets'],
  doctor: ['scribe/sign', 'A doctor sitting at a desk with a laptop'],
  video: ['industries/education-training', 'A tutor teaching a small group over a video call'],
  workshop: ['industries/home-property', 'Tradespeople working together in a workshop'],
  dining: ['problems/orders', 'A waiter serving wine to guests at a restaurant table'],
} as const;

const photo = (key: keyof typeof PHOTO) => ({
  image: `/images/${PHOTO[key][0]}.webp`,
  imageAlt: PHOTO[key][1],
});

const features = (
  items: readonly { title: string; text: string }[],
  look: [topic: string, picture: keyof typeof PHOTO, flow: Feature['flow']][],
): Feature[] =>
  items.map((item, i) => {
    const [topic, picture, flow] = look[i % look.length]!;
    return { title: item.title, text: item.text, topic, flow, ...photo(picture) };
  });

export const LEADERSHIP_DUTIES = features(LEADERSHIP.duties, [
  ['Product', 'dining', 'quality'],
  ['AI', 'doctor', 'person'],
  ['Privacy', 'servers', 'data'],
  ['Honesty', 'meeting', 'source'],
]);

export const CAREER_FEATURES = features(CAREER_REASONS, [
  ['Impact', 'clinic', 'used'],
  ['Variety', 'workshop', 'range'],
  ['AI', 'ai', 'person'],
  ['Mix', 'meeting', 'mix'],
  ['Markets', 'city', 'markets'],
  ['Care', 'laptop', 'data'],
]);

const cards = (
  items: readonly Omit<PhotoCard, 'image' | 'imageAlt'>[],
  pictures: (keyof typeof PHOTO)[],
): PhotoCard[] => items.map((item, i) => ({ ...item, ...photo(pictures[i % pictures.length]!) }));

export const LEADERSHIP_PROMISES = cards(LEADERSHIP_APPROACH.promises, [
  'showroom',
  'office',
  'meeting',
]);

export const CAREER_AREA_CARDS = cards(CAREER_AREAS, ['code', 'ai', 'laptop', 'headset']);

const ROUTE_LINKS = [
  'Write to sales',
  'Ask for support',
  'Send a media query',
  'Suggest a partnership',
  'See careers',
  'Report a weakness',
];

export const CONTACT_CARDS = cards(
  CONTACT_ROUTES.map((route, i) => ({
    title: route.title,
    text: route.text,
    link: { label: ROUTE_LINKS[i] ?? route.title, href: route.href },
    reload: true,
    email: route.email,
  })),
  ['meeting', 'headset', 'video', 'gym', 'office', 'servers'],
);
