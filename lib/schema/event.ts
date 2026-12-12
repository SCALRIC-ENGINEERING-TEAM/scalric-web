import { COUNTRIES, countryPath, type CountryCode } from '@/lib/countries';
import { eventState, type ScalricEvent } from '@/lib/site/events-facts';
import { SITE } from '@/lib/site/config';

const STATUS = {
  open: 'https://schema.org/EventScheduled',
  announced: 'https://schema.org/EventScheduled',
  postponed: 'https://schema.org/EventPostponed',
  cancelled: 'https://schema.org/EventCancelled',
} as const;

const MODE = {
  online: 'https://schema.org/OnlineEventAttendanceMode',
  'in-person': 'https://schema.org/OfflineEventAttendanceMode',
  hybrid: 'https://schema.org/MixedEventAttendanceMode',
} as const;

const HAS_OFFSET = /(Z|[+-]\d{2}:\d{2})$/;

/**
 * Event data for one event's own page only, never a list. Returns null once the event is over
 * (the markup must go with it) or when the dates carry no time zone offset, which Google needs.
 */
export function eventJsonLd(event: ScalricEvent, country: CountryCode, now = new Date()) {
  const state = eventState(event, now);
  if (state === 'past' || state === 'on-demand') return null;
  if (!HAS_OFFSET.test(event.start) || !HAS_OFFSET.test(event.end)) return null;
  const url = `${SITE.url}${countryPath(country, `/events/${event.slug}/`)}`;
  const online = event.format !== 'in-person';
  const place = event.location && {
    '@type': 'Place',
    name: event.location.name,
    address: event.location.address,
  };
  const location = [
    ...(online ? [{ '@type': 'VirtualLocation', url }] : []),
    ...(place ? [place] : []),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.summary,
    url,
    startDate: event.start,
    endDate: event.end,
    eventStatus: STATUS[state],
    eventAttendanceMode: MODE[event.format],
    location: location.length === 1 ? location[0] : location,
    organizer: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    offers: {
      '@type': 'Offer',
      url,
      price: '0',
      priceCurrency: COUNTRIES[country].currency,
      availability: 'https://schema.org/InStock',
    },
  };
}
