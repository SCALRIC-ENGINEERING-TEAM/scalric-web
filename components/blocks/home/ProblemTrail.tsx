import Image from 'next/image';
import {
  BatteryFull,
  Clock,
  PhoneMissed,
  Signal,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { RunOnView } from '@/components/ui/RunOnView';

interface Moment {
  image: string;
  focus: string;
  Icon: LucideIcon;
  /** Where the alert would come from. */
  source: string;
  title: string;
  detail: string;
  when: string;
  /** The product that would handle it. */
  fix: string;
}

/** In the same order as the three figures beside it. Illustrative. */
const MOMENTS: Moment[] = [
  {
    image: '/images/problems/calls.webp',
    focus: 'object-[35%_30%]',
    Icon: PhoneMissed,
    source: 'Front desk',
    title: 'Missed call',
    when: '2 min',
    fix: 'Voice Receptionist can answer it',
    detail: 'Line was busy',
  },
  {
    image: '/images/problems/members.webp',
    focus: 'object-[65%_25%]',
    Icon: Clock,
    source: 'Memberships',
    title: 'Member quiet',
    when: '3 weeks',
    fix: 'Retention AI can check in',
    detail: 'No visit lately',
  },
  {
    image: '/images/problems/orders.webp',
    focus: 'object-[40%_30%]',
    Icon: UtensilsCrossed,
    source: 'Dining room',
    title: 'Table waiting',
    when: '6 min',
    fix: 'Order Online lets guests order',
    detail: 'Ready to order',
  },
];

/**
 * Three everyday moments arriving as alerts on a phone, one after another, the way an owner meets
 * them. Decorative: the figures beside it carry the information.
 */
export function ProblemTrail() {
  return (
    <RunOnView className="mx-auto w-full max-w-[27rem] lg:sticky lg:top-20 lg:self-start">
      <div
        aria-hidden
        className="overflow-hidden rounded-[2.75rem] border-[9px] border-ink-950 bg-surface shadow-[0_40px_60px_-44px_rgb(10_19_38/0.6)]"
      >
        <div className="flex items-center justify-between px-6 pt-3 text-xs font-bold text-ink-950">
          <span className="tabular-nums">9:41</span>
          <span className="h-5 w-24 rounded-full bg-ink-950" />
          <span className="flex items-center gap-1">
            <Signal className="size-3.5" />
            <Wifi className="size-3.5" />
            <BatteryFull className="size-4" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-6 pb-4 pt-6">
          <p className="text-2xl font-extrabold leading-tight text-ink-950">While you were busy</p>
          <p className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-700">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-600/60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-brand-600" />
            </span>
            {MOMENTS.length} new
          </p>
        </div>

        <ol className="space-y-3.5 px-4">
          {MOMENTS.map((m, i) => (
            <li
              key={m.title}
              style={{ '--i': i } as React.CSSProperties}
              className="alert-card overflow-hidden rounded-2xl border border-line bg-white"
            >
              <div className="flex items-center gap-4 p-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                  <Image
                    src={m.image}
                    alt=""
                    fill
                    sizes="80px"
                    className={`object-cover ${m.focus}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-lg font-extrabold text-ink-950">{m.title}</span>
                    <span className="shrink-0 text-xs font-semibold text-ink-500">{m.when}</span>
                  </p>
                  <p className="truncate text-base text-ink-700">{m.detail}</p>
                  <p className="text-sm font-semibold text-ink-500">{m.source}</p>
                </div>
              </div>
              <p className="alert-fix flex items-center gap-2.5 border-t border-line bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700">
                <m.Icon className="size-4 shrink-0" />
                {m.fix}
              </p>
            </li>
          ))}
        </ol>

        <span className="mx-auto mb-2 mt-4 block h-1 w-28 rounded-full bg-ink-950/80" />
      </div>
      <p
        aria-hidden
        className="seq-card mt-5 text-center text-xl font-bold leading-snug text-ink-950"
        style={{ '--i': MOMENTS.length } as React.CSSProperties}
      >
        Small moments that quietly cost businesses.
      </p>
    </RunOnView>
  );
}
