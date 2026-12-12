'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';

export interface RoleRow {
  href: string;
  title: string;
  team: string;
  location: string;
  type: string;
  remote: string;
}

const field =
  'min-h-12 w-full rounded-xl border border-line bg-white px-4 font-medium text-ink-950 focus:border-brand-600';

function Select({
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
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold text-ink-950">{label}</span>
      <select className={field} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

/** Searchable open roles with team, location and type filters. */
export function RoleList({ roles }: { roles: RoleRow[] }) {
  const searchId = useId();
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const unique = (key: 'team' | 'location' | 'type') =>
    [...new Set(roles.map((r) => r[key]))].sort();
  const needle = query.trim().toLowerCase();
  const shown = roles.filter(
    (r) =>
      (!team || r.team === team) &&
      (!location || r.location === location) &&
      (!type || r.type === type) &&
      (!needle || `${r.title} ${r.team} ${r.location}`.toLowerCase().includes(needle)),
  );

  return (
    <>
      <div className="grid gap-4 rounded-[1.5rem] border border-line bg-white p-5 shadow-card sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <label htmlFor={searchId} className="mb-1.5 block text-sm font-extrabold text-ink-950">
            Search roles
          </label>
          <span className="relative block">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-500"
            />
            <input
              id={searchId}
              type="search"
              maxLength={80}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, team or city"
              className={`${field} pl-11`}
            />
          </span>
        </div>
        <Select label="Team" options={unique('team')} value={team} onChange={setTeam} />
        <Select
          label="Location"
          options={unique('location')}
          value={location}
          onChange={setLocation}
        />
        <Select label="Type" options={unique('type')} value={type} onChange={setType} />
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-ink-700">
        {shown.length} {shown.length === 1 ? 'role' : 'roles'}
      </p>
      <ul className="mt-3 space-y-3">
        {shown.map((r) => (
          <li
            key={r.href}
            className="group relative flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-600"
          >
            <div>
              <h3 className="text-xl font-extrabold">
                <Link
                  href={r.href}
                  className="after:absolute after:inset-0 group-hover:text-brand-700"
                >
                  {r.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-700">
                {r.team} · {r.location} · {r.type} · {r.remote}
              </p>
            </div>
            <span
              aria-hidden
              className="grid size-11 place-items-center rounded-full bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white"
            >
              <ArrowRight className="size-4" />
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
