'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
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
 * Thin top bar (CNCF pattern), centred in the same container as the nav.
 * One line on every screen size; can be closed, and stays closed for the visitor.
 */
export function AnnouncementBar({ country }: { country: CountryCode }) {
  const dismissed = useSyncExternalStore(subscribe, wasDismissed, () => false);
  const [closedNow, setClosedNow] = useState(false); // covers blocked storage
  const visible = !dismissed && !closedNow;

  if (!visible) return null;

  return (
    <div className="bg-brand-600 text-white">
      <div className="relative mx-auto flex h-10 w-full max-w-site items-center justify-center px-12 text-sm font-medium">
        <p className="truncate">
          <span className="hidden md:inline">
            Meet AI Scribe: finish clinical notes in the room, not after hours.{' '}
          </span>
          <span className="md:hidden">Meet AI Scribe for clinics. </span>
          <Link
            href={localHref(country, '/products/healthcare-medical/ai-scribe/')}
            aria-label="Explore AI Scribe"
            className="font-bold underline underline-offset-2 hover:text-brand-100"
          >
            <span className="hidden sm:inline">Explore AI Scribe →</span>
            <span className="sm:hidden">Explore →</span>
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
          className="absolute right-2 grid size-8 place-items-center rounded-md hover:bg-white/15 sm:right-4 lg:right-6"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
