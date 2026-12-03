'use client';

import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const STORAGE_KEY = 'scalric_banner_ai_scribe_v1';
const CHANGE_EVENT = 'scalric:banner-change';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function wasDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false; // storage blocked: keep the bar visible
  }
}

/**
 * Thin announcement bar above the header, centred in the same container as the nav.
 * One line on every screen size. It can be closed and stays closed for that visitor.
 * It scrolls away with the page; the header below it is the sticky one.
 */
export function AnnouncementBar({ country }: { country: CountryCode }) {
  const dismissed = useSyncExternalStore(subscribe, wasDismissed, () => false);
  const [closedNow, setClosedNow] = useState(false); // covers blocked storage
  if (dismissed || closedNow) return null;

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="border-b border-white/10 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700 text-white"
    >
      <div className="relative mx-auto flex min-h-11 w-full max-w-site items-center justify-center px-12 py-1.5 sm:px-14">
        <p className="flex min-w-0 items-center justify-center gap-2.5 text-sm">
          <span className="hidden shrink-0 rounded-full sm:inline bg-white/15 px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] ring-1 ring-inset ring-white/25">
            Flagship
          </span>
          <span className="truncate">
            <span className="hidden font-medium md:inline">
              Meet AI Scribe: finish clinical notes in the room, not after hours.
            </span>
            <span className="font-medium md:hidden">Meet AI Scribe for clinics.</span>
          </span>
          <Link
            href={localHref(country, '/products/healthcare-medical/ai-scribe/')}
            aria-label="Explore AI Scribe"
            className="group inline-flex shrink-0 items-center gap-1 font-bold underline-offset-4 hover:underline focus-visible:underline"
          >
            <span className="hidden sm:inline">Explore AI Scribe</span>
            <span className="sm:hidden">Explore</span>
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </p>

        <button
          type="button"
          aria-label="Close announcement"
          onClick={() => {
            setClosedNow(true);
            try {
              localStorage.setItem(STORAGE_KEY, '1');
              window.dispatchEvent(new Event(CHANGE_EVENT));
            } catch {
              /* ignore: closedNow already hides it for this visit */
            }
          }}
          className="absolute right-1.5 grid size-9 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:bg-white/15 sm:right-4 lg:right-6"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
