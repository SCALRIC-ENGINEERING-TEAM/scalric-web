'use client';

import { CONSENT_EVENT_OPEN } from '@/lib/consent/consent';

/** Footer link that reopens the cookie preferences from anywhere. */
export function CookieSettingsLink({
  label = 'Cookie settings',
  className = '',
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT_OPEN))}
      className={className}
    >
      {label}
    </button>
  );
}
