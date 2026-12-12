import { useEffect, useState } from 'react';

/** The value once it has stopped changing for `delay` ms. Clearing it applies at once. */
export function useDebounced(value: string, delay: number) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(value), value ? delay : 0);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return settled;
}
