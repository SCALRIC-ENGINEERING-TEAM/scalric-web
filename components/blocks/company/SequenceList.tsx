'use client';

import { useEffect, useRef } from 'react';

/**
 * Wraps a list of steps. Once it scrolls into view, the connecting lines draw and the steps light up
 * one after another. Without scripts, or for visitors who prefer reduced motion, everything is simply shown.
 */
export function SequenceList({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLOListElement>(null);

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
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className={`seq ${className}`}>
      {children}
    </ol>
  );
}
