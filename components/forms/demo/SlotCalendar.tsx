'use client';

import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe } from 'lucide-react';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const pad = (n: number) => String(n).padStart(2, '0');
/** The day an instant falls on for the visitor. */
const dayKey = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const fromKey = (key: string) => new Date(`${key}T12:00:00`);

/**
 * A month calendar of the days that have open times, and the times for the chosen day.
 * Everything is shown in the visitor's own time zone.
 */
export function SlotCalendar({
  slots,
  locale,
  value,
  onChange,
}: {
  slots: string[];
  locale: string;
  value: string;
  onChange: (slot: string) => void;
}) {
  const byDay = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const slot of slots) map.set(dayKey(slot), [...(map.get(dayKey(slot)) ?? []), slot]);
    return map;
  }, [slots]);
  const days = [...byDay.keys()];
  const months = [...new Set(days.map((d) => d.slice(0, 7)))];

  const [picked, setPicked] = useState(() => (value ? dayKey(value) : (days[0] ?? '')));
  const day = byDay.has(picked) ? picked : (days[0] ?? '');
  const [shown, setShown] = useState(() => day.slice(0, 7));
  const month = months.includes(shown) ? shown : (months[0] ?? '');
  const grid = useRef<HTMLDivElement>(null);

  if (!day) return null;
  const first = fromKey(`${month}-01`);
  const blanks = (first.getDay() + 6) % 7;
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const monthIndex = months.indexOf(month);
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, options).format(date);
  // One day in the grid takes Tab; the arrows move between open days.
  const tabDay = day.startsWith(month) ? day : days.find((d) => d.startsWith(month));

  const select = (key: string) => {
    setPicked(key);
    setShown(key.slice(0, 7));
    if (value && dayKey(value) !== key) onChange('');
  };

  const onKeyDown = (event: React.KeyboardEvent, key: string) => {
    const index = days.indexOf(key);
    const shift = (n: number) => {
      const target = fromKey(key);
      target.setDate(target.getDate() + n);
      return dayKey(target.toISOString());
    };
    const next = {
      ArrowLeft: days[index - 1],
      ArrowRight: days[index + 1],
      ArrowUp: shift(-7),
      ArrowDown: shift(7),
      Home: days[0],
      End: days.at(-1),
    }[event.key];
    if (!next || !byDay.has(next)) return;
    event.preventDefault();
    select(next);
    requestAnimationFrame(() =>
      grid.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus(),
    );
  };

  const arrow =
    'grid size-10 place-items-center rounded-lg border border-line text-brand-700 hover:border-brand-600 disabled:opacity-35';

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={monthIndex <= 0}
          onClick={() => setShown(months[monthIndex - 1]!)}
          className={arrow}
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <p aria-live="polite" className="font-extrabold text-ink-950">
          {format(first, { month: 'long', year: 'numeric' })}
        </p>
        <button
          type="button"
          aria-label="Next month"
          disabled={monthIndex >= months.length - 1}
          onClick={() => setShown(months[monthIndex + 1]!)}
          className={arrow}
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>

      <div ref={grid} role="group" aria-label="Choose a day" className="mt-3">
        <div
          aria-hidden
          className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-ink-500"
        >
          {WEEKDAYS.map((w) => (
            <span key={w} className="py-1">
              {w}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: blanks }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {Array.from({ length }, (_, i) => {
            const key = `${month}-${pad(i + 1)}`;
            const open = byDay.has(key);
            const on = key === day;
            return (
              <button
                key={key}
                type="button"
                data-day={key}
                disabled={!open}
                tabIndex={key === tabDay ? 0 : -1}
                aria-pressed={open ? on : undefined}
                aria-label={format(fromKey(key), {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
                onClick={() => select(key)}
                onKeyDown={(event) => onKeyDown(event, key)}
                className={`h-11 rounded-lg text-sm tabular-nums transition-colors ${
                  on
                    ? 'bg-brand-600 font-extrabold text-white'
                    : open
                      ? 'bg-brand-50 font-bold text-brand-700 hover:bg-brand-600/15'
                      : 'text-ink-500/45'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 font-extrabold text-ink-950">
        {format(fromKey(day), { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-700">
        <Globe aria-hidden className="size-3.5 shrink-0 text-brand-600" />
        Times in your time zone:{' '}
        {Intl.DateTimeFormat().resolvedOptions().timeZone.replace('_', ' ')}
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {byDay.get(day)!.map((slot) => {
          const on = slot === value;
          return (
            <li key={slot}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onChange(slot)}
                className={`h-11 w-full rounded-lg border text-sm font-bold tabular-nums transition-colors ${
                  on
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-line bg-white text-ink-950 hover:border-brand-600'
                }`}
              >
                {format(new Date(slot), { hour: 'numeric', minute: '2-digit' })}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
