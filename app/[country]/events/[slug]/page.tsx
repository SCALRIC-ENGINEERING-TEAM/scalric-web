import type { Metadata } from 'next';
import { getEvents } from '@/lib/site/events-source';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarPlus, Check, Clock, MapPin, Video } from 'lucide-react';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { Section } from '@/components/blocks/company/Blocks';
import { EventAlert } from '@/components/blocks/events/EventAlert';
import { EventList } from '@/components/blocks/hub/EventList';
import { EventsHeroPhotos } from '@/components/blocks/events/EventsHeroPhotos';
import { EventTime } from '@/components/blocks/events/EventTime';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { EventRegisterForm } from '@/components/forms/EventRegisterForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/LinkButton';
import { COUNTRIES, isCountryCode, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { eventJsonLd } from '@/lib/schema/event';
import {
  EVENTS_FAQ,
  EVENT_FORMATS,
  EVENT_KIND_LABEL,
  EVENT_SECTIONS,
  eventState,
  findEvent,
  formatEventTime,
  recordings,
  upcomingEvents,
  type EventSection,
  type ScalricEvent,
} from '@/lib/site/events-facts';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = async () => [
  ...Object.keys(EVENT_SECTIONS).map((slug) => ({ slug })),
  ...(await getEvents()).map((e) => ({ slug: e.slug })),
];

const isSection = (value: string): value is EventSection => value in EVENT_SECTIONS;
const itemsFor = (section: EventSection, country: CountryCode, events: readonly ScalricEvent[]) =>
  section === 'webinars'
    ? upcomingEvents(country, new Date(), events).filter((e) => e.kind === 'webinar')
    : recordings(country, new Date(), events);

const eventFor = (slug: string, country: CountryCode, events: readonly ScalricEvent[]) => {
  const event = findEvent(slug, events);
  return event && (!event.countries || event.countries.includes(country)) ? event : undefined;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  if (!isCountryCode(country)) return {};
  if (isSection(slug)) {
    const meta = EVENT_SECTIONS[slug];
    return buildMetadata({
      country,
      path: `/events/${slug}/`,
      title: `${meta.label} | Scalric`,
      description: meta.description,
      noindex: itemsFor(slug, country, await getEvents()).length === 0,
    });
  }
  const events = await getEvents();
  const event = eventFor(slug, country, events);
  if (!event) return {};
  const when = formatEventTime(event, COUNTRIES[country].locale);
  return buildMetadata({
    country,
    path: `/events/${slug}/`,
    title: `${event.title} | Scalric`,
    description: `${event.summary} ${when.day}, ${when.time}.`.slice(0, 158),
    availableIn: event.countries,
    noindex: eventState(event) === 'past',
  });
}

export default async function EventPage({ params }: Props) {
  const { country, slug } = await params;
  if (!isCountryCode(country)) notFound();
  if (isSection(slug)) return <SectionPage country={country} section={slug} />;
  const events = await getEvents();
  const event = eventFor(slug, country, events);
  if (!event) notFound();
  return <EventDetail country={country} event={event} />;
}

async function SectionPage({ country, section }: { country: CountryCode; section: EventSection }) {
  const meta = EVENT_SECTIONS[section];
  const items = itemsFor(section, country, await getEvents());
  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events/' },
          { name: meta.label, path: `/events/${section}/` },
        ]}
        eyebrow={meta.label}
        title={meta.title}
        highlight={meta.highlight}
        intro={meta.intro}
        description={meta.description}
        plain
        visual={<EventsHeroPhotos />}
      />
      <Section id="list" surface eyebrow="Schedule" title={meta.list[0]} highlight={meta.list[1]}>
        {items.length > 0 ? (
          <EventList country={country} events={items} />
        ) : (
          <EventAlert country={country} source={`events-${section}`} message={meta.empty} />
        )}
      </Section>
      <FeatureCarousel
        id="formats"
        eyebrow="Ways to take part"
        title="Pick the session"
        highlight="that fits you"
        intro="Four ways to learn how software and AI can cut admin in a service business."
        noun="Format"
        items={EVENT_FORMATS.map((f) => ({
          ...f,
          link: f.link && { ...f.link, href: localHref(country, f.link.href) },
        }))}
      />
      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="Before you"
        highlight="register"
        intro="Cost, recordings and how sessions run."
        items={EVENTS_FAQ}
        help={{
          title: 'Another question?',
          text: 'Ask the team and we will reply by email.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
    </>
  );
}

