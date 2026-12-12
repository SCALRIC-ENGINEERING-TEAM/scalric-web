import type { Metadata } from 'next';
import Link from 'next/link';
import { getEvents } from '@/lib/site/events-source';
import { ArrowRight, CalendarCheck, MonitorPlay, Newspaper, Video } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { EventSteps } from '@/components/blocks/events/EventSteps';
import { EventAlert } from '@/components/blocks/events/EventAlert';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { EventsHeroPhotos } from '@/components/blocks/events/EventsHeroPhotos';
import { EventList } from '@/components/blocks/hub/EventList';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { localHref } from '@/lib/countries/href';
import {
  EVENT_FORMATS,
  EVENTS_FAQ,
  EVENT_SECTIONS,
  EVENT_STEPS,
  recordings,
  upcomingEvents,
} from '@/lib/site/events-facts';

const MORE = [
  {
    label: 'Webinars',
    text: EVENT_SECTIONS.webinars.intro,
    href: '/events/webinars/',
    Icon: Video,
  },
  {
    label: 'Watch on demand',
    text: EVENT_SECTIONS['on-demand'].intro,
    href: '/events/on-demand/',
    Icon: MonitorPlay,
  },
  {
    label: 'Insights',
    text: 'Short guides on bookings, calls and retention for service businesses.',
    href: '/insights/',
    Icon: Newspaper,
  },
  {
    label: 'Book a demo',
    text: 'See the products running and talk through what would suit your business.',
    href: '/book-a-demo/',
    Icon: CalendarCheck,
  },
];

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Events, Webinars and Workshops for Service Businesses | Scalric';
const DESCRIPTION =
  'Live webinars, workshops and conference meetings from the Scalric team about software and AI for clinics, studios, restaurants and trades. Register free or watch on demand.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const events = await getEvents();
  return buildMetadata({
    country,
    path: '/events/',
    title: TITLE,
    description: DESCRIPTION,
    noindex:
      upcomingEvents(country, new Date(), events).length === 0 &&
      recordings(country, new Date(), events).length === 0,
  });
}

export default async function EventsPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const events = await getEvents();
  const upcoming = upcomingEvents(country, new Date(), events);
  const onDemand = recordings(country, new Date(), events).slice(0, 4);

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events/' },
        ]}
        eyebrow="Events"
        title="Events, webinars and workshops"
        highlight="for service businesses"
        intro="Learn how software and AI cut admin in clinics, studios, restaurants and trades. Join a live session and ask your questions, or watch a recording whenever you like."
        description={DESCRIPTION}
        plain
        visual={<EventsHeroPhotos />}
      />
      <Section
        id="upcoming"
        surface
        eyebrow="Upcoming"
        title="Register for the next"
        highlight="live session"
      >
        {upcoming.length > 0 ? (
          <EventList country={country} events={upcoming} />
        ) : (
          <EventAlert
            country={country}
            source="events-hub"
            message="Next event announced soon. Join the list and we will email you when it opens."
          />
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
      <Section
        id="how-it-works"
        eyebrow="How it works"
        title="From sign-up to"
        highlight="recording"
        intro="Every session is free, and you never need to attend live to get the content."
      >
        <EventSteps steps={EVENT_STEPS} />
      </Section>
      {onDemand.length > 0 && (
        <Section
          id="on-demand"
          eyebrow="On demand"
          title="Watch a session"
          highlight="when it suits you"
        >
          <EventList country={country} events={onDemand} />
        </Section>
      )}
      <section
        id="more"
        aria-labelledby="more-h2"
        className="relative isolate scroll-mt-32 bg-white py-14 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
            <SectionHeading
              id="more-h2"
              align="stack"
              size="md"
              eyebrow="Keep learning"
              title="Not ready for a live session?"
              highlight="Start here"
              intro="Read, watch or talk to us. Every option is free and none needs a sign-up."
            />
            <ul className="border-t border-line">
              {MORE.map(({ label, text, href, Icon }) => (
                <li key={href} className="border-b border-line">
                  <Link
                    href={localHref(country, href)}
                    className="group flex items-center gap-4 py-5 transition-colors hover:bg-brand-50/50 sm:px-2"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-extrabold text-ink-950 group-hover:text-brand-700">
                        {label}
                      </span>
                      <span className="mt-0.5 block leading-snug text-ink-700">{text}</span>
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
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
