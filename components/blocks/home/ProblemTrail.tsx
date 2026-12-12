import Image from 'next/image';
import { Clock, PhoneMissed, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { RunOnView } from '@/components/ui/RunOnView';

interface Moment {
  image: string;
  focus: string;
  Icon: LucideIcon;
  title: string;
  detail: string;
}

/** In the same order as the three figures beside it. Illustrative. */
const MOMENTS: Moment[] = [
  {
    image: '/images/problems/calls.webp',
    focus: 'object-[35%_30%]',
    Icon: PhoneMissed,
    title: 'Missed call',
    detail: 'Line was busy',
  },
  {
    image: '/images/problems/members.webp',
    focus: 'object-[65%_25%]',
    Icon: Clock,
    title: 'Member quiet',
    detail: 'No visit lately',
  },
  {
    image: '/images/problems/orders.webp',
    focus: 'object-[40%_30%]',
    Icon: UtensilsCrossed,
    title: 'Table waiting',
    detail: 'Ready to order',
  },
];

/**
 * Three everyday moments in a row of cards joined by a line that draws from one to the next, so
 * they read as one chain of lost business. Decorative: the figures beside it carry the information.
 */
export function ProblemTrail() {
  return (
    <RunOnView className="mx-auto w-full max-w-[28rem]">
      <ol aria-hidden className="space-y-6">
        {MOMENTS.map((m, i) => (
          <li
            key={m.title}
            style={{ '--i': i } as React.CSSProperties}
            className="relative flex gap-4"
          >
            {i < MOMENTS.length - 1 && (
              <span
                aria-hidden
                className="absolute -bottom-6 left-[1.0625rem] top-11 w-0.5 bg-brand-600/20"
              >
                <span className="seq-line-y absolute inset-0 bg-brand-600" />
              </span>
            )}
            <span className="seq-dot relative grid size-9 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
              <m.Icon className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <div className="seq-card min-w-0 flex-1 overflow-hidden rounded-xl border border-line bg-white">
              <div className="relative aspect-[2/1]">
                <Image
                  src={m.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 440px, 90vw"
                  className={`object-cover ${m.focus}`}
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 px-4 py-3">
                <p className="font-bold text-ink-950">{m.title}</p>
                <p className="text-sm text-ink-700">{m.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p
        aria-hidden
        className="seq-card mt-6 text-xl font-bold leading-snug text-ink-950"
        style={{ '--i': MOMENTS.length } as React.CSSProperties}
      >
        Small moments that quietly cost businesses.
      </p>
    </RunOnView>
  );
}
