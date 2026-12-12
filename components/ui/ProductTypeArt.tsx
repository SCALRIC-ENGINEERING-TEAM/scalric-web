import { Blocks, CalendarCheck, CreditCard, Database, Phone, UserRound } from 'lucide-react';

const PANEL = 'relative h-64 overflow-hidden select-none';
const FLOAT =
  'transition-transform duration-500 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0';

const SLOTS = [
  { time: '09:00', name: 'Consultation', state: 'Confirmed' },
  { time: '10:30', name: 'Follow-up visit', state: 'Paid' },
  { time: '12:00', name: 'New enquiry', state: 'Booked' },
];

/** SaaS: one day in the diary. */
function SaasArt() {
  return (
    <div aria-hidden className={`${PANEL} bg-brand-50`}>
      <div
        className={`absolute inset-x-6 top-7 rounded-t-2xl bg-white p-4 shadow-[0_20px_40px_-22px_rgb(17_85_217/0.55)] ${FLOAT} bottom-[-0.5rem]`}
      >
        <div className="flex justify-between gap-1.5">
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <span
              key={d}
              className={`flex-1 rounded-lg py-1.5 text-center text-[0.6875rem] font-bold ${
                d === 'We' ? 'bg-brand-600 text-white' : 'bg-surface text-ink-500'
              }`}
            >
              {d}
            </span>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {SLOTS.map((s) => (
            <div key={s.time} className="flex items-center gap-3 rounded-lg bg-surface px-3 py-2">
              <span className="text-[0.6875rem] font-bold text-ink-500">{s.time}</span>
              <span className="h-6 w-[3px] rounded-full bg-brand-600" />
              <span className="flex-1 truncate text-xs font-bold text-ink-900">{s.name}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[0.625rem] font-bold text-brand-700">
                {s.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** AI-native: a call answered and handled. */
function AiArt() {
  return (
    <div aria-hidden className={`${PANEL} bg-brand-600`}>
      <span className="absolute -right-16 -top-20 size-64 rounded-full border border-white/15" />
      <span className="absolute -right-6 -top-10 size-44 rounded-full border border-white/20" />
      <div className={`relative flex h-full flex-col justify-center gap-3 px-6 ${FLOAT}`}>
        <div className="flex w-fit items-center gap-2.5 rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 text-white">
          <span className="grid size-7 place-items-center rounded-full bg-white text-brand-600">
            <Phone className="size-3.5" />
          </span>
          <span className="text-xs font-bold">Call answered</span>
          <span className="flex h-4 items-center gap-[3px]">
            {[0, 1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className="scribe-bar h-full w-[3px] rounded-full bg-white"
                style={{ animationDelay: `${n * 0.13}s` }}
              />
            ))}
          </span>
        </div>
        <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white/20 px-3.5 py-2.5 text-xs font-semibold text-white">
          Can I come in on Friday morning?
        </p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 shadow-lg">
          Yes, 10:30 is free. You are booked and a reminder is on its way.
        </p>
        <p className="flex w-fit items-center gap-1.5 text-[0.6875rem] font-bold text-white/90">
          <UserRound className="size-3.5" />
          Your team steps in when needed
        </p>
      </div>
    </div>
  );
}

const NODES = [
  { label: 'Bookings', Icon: CalendarCheck, at: 'left-[6%] top-8' },
  { label: 'Payments', Icon: CreditCard, at: 'right-[6%] top-8' },
  { label: 'Your data', Icon: Database, at: 'left-1/2 bottom-6 -translate-x-1/2' },
];

/** Custom: your systems joined around one build. */
function CustomArt() {
  return (
    <div
      aria-hidden
      className={`${PANEL} bg-surface bg-[radial-gradient(var(--color-line)_1.2px,transparent_1.2px)] [background-size:18px_18px]`}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full fill-none stroke-brand-600"
      >
        <path
          d="M22 22 C22 46 36 48 50 48 M78 22 C78 46 64 48 50 48 M50 48 L50 82"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {NODES.map(({ label, Icon, at }) => (
        <span
          key={label}
          className={`absolute flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-ink-900 shadow-card ${at}`}
        >
          <Icon className="size-4 text-brand-600" />
          {label}
        </span>
      ))}
      <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
        <span
          className={`grid size-20 place-items-center rounded-3xl bg-brand-600 text-white shadow-[0_18px_34px_-14px_rgb(17_85_217/0.8)] ring-8 ring-brand-100 ${FLOAT}`}
        >
          <Blocks className="size-8" />
        </span>
      </div>
    </div>
  );
}

const ART = { saas: SaasArt, ai: AiArt, custom: CustomArt } as const;

export type ProductTypeArtKind = keyof typeof ART;

/** Decorative interface scenes for the three ways to buy. Illustrative only, hidden from assistive tech. */
export function ProductTypeArt({ kind }: { kind: ProductTypeArtKind }) {
  const Art = ART[kind];
  return <Art />;
}
