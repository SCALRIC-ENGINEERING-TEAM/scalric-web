import Link from 'next/link';
import { ArrowRight, MapPin, Video } from 'lucide-react';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import {
  EVENT_KIND_LABEL,
  eventState,
  formatEventTime,
  type ScalricEvent,
} from '@/lib/site/events-facts';

/** One card per event: date block, type, title, one line, where, and a single link to its page. */
export function EventList({ country, events }: { country: CountryCode; events: ScalricEvent[] }) {
  const locale = COUNTRIES[country].locale;
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {events.map((e) => {
        const when = formatEventTime(e, locale);
        const state = eventState(e);
        return (
          <li
            key={e.slug}
            className="group relative flex gap-5 rounded-2xl border border-line bg-white p-6 transition-colors focus-within:border-brand-600 hover:border-brand-600"
          >
            <time
              dateTime={e.start}
              className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700"
            >
              <span className="text-xs font-bold uppercase">{when.month}</span>
              <span className="text-2xl font-extrabold leading-none">{when.dayOfMonth}</span>
            </time>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-sm font-semibold text-ink-500">
                {EVENT_KIND_LABEL[e.kind]} · {when.time}
              </p>
              <h3 className="mt-1 text-xl font-extrabold leading-snug text-ink-950">
                <Link
                  href={localHref(country, `/events/${e.slug}/`)}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                >
                  {e.title}
                </Link>
              </h3>
              <p className="mt-2 text-ink-700">{e.summary}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-500">
                {e.format === 'online' ? (
                  <Video aria-hidden className="size-4" />
                ) : (
                  <MapPin aria-hidden className="size-4" />
                )}
                {e.format === 'online' ? 'Online' : (e.location?.city ?? 'In person')}
              </p>
              <span
                aria-hidden
                className="mt-4 flex items-center gap-2 text-sm font-bold text-brand-700"
              >
                {state === 'on-demand'
                  ? 'Watch on demand'
                  : state === 'announced'
                    ? 'Get the details'
                    : 'Register'}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
