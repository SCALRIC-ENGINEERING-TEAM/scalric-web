'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { localHref } from '@/lib/countries/href';
import { trackNavClick } from '@/lib/analytics/track';
import type { CountryCode } from '@/lib/countries';

/** The company menu's featured card. It never states a role count, so it cannot go stale. */
export function HiringCard({
  country,
  menu,
  onNavigate,
}: {
  country: CountryCode;
  menu: string;
  onNavigate?: () => void;
}) {
  const title = 'Careers at Scalric';
  const text = 'See open roles, how we hire, and join our talent network.';

  return (
    <Link
      href={localHref(country, '/careers/')}
      onClick={() => {
        trackNavClick({ menu, label: title, href: '/careers/' });
        onNavigate?.();
      }}
      className="group flex flex-col self-start overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-brand-600"
    >
      <span className="relative block aspect-video shrink-0">
        <Image
          src="/images/services/consultancy.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col p-5">
        <span className="block text-xl font-extrabold leading-tight text-ink-950">{title}</span>
        <span className="mb-5 mt-2 block text-sm leading-relaxed text-ink-700">{text}</span>
        <span className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-bold text-white transition-colors group-hover:bg-brand-700">
          Explore careers
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </span>
      </span>
    </Link>
  );
}
