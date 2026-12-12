'use client';

import { useEffect, useRef } from 'react';

/**
 * Starts a sequence of CSS transitions the first time it scrolls into view. The first state is only
 * hidden once scripts run, and not at all for visitors who prefer reduced motion.
 */
export function RunOnView({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.ready = '';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.run = '';
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`seq ${className}`}>
      {children}
    </div>
  );
}
