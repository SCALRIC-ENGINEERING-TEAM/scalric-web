'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  CONSENT_EVENT_OPEN,
  readConsent,
  readConsentRaw,
  saveConsent,
  subscribeConsent,
} from '@/lib/consent/consent';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const PILL =
  'inline-flex h-12 items-center justify-center rounded-full border-2 border-brand-600 bg-white px-8 text-[0.95rem] font-bold text-brand-600 transition-colors hover:bg-brand-50 focus-visible:bg-brand-50';

/**
 * Cookie and privacy notice, styled like a floating card (rounded, light, one clear button).
 * - Everything non-essential stays OFF until the visitor chooses.
 * - UK, Australia and India: "Accept all" and "Decline non-essential" carry equal weight.
 * - US: "Okay" plus a clear "Do not sell or share my personal information" opt-out.
 * - A preferences panel lets visitors pick analytics and marketing separately.
 * - Can be reopened any time from the footer ("Cookie settings").
 */
export function CookieConsent({ country }: { country: CountryCode }) {
  // '' = no choice saved yet. 'pending' only on the server and during hydration, so the notice
  // never flashes for visitors who already chose.
  const stored = useSyncExternalStore(subscribeConsent, readConsentRaw, () => 'pending');
  const [reopened, setReopened] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const titleId = useId();
  const firstButton = useRef<HTMLButtonElement>(null);
  const us = country === 'us';
  const open = stored === '' || reopened;

  // Footer "Cookie settings" link: reopen with the saved choices pre-filled.
  useEffect(() => {
    const reopen = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setPrefs(true);
      setReopened(true);
    };
    window.addEventListener(CONSENT_EVENT_OPEN, reopen);
    return () => window.removeEventListener(CONSENT_EVENT_OPEN, reopen);
  }, []);

  useEffect(() => {
    if (open && prefs) firstButton.current?.focus();
  }, [open, prefs]);

  const choose = (a: boolean, m: boolean) => {
    saveConsent({ analytics: a, marketing: m });
    setAnalytics(a);
    setMarketing(m);
    setReopened(false);
    setPrefs(false);
  };

  if (!open) return null;

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-3xl border border-line bg-surface/95 p-6 shadow-[0_24px_70px_-20px_rgb(10_19_38/0.45)] backdrop-blur sm:bottom-5 sm:p-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div>
          <h2 id={titleId} className="text-xl font-extrabold text-ink-950 sm:text-2xl">
            This website processes personal data
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            Essential cookies keep the site working. With your permission we also use analytics and
            marketing cookies to improve Scalric. You can change your choice at any time.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          {us ? (
            <button type="button" onClick={() => choose(true, true)} className={PILL}>
              Okay
            </button>
          ) : (
            <>
              <button type="button" onClick={() => choose(true, true)} className={PILL}>
                Accept all
              </button>
              <button type="button" onClick={() => choose(false, false)} className={PILL}>
                Decline non-essential
              </button>
            </>
          )}
        </div>
      </div>

      {prefs && (
        <fieldset className="mt-6 rounded-2xl border border-line bg-white p-5">
          <legend className="px-2 text-sm font-bold text-ink-950">Cookie preferences</legend>
          <ul className="divide-y divide-line">
            <li className="flex items-start justify-between gap-4 py-3">
              <div>
                <p className="font-semibold text-ink-950">Essential</p>
                <p className="text-sm text-ink-500">
                  Needed for security, forms and your choices. Always on.
                </p>
              </div>
              <span className="mt-1 text-sm font-semibold text-ink-500">Always on</span>
            </li>
            <Toggle
              label="Analytics"
              text="Helps us see which pages are useful, so we can improve them."
              checked={analytics}
              onChange={setAnalytics}
              refEl={firstButton}
            />
            <Toggle
              label="Marketing"
              text="Measures our ads and shows more relevant Scalric ads."
              checked={marketing}
              onChange={setMarketing}
            />
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => choose(analytics, marketing)} className={PILL}>
              Save my choices
            </button>
          </div>
        </fieldset>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-950">
        <button
          type="button"
          aria-expanded={prefs}
          aria-label="Cookie preferences"
          onClick={() => setPrefs((v) => !v)}
          className="grid size-9 place-items-center rounded-lg hover:bg-white focus-visible:bg-white"
        >
          <SlidersHorizontal aria-hidden className="size-5" />
        </button>
        {us && (
          <button
            type="button"
            onClick={() => choose(false, false)}
            className="font-medium underline-offset-4 hover:underline"
          >
            Do not sell or share my personal information
          </button>
        )}
        <Link
          href={localHref(country, '/legal/privacy/')}
          className="font-medium underline-offset-4 hover:underline"
        >
          See our privacy policy
        </Link>
      </div>
    </section>
  );
}

function Toggle({
  label,
  text,
  checked,
  onChange,
  refEl,
}: {
  label: string;
  text: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  refEl?: React.Ref<HTMLButtonElement>;
}) {
  return (
    <li className="flex items-start justify-between gap-4 py-3">
      <div>
        <p className="font-semibold text-ink-950">{label}</p>
        <p className="text-sm text-ink-500">{text}</p>
      </div>
      <button
        ref={refEl}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-line'}`}
      >
        <span
          className={`absolute left-1 top-1 size-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
    </li>
  );
}
