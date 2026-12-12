'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronDown, X } from 'lucide-react';
import {
  CONSENT_EVENT_OPEN,
  readConsent,
  readConsentRaw,
  saveConsent,
  subscribeConsent,
} from '@/lib/consent/consent';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Accept and Reject share one style and size, so neither is easier to choose than the other. */
const CHOICE =
  'inline-flex h-12 items-center justify-center rounded-full border-2 border-brand-600 bg-white px-6 text-[0.95rem] font-bold text-brand-600 transition-colors hover:bg-brand-50 focus-visible:bg-brand-50';

const CATEGORIES = [
  {
    id: 'essential',
    label: 'Essential',
    text: 'Keep the site secure and working, and remember your cookie choice.',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    text: 'Show us which pages are useful and where visitors get stuck, so we can improve them.',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    text: 'Measure our adverts and show you more relevant Scalric ads on other sites.',
  },
] as const;

/**
 * Cookie and privacy notice.
 * - Nothing non-essential runs until the visitor chooses (Consent Mode v2 defaults to denied).
 * - Accept all, Reject non-essential and Manage preferences are always offered, with equal weight.
 * - The cross never counts as consent: on a first visit it keeps non-essential cookies off, and
 *   after reopening it closes without changing the saved choice.
 * - The choice is saved with a version and a timestamp, lasts six months, and can be changed any time
 *   from the footer ("Cookie settings"). Withdrawing consent deletes tracking cookies already set.
 * - US visitors also get a "Do not sell or share my personal information" opt-out.
 * - Keyboard and screen reader friendly: labelled dialog, announced result, focus returned.
 */
export function CookieConsent({ country }: { country: CountryCode }) {
  // '' = no valid choice saved. 'pending' only on the server and during hydration, so the notice
  // never flashes for visitors who already chose.
  const stored = useSyncExternalStore(subscribeConsent, readConsentRaw, () => 'pending');
  const [reopened, setReopened] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const titleId = useId();
  const textId = useId();
  const firstSwitch = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const us = country === 'us';
  const open = stored === '' || reopened;
  const L = (href: string) => localHref(country, href);

  // Footer "Cookie settings" link: reopen with the saved choices pre-filled.
  useEffect(() => {
    const reopen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setPrefs(true);
      setReopened(true);
    };
    window.addEventListener(CONSENT_EVENT_OPEN, reopen);
    return () => window.removeEventListener(CONSENT_EVENT_OPEN, reopen);
  }, []);

  // When the visitor opens preferences, move focus to the first switch.
  useEffect(() => {
    if (open && prefs) firstSwitch.current?.focus();
  }, [open, prefs]);

  const choose = (a: boolean, m: boolean) => {
    saveConsent({ analytics: a, marketing: m });
    setAnalytics(a);
    setMarketing(m);
    setReopened(false);
    setPrefs(false);
    setAnnouncement(
      a || m ? 'Your cookie choices have been saved.' : 'Non-essential cookies are switched off.',
    );
    // Put focus back where the visitor was (for example the footer link), if they came from there.
    returnFocus.current?.focus();
    returnFocus.current = null;
  };

  const dismiss = () => {
    if (!reopened) return choose(false, false);
    setReopened(false);
    setPrefs(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  };
  const dismissLabel = reopened
    ? 'Close without changing cookie settings'
    : 'Close and keep non-essential cookies off';

  const status = (
    <p role="status" aria-live="polite" className="sr-only">
      {announcement}
    </p>
  );

  if (!open) return status;

  return (
    <>
      {status}
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-describedby={textId}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && prefs) setPrefs(false); // collapses preferences, never skips the choice
        }}
        className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-h-[calc(100dvh-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border border-line bg-surface/95 p-6 shadow-[0_24px_70px_-20px_rgb(10_19_38/0.45)] backdrop-blur sm:bottom-5 sm:p-8"
      >
        <button
          type="button"
          aria-label={dismissLabel}
          title={dismissLabel}
          onClick={dismiss}
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-ink-700 transition-colors hover:bg-white hover:text-ink-950 sm:right-4 sm:top-4"
        >
          <X aria-hidden className="size-5" strokeWidth={2.25} />
        </button>
        <h2 id={titleId} className="pr-10 text-xl font-extrabold text-ink-950 sm:text-2xl">
          This website processes personal data
        </h2>
        <p id={textId} className="mt-2 text-sm leading-relaxed text-ink-700">
          Essential cookies keep the site working. With your permission we also use analytics and
          marketing cookies to improve Scalric. You can change your choice at any time.
        </p>

        {prefs && (
          <fieldset className="mt-5 rounded-2xl border border-line bg-white p-5">
            <legend className="px-2 text-sm font-bold text-ink-950">Cookie preferences</legend>
            <ul className="divide-y divide-line">
              {CATEGORIES.map((cat) => {
                const always = cat.id === 'essential';
                const on =
                  cat.id === 'analytics' ? analytics : cat.id === 'marketing' ? marketing : true;
                return (
                  <li key={cat.id} className="flex items-start justify-between gap-4 py-3">
                    <div>
                      <p id={`${titleId}-${cat.id}`} className="font-semibold text-ink-950">
                        {cat.label}
                      </p>
                      <p className="text-sm text-ink-700">{cat.text}</p>
                    </div>
                    {always ? (
                      <span className="mt-1 shrink-0 text-sm font-semibold text-ink-500">
                        Always on
                      </span>
                    ) : (
                      <button
                        ref={cat.id === 'analytics' ? firstSwitch : undefined}
                        type="button"
                        role="switch"
                        aria-checked={on}
                        aria-labelledby={`${titleId}-${cat.id}`}
                        onClick={() =>
                          cat.id === 'analytics'
                            ? setAnalytics(!analytics)
                            : setMarketing(!marketing)
                        }
                        className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-brand-600' : 'bg-ink-500/40'}`}
                      >
                        <span
                          className={`absolute left-1 top-1 size-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : ''}`}
                        />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => choose(analytics, marketing)}
              className={`${CHOICE} mt-4`}
            >
              Save my choices
            </button>
          </fieldset>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button type="button" onClick={() => choose(true, true)} className={CHOICE}>
            Accept all
          </button>
          <button type="button" onClick={() => choose(false, false)} className={CHOICE}>
            Reject non-essential
          </button>
          <button
            type="button"
            aria-expanded={prefs}
            onClick={() => setPrefs((v) => !v)}
            className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-4 text-[0.95rem] font-semibold text-ink-950 underline-offset-4 hover:underline"
          >
            Manage preferences
            <ChevronDown
              aria-hidden
              className={`size-4 transition-transform ${prefs ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-950">
          <li>
            <Link
              href={L('/legal/privacy/')}
              className="font-medium underline-offset-4 hover:underline"
            >
              Privacy policy
            </Link>
          </li>
          <li>
            <Link
              href={L('/legal/cookies/')}
              className="font-medium underline-offset-4 hover:underline"
            >
              Cookie policy
            </Link>
          </li>
          {us && (
            <li>
              <button
                type="button"
                onClick={() => choose(false, false)}
                className="font-medium underline-offset-4 hover:underline"
              >
                Do not sell or share my personal information
              </button>
            </li>
          )}
        </ul>
      </section>
    </>
  );
}
