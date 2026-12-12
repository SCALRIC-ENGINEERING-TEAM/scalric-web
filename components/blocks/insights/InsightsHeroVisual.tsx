import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpenText, BriefcaseBusiness, FileBarChart, Languages } from 'lucide-react';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

const WAYS = [
  {
    label: 'Guides',
    text: 'In-depth help',
    href: '/insights/#guides',
    Icon: BookOpenText,
  },
  { label: 'Reports', text: 'With sources', href: '/insights/reports/', Icon: FileBarChart },
  { label: 'Glossary', text: 'Plain terms', href: '/insights/glossary/', Icon: Languages },
  {
    label: 'Case studies',
    text: 'Real results',
    href: '/services/case-studies/',
    Icon: BriefcaseBusiness,
  },
];

/** One whole photograph with a panel of the four ways to read laid over its lower edge. */
export function InsightsHeroVisual({ country }: { country: CountryCode }) {
  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-brand-50">
        <Image
          src="/images/services-team.webp"
          alt="A team working at computers in an office"
          fill
          priority
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover"
        />
      </div>
      <ul className="relative z-10 -mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card sm:mx-5">
        {WAYS.map(({ label, text, href, Icon }) => (
          <li key={label} className="bg-white">
            <Link
              href={localHref(country, href)}
              className="group flex h-full items-center gap-3 p-4 transition-colors hover:bg-brand-50/60"
            >
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold text-ink-950 group-hover:text-brand-700">
                  {label}
                </span>
                <span className="block text-sm leading-snug text-ink-500">{text}</span>
              </span>
              <ArrowRight
                aria-hidden
                className="hidden size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 xl:block motion-reduce:transition-none"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
