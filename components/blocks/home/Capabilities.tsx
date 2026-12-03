import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  CalendarCheck,
  PhoneCall,
  Repeat,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ProductPreview } from '@/components/ui/ProductPreview';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { CapabilityTabs } from './CapabilityTabs';

interface Capability {
  id: string;
  tab: string;
  title: string;
  text: string;
  link: { label: string; href: string };
  /** What the sample assistant box says. */
  prompt: string;
  scene: {
    slug: string;
    industry: 'heart-pulse' | 'dumbbell' | 'utensils-crossed';
    kind: 'saas' | 'ai_native';
  };
  chip: string;
  panel: string;
  Icon: LucideIcon;
}

const ROWS: Capability[] = [
  {
    id: 'run',
    tab: 'Run',
    title: 'Run bookings, orders and appointments from one place',
    text: 'Customers, calendar, payments and messages live in one record, so every product you add works from the same information. Fewer tabs, fewer double entries, no lost bookings.',
    link: { label: 'Explore SaaS products', href: '/products/' },
    prompt: 'Show me this week’s appointments',
    scene: { slug: 'scalric-clinic', industry: 'heart-pulse', kind: 'saas' },
    chip: 'Booking confirmed',
    panel: 'from-teal-50 via-white to-sky-50',
    Icon: CalendarCheck,
  },
  {
    id: 'grow',
    tab: 'Grow',
    title: 'Bring customers back with automatic follow-ups',
    text: 'Send reminders, recalls and offers on schedule, and see which ones bring people back, without writing and chasing every message by hand.',
    link: { label: 'Explore growth products', href: '/products/' },
    prompt: 'Remind everyone who missed a visit this month',
    scene: { slug: 'demand-ai', industry: 'dumbbell', kind: 'ai_native' },
    chip: 'Reminders sent',
    panel: 'from-orange-50 via-white to-amber-50',
    Icon: Repeat,
  },
  {
    id: 'manage',
    tab: 'Manage',
    title: 'Let AI answer the phone and finish the paperwork',
    text: 'AI assistants pick up calls, write the notes and check the claims, so your team spends the day with customers instead of screens. You stay in control of every answer.',
    link: { label: 'Explore AI-native products', href: '/products/' },
    prompt: 'Book the caller in for Thursday at 10',
    scene: { slug: 'voice-receptionist', industry: 'utensils-crossed', kind: 'ai_native' },
    chip: 'Call answered',
    panel: 'from-rose-50 via-white to-indigo-50',
    Icon: PhoneCall,
  },
];

function Scene({ row }: { row: Capability }) {
  return (
    <div
      className={`relative rounded-[2rem] bg-gradient-to-br p-6 pb-20 pt-10 sm:p-10 sm:pb-24 sm:pt-14 ${row.panel}`}
    >
      {/* Two more screens peeking out behind the main one */}
      <div aria-hidden className="relative">
        <div className="absolute inset-x-8 -top-5 h-10 rounded-t-2xl bg-white/60 ring-1 ring-black/5" />
        <div className="absolute inset-x-4 -top-2.5 h-10 rounded-t-2xl bg-white/85 ring-1 ring-black/5" />
        <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-24px_rgb(20_33_61/0.45)] ring-1 ring-black/5">
          <div className="aspect-[16/10]">
            <ProductPreview
              slug={row.scene.slug}
              industry={row.scene.industry}
              kind={row.scene.kind}
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink-950 shadow-lg ring-1 ring-black/5 sm:right-5 sm:top-5"
      >
        <span className="size-2 rounded-full bg-saas" />
        {row.chip}
      </div>

      {/* Sample assistant box. Decorative: it shows the kind of request the product handles. */}
      <div
        aria-hidden
        className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-4 pr-2.5 shadow-[0_18px_40px_-16px_rgb(17_85_217/0.55)] ring-2 ring-brand-600/70 sm:inset-x-8 sm:bottom-8 sm:max-w-md"
      >
        <Sparkles className="size-4 shrink-0 text-brand-600" />
        <span className="min-w-0 flex-1 truncate text-[0.95rem] text-ink-900">{row.prompt}</span>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
          <ArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}

/**
 * Block 5b. Three alternating feature rows under a pill bar, the layout Hostinger and Wix use:
 * big picture on one side, heading, short text and a ruled "Explore" link on the other.
 * The headings are H3s under one H2, and each link is a real <a href> for crawlers.
 */
export function Capabilities({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="capabilities-h2" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
            One platform
          </p>
          <h2 id="capabilities-h2" className="mt-3 text-3xl sm:text-5xl">
            Everything to run, grow and manage your business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            Start with the product your business needs today. Add the next one without moving your
            customers or starting over.
          </p>
        </div>

        <CapabilityTabs tabs={ROWS.map((r) => ({ id: r.id, label: r.tab }))} />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
          {ROWS.map((row, i) => (
            <div
              key={row.id}
              id={row.id}
              className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-20"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <Scene row={row} />
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <span
                  aria-hidden
                  className="mb-6 grid size-12 place-items-center rounded-2xl bg-ink-950 text-white"
                >
                  <row.Icon className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-3xl leading-tight sm:text-4xl">{row.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">{row.text}</p>
                <Link
                  href={localHref(country, row.link.href)}
                  className="group mt-10 flex max-w-xl items-center justify-between border-b border-ink-950/25 pb-5 text-xl font-semibold text-ink-950 transition-colors hover:border-brand-600 hover:text-brand-700"
                >
                  {row.link.label}
                  <ArrowRight
                    aria-hidden
                    className="size-6 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