async function EventDetail({ country, event }: { country: CountryCode; event: ScalricEvent }) {
  const L = (href: string) => localHref(country, href);
  const locale = COUNTRIES[country].locale;
  const state = eventState(event);
  const when = formatEventTime(event, locale);
  const schema = eventJsonLd(event, country);
  const label = EVENT_KIND_LABEL[event.kind];
  const live = state === 'open';
  const related = upcomingEvents(country, new Date(), await getEvents()).filter(
    (e) => e.slug !== event.slug && e.topic === event.topic,
  );

  const notice =
    state === 'cancelled'
      ? 'This event has been cancelled. Join the list and we will tell you about the next one.'
      : state === 'postponed'
        ? 'This event has been postponed and the new date is not set yet. Join the list and we will email you the new date.'
        : state === 'announced'
          ? `Registration opens soon. Join the list and we will email you the day it opens.`
          : state === 'past'
            ? 'This event has finished. Join the list and we will tell you about the next one.'
            : null;

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events/' },
          { name: event.title, path: `/events/${event.slug}/` },
        ]}
        eyebrow={label}
        title={event.title}
        highlight=""
        intro={event.summary}
        description={event.summary}
        plain
        visual={
          live ? (
            <EventRegisterForm
              country={country}
              eventSlug={event.slug}
              eventType={event.kind}
              thanksHref={L(`/events/${event.slug}/thank-you/`)}
              privacyHref={L('/legal/privacy/')}
              recordingPromise={event.format !== 'in-person'}
            />
          ) : state === 'on-demand' && event.recordingUrl ? (
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-xl font-extrabold text-ink-950">Watch on demand</h2>
              <p className="mt-2 text-ink-700">
                The full session is free to watch. No sign-up needed.
              </p>
              <LinkButton href={event.recordingUrl} size="lg" arrow className="mt-5 w-full">
                Watch the recording
              </LinkButton>
            </div>
          ) : (
            notice && (
              <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <p role="status" className="text-lg font-extrabold leading-snug text-ink-950">
                  {notice}
                </p>
                <Link
                  href={L('/events/')}
                  className="mt-4 inline-flex items-center gap-2 font-bold text-brand-700 hover:underline"
                >
                  See other events <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            )
          )
        }
      >
        <ul className="mt-6 space-y-3 text-ink-950">
          <li className="flex items-start gap-3 font-bold">
            <Clock aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
            <span>
              <EventTime start={event.start} day={when.day} time={when.time} locale={locale} />
              <span className="block text-sm font-normal text-ink-500">{when.minutes} minutes</span>
            </span>
          </li>
          <li className="flex items-start gap-3 font-bold">
            {event.format === 'online' ? (
              <Video aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
            ) : (
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
            )}
            <span>
              {event.format === 'online'
                ? 'Online'
                : event.format === 'hybrid'
                  ? `Online and in ${event.location?.city ?? 'person'}`
                  : (event.location?.name ?? 'In person')}
              {event.location && (
                <span className="block text-sm font-normal text-ink-500">
                  {event.location.address}
                </span>
              )}
            </span>
          </li>
        </ul>
        {(live || state === 'announced') && (
          <a
            href={L(`/events/${event.slug}/calendar.ics`)}
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
          >
            <CalendarPlus aria-hidden className="size-4" /> Add to calendar
          </a>
        )}
      </CatalogHero>

      {notice && state !== 'open' && (
        <Section
          id="alerts"
          surface
          eyebrow="Stay informed"
          title="Hear about"
          highlight="the next one"
        >
          <EventAlert country={country} source={`event-${state}`} message={notice} />
        </Section>
      )}

      {event.learn.length > 0 && (
        <Section
          id="learn"
          eyebrow="What you will learn"
          title="Leave with"
          highlight="clear answers"
        >
          <ul className="grid gap-x-10 border-t border-line md:grid-cols-2">
            {event.learn.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-line py-4 font-semibold leading-snug text-ink-950"
              >
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {event.takeaways && event.takeaways.length > 0 && (
        <Section
          id="takeaways"
          surface
          eyebrow="Key takeaways"
          title="What was"
          highlight="covered"
        >
          <ul className="list-disc space-y-2 pl-6 text-lg text-ink-700">
            {event.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {event.agenda.length > 0 && (
        <Section id="agenda" surface eyebrow="Agenda" title="How the session" highlight="runs">
          <ol className="divide-y divide-line rounded-2xl border border-line bg-white">
            {event.agenda.map((slot) => (
              <li
                key={`${slot.time}-${slot.title}`}
                className="grid gap-1 p-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
              >
                <span className="font-bold text-brand-700">{slot.time}</span>
                <span>
                  <span className="block font-bold text-ink-950">{slot.title}</span>
                  {slot.speaker && <span className="text-sm text-ink-500">{slot.speaker}</span>}
                </span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {event.speakers.length > 0 && (
        <Section id="speakers" eyebrow="Speakers" title="Who you will" highlight="hear from">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {event.speakers.map((s) => (
              <li key={s.name} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-xl font-extrabold text-ink-950">{s.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-700">
                  {s.role}, {s.organisation}
                </p>
                <p className="mt-3 leading-relaxed text-ink-700">{s.bio}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {event.audience.length > 0 && (
        <Section
          id="audience"
          surface
          eyebrow="Who should attend"
          title="Made for"
          highlight="people like you"
        >
          <ul className="flex flex-wrap gap-3">
            {event.audience.map((a) => (
              <li
                key={a}
                className="rounded-lg border border-line bg-white px-4 py-2 font-semibold text-ink-950"
              >
                {a}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {event.faq.length > 0 && (
        <FaqBlock
          country={country}
          eyebrow="Questions"
          title="Before you"
          highlight="register"
          intro="Cost, recordings and what to bring."
          items={event.faq}
          help={{
            title: 'Another question?',
            text: 'Ask the team and we will reply by email.',
            cta: { label: 'Contact us', href: '/contact/' },
          }}
        />
      )}

      {((event.related?.length ?? 0) > 0 || related.length > 0) && (
        <Section id="related" eyebrow="Keep going" title="Related" highlight="reading and events">
          {event.related && event.related.length > 0 && (
            <ul className="mb-8 flex flex-wrap gap-x-8 gap-y-3">
              {event.related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={L(r.href)}
                    className="inline-flex items-center gap-2 font-bold text-brand-700 hover:underline"
                  >
                    {r.label} <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {related.length > 0 && <EventList country={country} events={related.slice(0, 2)} />}
        </Section>
      )}
    </>
  );
}
