import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { ScalMascot } from '@/components/ui/ScalMascot';
import { INDUSTRIES, industryPath, type Industry } from '@/lib/site/catalog';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

const SHORT_LABELS: Record<Industry['icon'], string> = {
  'heart-pulse': 'Healthcare',
  'graduation-cap': 'Education',
  dumbbell: 'Fitness',
  plane: 'Travel',
  house: 'Home services',
  'utensils-crossed': 'Restaurants',
};

/** "New here?" shortcut: the mascot asks what you run, and each answer is a link to that industry. */
export function IndustryFinder({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  return (
    <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-5 text-white sm:p-8">
      <span
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1.2px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(115deg,black,transparent_55%)]"
      />

      <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="flex items-center gap-5">
          <div
            aria-hidden
            className="grid size-20 shrink-0 place-items-center rounded-full bg-white ring-[6px] ring-white/15 sm:size-24"
          >
            <ScalMascot className="mascot-float h-16 w-auto max-w-none sm:h-20" />
          </div>
          <div className="min-w-0">
            <p className="text-2xl font-extrabold leading-tight sm:text-3xl">New to Scalric?</p>
            <p className="mt-1.5 leading-snug text-white/90">
              Pick what you run and jump right in.
            </p>
            <Link
              href={L('/industries/')}
              className="group mt-2 inline-flex min-h-8 items-center gap-2 text-sm font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline-white"
            >
              Find my industry
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>

        <ul
          aria-label="What do you run?"
          className="finder-wave grid grid-cols-2 gap-2.5 sm:grid-cols-3"
        >
          {INDUSTRIES.map((i, n) => (
            <li key={i.slug} style={{ '--i': n } as React.CSSProperties}>
              <Link
                href={L(industryPath(i))}
                className="group flex h-full min-h-14 items-center gap-2.5 rounded-xl bg-white p-2 pr-3 text-ink-950 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_24px_-14px_rgb(10_19_38/0.7)] focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="finder-icon grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                  <IndustryIcon name={i.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-bold leading-tight">
                  {SHORT_LABELS[i.icon]}
                </span>
                <ArrowRight
                  aria-hidden
                  className="hidden size-4 shrink-0 -translate-x-1 text-brand-600 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
