'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMPACT_CARDS } from '@/lib/site/impact-content';

/** A row of business types that scrolls sideways, with arrows, a progress bar and keyboard access. */
export function ImpactShowcase() {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ start: true, end: false, ratio: 0.33, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
      ratio: el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
      progress: max > 0 ? el.scrollLeft / max : 0,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow =
    'grid size-12 place-items-center border border-brand-600 bg-white text-brand-700 transition-colors hover:bg-brand-600 hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:text-ink-500 disabled:hover:bg-white';

  return (
    <div>
      <ul
        ref={track}
        onScroll={measure}
        tabIndex={0}
        aria-label="Businesses Scalric Impact supports"
        className="flex snap-x gap-5 overflow-x-auto px-4 pb-4 focus-visible:outline-2 focus-visible:outline-brand-600 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {IMPACT_CARDS.map((card, i) => (
          <li
            key={card.slug}
            className="relative isolate aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-950 sm:w-[22rem] lg:w-[26rem]"
          >
            <Image
              src={`/images/impact/${card.slug}.webp`}
              alt=""
              fill
              sizes="(min-width:1024px) 416px, (min-width:640px) 352px, 78vw"
              loading={i < 3 ? 'eager' : 'lazy'}
              className="-z-20 object-cover"
            />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent"
            />
            <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-ink-950">
              {card.tag}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl font-extrabold leading-snug !text-white">{card.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-snug text-white/90">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 flex max-w-site items-center gap-6 px-4 sm:px-6 lg:px-8">
        <div aria-hidden className="relative h-0.5 flex-1 bg-line">
          <span
            className="absolute inset-y-[-1px] h-1 bg-brand-600"
            style={{
              width: `${state.ratio * 100}%`,
              left: `calc((100% - ${state.ratio * 100}%) * ${state.progress})`,
            }}
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={state.start}
            aria-label="Previous"
            className={arrow}
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={state.end}
            aria-label="Next"
            className={arrow}
          >
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
