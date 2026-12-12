'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ArrowUp, Check, Sparkles } from 'lucide-react';
import { ProductIcon } from '@/components/ui/ProductIcon';
import { INDUSTRIES, type Industry } from '@/lib/site/catalog';
import { INDUSTRY_COLORS } from '@/lib/site/industry-colors';

export interface SceneStep {
  slug: string;
  industry: Industry['icon'];
  /** Photo under public/images, without the extension. */
  photo: string;
  headline: string;
  line: string;
  action: string;
  /** What the sample assistant box types. */
  prompt: string;
  /** Status tag shown on the front card. */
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

const SLOTS = {
  front: 'z-20 translate-x-[-50%]',
  next: 'z-10 translate-x-[calc(-50%+24cqw)] translate-y-[5cqw] scale-[0.86]',
  previous: 'z-10 translate-x-[calc(-50%-24cqw)] translate-y-[5cqw] scale-[0.86]',
};

const WAVE =
  'M0 0H100V5C91.7 5 91.7 10 83.3 10S75 5 66.7 5 58.3 10 50 10 41.7 5 33.3 5 25 10 16.7 10 8.3 5 0 5Z';

function SceneCard({
  step,
  shape,
  slot,
}: {
  step: SceneStep;
  shape: number;
  slot: keyof typeof SLOTS;
}) {
  const industry = INDUSTRIES.find((i) => i.icon === step.industry);
  const product = industry?.products.find((p) => p.slug === step.slug);
  if (!industry || !product) throw new Error(`Unknown product: ${step.industry}/${step.slug}`);

  const [hue, deep] = INDUSTRY_COLORS[step.industry];
  const tint = `color-mix(in srgb, ${hue} 16%, white)`;
  const front = slot === 'front';

  return (
    <div
      className={`absolute left-1/2 top-0 w-[56cqw] transition-[translate,scale,transform] duration-700 ease-out motion-reduce:transition-none ${SLOTS[slot]}`}
    >
      <div
        className={`flex h-[14cqw] items-center gap-[2.4cqw] rounded-t-[3cqw] bg-white px-[3cqw] transition-opacity duration-500 ${front ? 'opacity-100' : 'opacity-0'}`}
      >
        <span
          className="grid size-[8cqw] shrink-0 place-items-center rounded-full text-white"
          style={{ background: `linear-gradient(135deg, ${hue}, ${deep})` }}
        >
          <ProductIcon slug={step.slug} fallback={Sparkles} className="size-[4.2cqw]" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[3.4cqw] font-extrabold leading-tight text-ink-950">
            {product.name}
          </span>
          <span className="block truncate text-[2.4cqw] leading-tight text-ink-500">
            Scalric for {industry.shortName}
          </span>
        </span>
      </div>

      <div
        className={`flex flex-col items-center px-[3cqw] pb-[4cqw] text-center shadow-[0_26px_50px_-26px_rgb(20_33_61/0.5)] ${front ? 'rounded-b-[3cqw]' : 'rounded-[3cqw]'}`}
        style={{ background: tint }}
      >
        <div className="relative w-[calc(100%+6cqw)]">
          <div
            className={`relative h-[45cqw] overflow-hidden ${
              shape === 1
                ? 'mx-[4cqw] mt-[3cqw] rounded-b-[2cqw] rounded-t-full'
                : shape === 2
                  ? 'mx-[3cqw] mt-[3cqw] rounded-[6cqw]'
                  : ''
            }`}
          >
            <Image
              src={`/images/${step.photo}.webp`}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover"
            />
            {shape === 0 &&
              ['top-0', 'bottom-0 rotate-180'].map((edge) => (
                <svg
                  key={edge}
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  className={`absolute inset-x-0 -my-px h-[5cqw] w-full ${edge}`}
                >
                  <path d={WAVE} style={{ fill: tint }} />
                </svg>
              ))}
          </div>
          <span
            className={`absolute bottom-[3cqw] right-[5cqw] flex items-center gap-[1.2cqw] rounded-full bg-white px-[2.4cqw] py-[1.2cqw] text-[2.4cqw] font-bold text-ink-950 shadow-lg transition-opacity delay-300 duration-500 ${front ? 'opacity-100' : 'opacity-0'}`}
          >
            <span
              className="grid size-[3.4cqw] place-items-center rounded-full text-white"
              style={{ background: deep }}
            >
              <Check className="size-[2.4cqw]" strokeWidth={3.5} />
            </span>
            {step.chip}
          </span>
        </div>

        <span className="mt-[3cqw] text-[4.4cqw] font-extrabold leading-tight tracking-tight text-ink-950">
          {step.headline}
        </span>
        <span className="mt-[1.4cqw] line-clamp-2 h-[2.8em] text-[2.6cqw] leading-[1.4] text-ink-700">
          {step.line}
        </span>
        <span
          className="mt-[2.4cqw] rounded-[1.6cqw] px-[4.5cqw] py-[1.8cqw] text-[2.7cqw] font-bold text-white"
          style={{ background: deep }}
        >
          {step.action}
        </span>
      </div>
    </div>
  );
}

/**
 * Three product cards fanned out, rotating while a sample assistant box types the request
 * behind the next one. It only runs while on screen, and visitors who prefer reduced motion
 * get the first arrangement, still. Decorative: the real text for search and screen readers
 * is the heading and paragraph beside it.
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
      className={`isolate overflow-hidden rounded-[2rem] bg-gradient-to-br px-3 pb-5 pt-6 sm:px-6 sm:pb-7 sm:pt-9 ${panel}`}
    >
      <div className="@container">
        <div className="relative h-[calc(89cqw+3.5rem)]">
          {steps.map((s, i) => {
            const offset = (i - shown + steps.length) % steps.length;
            return (
              <SceneCard
                key={s.slug}
                step={s}
                shape={i % 3}
                slot={offset === 0 ? 'front' : offset === 1 ? 'next' : 'previous'}
              />
            );
          })}

          <div className="absolute inset-x-[7cqw] bottom-0 z-30 flex min-h-14 items-center gap-3 rounded-2xl bg-white py-2.5 pl-4 pr-2.5 shadow-[0_18px_40px_-16px_rgb(17_85_217/0.55)] ring-2 ring-brand-600/70">
            <Sparkles className="size-4 shrink-0 text-brand-600" />
            <span className="line-clamp-2 min-w-0 flex-1 text-sm leading-snug text-ink-900 sm:text-[0.95rem]">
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
      </div>
    </div>
  );
}
