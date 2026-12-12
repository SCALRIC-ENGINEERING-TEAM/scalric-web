import { countryPath, isCountryCode } from '@/lib/countries';
import { SITE } from '@/lib/site/config';
import { eventState, findEvent } from '@/lib/site/events-facts';
import { getEvents } from '@/lib/site/events-source';

export const revalidate = 3600;
export const generateStaticParams = async () => (await getEvents()).map((e) => ({ slug: e.slug }));

const BACKSLASH = String.fromCharCode(92);
const CRLF = '\r\n';

const stamp = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

/** Escapes text for an iCalendar value: backslash, semicolon, comma and line breaks. */
const escape = (value: string) =>
  value
    .split(BACKSLASH)
    .join(BACKSLASH + BACKSLASH)
    .replace(/([;,])/g, `${BACKSLASH}$1`)
    .replace(/\r?\n/g, `${BACKSLASH}n`);

/** Lines over 75 characters continue on the next line, which starts with a space. */
const fold = (line: string) =>
  line.length <= 75 ? line : (line.match(/.{1,74}/gu) ?? []).join(`${CRLF} `);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ country: string; slug: string }> },
) {
  const { country, slug } = await params;
  const event = findEvent(slug, await getEvents());
  const state = event && eventState(event);
  if (
    !isCountryCode(country) ||
    !event ||
    (event.countries && !event.countries.includes(country)) ||
    (state !== 'open' && state !== 'announced')
  ) {
    return new Response('Not found', { status: 404 });
  }
  const url = `${SITE.url}${countryPath(country, `/events/${event.slug}/`)}`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${SITE.name}//Events//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.slug}@${new URL(SITE.url).hostname}`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(event.start)}`,
    `DTEND:${stamp(event.end)}`,
    `SUMMARY:${escape(event.title)}`,
    `DESCRIPTION:${escape(`${event.summary}\n${url}`)}`,
    `URL:${url}`,
    ...(event.location
      ? [`LOCATION:${escape(`${event.location.name}, ${event.location.address}`)}`]
      : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return new Response(lines.map(fold).join(CRLF) + CRLF, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${event.slug}.ics"`,
    },
  });
}
