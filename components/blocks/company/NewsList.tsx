'use client';

import Link from 'next/link';
import { useState } from 'react';

export interface NewsRow {
  href: string;
  type: string;
  headline: string;
  subhead: string;
  date: string;
  dateLabel: string;
}

function Filter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-extrabold text-ink-950">{label}</span>
      {['All', ...options].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-bold text-ink-700 transition-colors hover:border-brand-600 aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-white"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/** Announcements by date, filtered by type and year. Everything is in the first HTML. */
export function NewsList({ items }: { items: NewsRow[] }) {
  const [type, setType] = useState('All');
  const [year, setYear] = useState('All');
  const types = [...new Set(items.map((i) => i.type))];
  const years = [...new Set(items.map((i) => i.date.slice(0, 4)))];
  const shown = items.filter(
    (i) => (type === 'All' || i.type === type) && (year === 'All' || i.date.startsWith(year)),
  );

  return (
    <>
      <div className="flex flex-col gap-4 rounded-[1.5rem] border border-line bg-white p-4 shadow-card lg:flex-row lg:justify-between">
        <Filter label="Type" options={types} value={type} onChange={setType} />
        <Filter label="Year" options={years} value={year} onChange={setYear} />
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-ink-700">
        {shown.length} {shown.length === 1 ? 'item' : 'items'}
      </p>
      <ul className="mt-3 space-y-3">
        {shown.map((item) => (
          <li
            key={item.href}
            className="group relative grid gap-3 rounded-[1.5rem] border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-600 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8 lg:p-6"
          >
            <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-start">
              <time dateTime={item.date} className="text-sm font-extrabold text-ink-950">
                {item.dateLabel}
              </time>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                {item.type}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-extrabold leading-snug">
                <Link
                  href={item.href}
                  className="after:absolute after:inset-0 group-hover:text-brand-700"
                >
                  {item.headline}
                </Link>
              </h3>
              <p className="mt-1.5 leading-relaxed text-ink-700">{item.subhead}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
