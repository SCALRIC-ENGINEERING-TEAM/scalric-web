'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { ProductPreview } from '@/components/ui/ProductPreview';
import type { Industry } from '@/lib/site/catalog';

export interface SceneStep {
  slug: string;
  industry: Industry['icon'];
  kind: 'saas' | 'ai_native';
  /** What the sample assistant box types. */
  prompt: string;
  /** Small status tag shown once the request is "sent". */
  chip: string;
}

const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TYPE_MS = 38;
const SEND_PAUSE_MS = 650;
const HOLD_MS = 2600;

/**
 * Product picture that changes between three screens while a sample assistant box types
 * the request that would produce each one (the pattern Hostinger uses on its home page).
 * It only runs while on screen, and visitors who prefer reduced motion get the first screen, still.
 * Decorative: the real text for search and screen readers is the heading and paragraph beside it.
 */
export function CapabilityScene({ steps, panel }: { steps: SceneStep[]; panel: string }) {
  const first = steps[0];
  const [shown, setShown] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [typed, setTyped] = useState(first?.prompt.length ?? 0);
  const [typing, setTyping] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      {
        threshold: 0.35,
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduced || steps.length < 2) return;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let current = shown;

    const typeNext = () => {
      if (cancelled) return;
      const next = (current + 1) % steps.length;
      const text = steps[next]?.prompt ?? '';
      setPromptIdx(next);
      setTyping(true);
      let n = 0;
      const tick = () => {
        if (cancelled) return;
        n += 1;
        setTyped(n);
        if (n < text.length) {
          timer = setTimeout(tick, TYPE_MS);
        } else {
          setTyping(false);
          timer = setTimeout(() => {
            if (cancelled) return;
            current = next;
            setShown(next);
            timer = setTimeout(typeNext, HOLD_MS);
          }, SEND_PAUSE_MS);
        }
      };
      setTyped(0);
      timer = setTimeout(tick, 350);
    };

    timer = setTimeout(typeNext, HOLD_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // `shown` is read once when the loop starts; the loop then tracks it in `current`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, steps]);

  const text = steps[promptIdx]?.prompt.slice(0, typed) ?? '';

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={`relative rounded-[2rem] bg-gradient-to-br p-6 pb-20 pt-10 sm:p-10 sm:pb-24 sm:pt-14 ${panel}`}
    >
      <div className="relative">
        <div className="absolute inset-x-8 -top-5 h-10 rounded-t-2xl bg-white/60 ring-1 ring-black/5" />
        <div className="absolute inset-x-4 -top-2.5 h-10 rounded-t-2xl bg-white/85 ring-1 ring-black/5" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-24px_rgb(20_33_61/0.45)] ring-1 ring-black/5">
          {steps.map((s, i) => (
            <div
              key={s.slug}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                i === shown
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-3 scale-[1.02] opacity-0'
              }`}
            >
              <ProductPreview slug={s.slug} industry={s.industry} kind={s.kind} />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink-950 shadow-lg ring-1 ring-black/5 sm:right-5 sm:top-5">
        <span className="size-2 rounded-full bg-saas" />
        {steps[shown]?.chip}
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-4 pr-2.5 shadow-[0_18px_40px_-16px_rgb(17_85_217/0.55)] ring-2 ring-brand-600/70 sm:inset-x-8 sm:bottom-8 sm:max-w-md">
        <Sparkles className="size-4 shrink-0 text-brand-600" />
        <span className="min-w-0 flex-1 truncate text-[0.95rem] text-ink-900">
          {text}
          {typing && (
            <span className="ml-px inline-block h-[1.05em] w-0.5 translate-y-0.5 animate-pulse bg-brand-600" />
          )}
        </span>
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-xl text-white transition-colors ${
            !typing && typed > 0 ? 'bg-brand-600' : 'bg-brand-600/40'
          }`}
        >
          <ArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}
