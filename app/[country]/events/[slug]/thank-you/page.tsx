import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { Section } from '@/components/blocks/company/Blocks';
import { EventTime } from '@/components/blocks/events/EventTime';
import { COUNTRIES, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { findEvent, formatEventTime } from '@/lib/site/events-facts';
import { getEvents } from '@/lib/site/events-source';

type Props = { params: Promise<{ country: string; slug: string }> };

export const generateStaticParams = async () => (await getEvents()).map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: `/events/${slug}/thank-you/`,
    title: 'You are registered | Scalric',
    description: 'Your event registration is confirmed.',
    noindex: true,
  });
}

export default async function EventThankYouPage({ params }: Props) {
  const { country, slug } = await params;
  const event = isCountryCode(country) ? findEvent(slug, await getEvents()) : undefined;
  if (!isCountryCode(country) || !event) notFound();
  const L = (href: string) => localHref(country, href);
  const locale = COUNTRIES[country].locale;
  const when = formatEventTime(event, locale);

  return (
    <Section id="thanks" eyebrow="Registered" title="You are" highlight="on the list">
      <div className="max-w-2xl rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
        <p className="flex items-start gap-3 text-lg font-bold text-ink-950">
          <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-700" />
          Thank you. We will email your joining details and a reminder before the session.
        </p>
        <p className="mt-5 font-extrabold text-ink-950">{event.title}</p>
        <p className="mt-1 text-ink-700">
          <EventTime start={event.start} day={when.day} time={when.time} locale={locale} />
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <a
            href={L(`/events/${event.slug}/calendar.ics`)}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
          >
            Add to calendar <ArrowRight aria-hidden className="size-4" />
          </a>
          <Link
            href={L('/events/')}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
          >
            See other events <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
