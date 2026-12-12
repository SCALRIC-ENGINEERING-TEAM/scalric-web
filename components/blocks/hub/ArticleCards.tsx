import Image from 'next/image';
import Link from 'next/link';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

export function ArticleCards({
  country,
  items,
}: {
  country: CountryCode;
  items: {
    href: string;
    title: string;
    excerpt: string;
    industry: string;
    readTime: string;
    image: string;
  }[];
}) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => (
        <li key={a.href}>
          <Link
            href={localHref(country, a.href)}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-colors hover:border-brand-600"
          >
            <span aria-hidden className="relative block aspect-[16/10] bg-surface">
              <Image
                src={a.image}
                alt=""
                fill
                sizes="(min-width:1024px) 360px, 90vw"
                className="object-cover"
              />
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-700">
                {a.industry} · {a.readTime}
              </span>
              <span className="mt-2 text-lg font-extrabold leading-snug text-ink-950">
                {a.title}
              </span>
              <span className="mt-2 text-ink-700">{a.excerpt}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
