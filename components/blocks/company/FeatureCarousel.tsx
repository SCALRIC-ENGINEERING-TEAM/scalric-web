'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  BarChart3,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Cookie,
  FileText,
  Link2,
  Lock,
  Mic,
  PenLine,
  SearchCheck,
  ToggleRight,
  UserCheck,
  Boxes,
  Globe,
  Hammer,
  KeyRound,
  Languages,
  Layers,
  MapPin,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import type { Feature } from '@/lib/site/company-visuals';

/** Three small steps drawn over each photograph. Decorative: the card text says the same. */
const FLOWS: Record<Feature['flow'], LucideIcon[]> = {
  job: [Mic, FileText, Check],
  person: [Bot, UserCheck, PenLine],
  consent: [Cookie, ToggleRight, Lock],
  source: [BarChart3, Link2, SearchCheck],
  quality: [Target, Hammer, Check],
  data: [Lock, ShieldCheck, KeyRound],
  used: [Hammer, Rocket, Check],
  range: [Layers, Boxes, Sparkles],
  mix: [Boxes, Wrench, MessagesSquare],
  markets: [Globe, MapPin, Languages],
};

const arrow =
  'grid size-12 place-items-center rounded-xl bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:cursor-default disabled:bg-brand-50 disabled:text-brand-700/40';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  /** What one card is called, such as "Principle". */
  noun: string;
  items: readonly Feature[];
}

/**
 * The words on the left, a sideways row of picture cards on the right, with a progress bar.
 * It is an ordinary scrolling list, so swipe, trackpad and keyboard work without the arrows.
 */
export function FeatureCarousel({ id, eyebrow, title, highlight, intro, noun, items }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: 0, size: 0.5, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setView({
      start: el.scrollLeft / el.scrollWidth,
      size: el.clientWidth / el.scrollWidth,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const cardLeft = (i: number) => {
    const cards = track.current?.children as HTMLCollectionOf<HTMLElement> | undefined;
    const first = cards?.[0];
    const card = cards?.[i];
    return first && card ? card.offsetLeft - first.offsetLeft : 0;
  };

  const step = (direction: 1 | -1) => {
    track.current?.scrollBy({ left: direction * cardLeft(1) });
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-h2`}
      className="relative isolate scroll-mt-32 overflow-hidden bg-surface py-14 lg:py-20"
    >
      <SectionWash />
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="flex flex-col">
            <SectionHeading
              id={`${id}-h2`}
              align="stack"
              size="md"
              eyebrow={eyebrow}
              title={title}
              highlight={highlight}
              intro={intro}
            />
            <ul className="mt-6 hidden border-t border-line lg:block">
              {items.map((item, i) => (
                <li key={item.title} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => track.current?.scrollTo({ left: cardLeft(i) })}
                    className="group flex min-h-12 w-full items-center justify-between gap-3 py-2 text-left font-bold text-ink-950 transition-colors hover:text-brand-700"
                  >
                    {item.title}
                    <ChevronRight
                      aria-hidden
                      className="size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <div className="mb-4 flex justify-end gap-2">
              <button
                type="button"
                aria-label={`Previous ${noun.toLowerCase()}`}
                disabled={view.atStart}
                onClick={() => step(-1)}
                className={arrow}
              >
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                aria-label={`Next ${noun.toLowerCase()}`}
                disabled={view.atEnd}
                onClick={() => step(1)}
                className={arrow}
              >
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </div>
            <ul
              ref={track}
              onScroll={measure}
              className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 pt-1 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, i) => (
                <li
                  key={item.title}
                  className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-colors hover:border-brand-600 sm:w-[62%] xl:w-[58%]"
                >
                  <div className="relative aspect-[16/10] bg-brand-50">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 440px, 86vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-4 flex items-center justify-center"
                    >
                      {FLOWS[item.flow].map((Icon, n) => (
                        <span key={n} className="flex items-center">
                          {n > 0 && <span className="h-0.5 w-6 bg-white" />}
                          <span className="grid size-12 place-items-center rounded-xl bg-white/90 text-brand-700 shadow-lg backdrop-blur">
                            <Icon className="size-5" strokeWidth={1.75} />
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-2 text-sm font-extrabold text-brand-700">
                      {item.topic}
                      <span aria-hidden className="h-3.5 w-px bg-line" />
                      <span className="font-bold text-ink-500">
                        {noun} {i + 1} of {items.length}
                      </span>
                    </p>
                    <h3 className="mt-3 text-xl font-extrabold leading-snug text-ink-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-700">{item.text}</p>
                    {item.example && (
                      <p className="mt-4 border-l-[3px] border-brand-600 pl-4 text-[0.9375rem] font-medium leading-relaxed text-ink-900">
                        <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                          In practice
                        </span>
                        {item.example}
                      </p>
                    )}
                    {item.link && (
                      <div className="mt-auto pt-5">
                        <Link
                          href={item.link.href}
                          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8 transition-colors hover:text-brand-700"
                        >
                          {item.link.label}
                          <ChevronRight aria-hidden className="size-4 text-brand-600" />
                        </Link>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden className="relative mt-6 h-1.5 overflow-hidden rounded-full bg-line">
          <span
            className="absolute inset-y-0 rounded-full bg-brand-600"
            style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }}
          />
        </div>
      </Container>
    </section>
  );
}
