'use client';

import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/**
 * The session time in the event's own zone is always in the HTML (so search engines and visitors
 * without scripts see one clear answer). In the browser the visitor's local time is added beside it.
 */
export function EventTime({
  start,
  day,
  time,
  locale,
}: {
  start: string;
  day: string;
  time: string;
  locale: string;
}) {
  const local = useSyncExternalStore(
    noop,
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short',
      }).format(new Date(start)),
    () => '',
  );
  return (
    <time dateTime={start}>
      {day}, {time}
      {local && <span className="block text-sm font-normal text-ink-500">Your time: {local}</span>}
    </time>
  );
}
