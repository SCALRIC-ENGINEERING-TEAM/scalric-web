import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Mail, type LucideIcon } from 'lucide-react';
import type { PhotoCard } from '@/lib/site/company-visuals';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

const GRID = {
  3: 'lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

/** One card per subject: photograph, name, what it is, examples and, where there is one, a link. */
export function PhotoCards({
  country,
  items,
  icons,
  columns = 3,
}: {
  country: CountryCode;
  items: readonly PhotoCard[];
  icons: readonly LucideIcon[];
  columns?: keyof typeof GRID;
}) {
  const wide = columns === 3;

  return (
    <ul className={`grid gap-5 lg:gap-6 ${GRID[columns]}`}>
      {items.map((item, i) => {
        const Icon = icons[i % icons.length];
        const action =
          "flex min-h-12 items-center justify-between gap-3 border-t border-line pt-4 font-bold text-brand-700 outline-none after:absolute after:inset-0 after:content-['']";
        const label = item.link && (
          <>
            {item.link.label}
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </>
        );
        return (
          <li
            key={item.title}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors focus-within:border-brand-600 hover:border-brand-600 motion-reduce:transition-none ${wide ? 'md:flex-row lg:flex-col' : ''}`}
          >
            <div
              className={`relative aspect-[16/9] shrink-0 overflow-hidden bg-surface lg:aspect-[16/10] ${wide ? 'md:aspect-auto md:w-2/5 lg:w-auto' : ''}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-3 lg:min-h-14">
                {Icon && (
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                )}
                <h3 className="text-lg font-bold leading-snug text-ink-950 xl:text-xl">
                  {item.title}
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-ink-700">{item.text}</p>
              {item.tags && (
                <ul className="mt-5 border-t border-line">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border-b border-line py-2.5 text-[0.9375rem] font-semibold text-ink-900"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
              {item.points && (
                <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[0.9375rem] font-medium text-ink-900"
                    >
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {item.link && (
                <div className="mt-auto pt-5">
                  {/* A full page load where the next page reads its settings from the address. */}
                  {item.reload ? (
                    <a href={localHref(country, item.link.href)} className={action}>
                      {label}
                    </a>
                  ) : (
                    <Link href={localHref(country, item.link.href)} className={action}>
                      {label}
                    </Link>
                  )}
                </div>
              )}
              {item.email && (
                <a
                  href={`mailto:${item.email}?subject=${encodeURIComponent(item.title)}`}
                  className="relative z-10 mt-1 inline-flex min-h-11 w-fit items-center gap-2 break-all text-sm font-bold text-ink-700 hover:text-brand-700 hover:underline"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-brand-600" />
                  {item.email}
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
