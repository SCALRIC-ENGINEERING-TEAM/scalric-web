import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query without setting state inside an effect.
 * Returns `null` on the server and during hydration, so callers can wait for the real
 * value before doing anything expensive (for example loading a video).
 */
export function useMediaQuery(query: string): boolean | null {
  return useSyncExternalStore<boolean | null>(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}
