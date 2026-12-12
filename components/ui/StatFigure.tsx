'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A large percentage that counts up, with a bar that fills to the same value, once on screen.
 * The final value is in the HTML from the start, so search engines, screen readers and visitors
 * who prefer reduced motion all get the real number straight away.
 */
export function StatFigure({
  percent,
  gradient,
  fill,
}: {
  percent: number;
  gradient: string;
  fill: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(percent);
  const [width, setWidth] = useState(percent);
  const reduced = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => true);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const t0 = performance.now();
        const run = (now: number) => {
          const p = Math.min(1, (now - t0) / 1400);
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(Math.round(percent * eased));
          setWidth(percent * eased);
          if (p < 1) raf = requestAnimationFrame(run);
        };
        setShown(0);
        setWidth(0);
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [percent, reduced]);

  return (
    <div ref={ref}>
      <p
        aria-label={`${percent}%`}
        className={`bg-gradient-to-br bg-clip-text text-[5.5rem] font-extrabold leading-none tracking-tighter text-transparent sm:text-[6.5rem] ${gradient}`}
      >
        <span aria-hidden>{shown}%</span>
      </p>
      <div aria-hidden className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-ink-950/10">
        <div className={`h-full rounded-full ${fill}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
