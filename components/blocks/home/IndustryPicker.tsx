import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { IndustryIcon } from '@/components/ui/IndustryIcon';
import { INDUSTRIES, industryPath, verticalPath } from '@/lib/site/catalog';
import { INDUSTRY_COLORS } from '@/lib/site/industry-colors';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Block 3. Primary routing block: the industry name is the anchor text to its hub. */
export function IndustryPicker({ country }: { country: CountryCode }) {
  const L = (h: string) => localHref(country, h);
  return (
    <section aria-labelledby="industries-h2" className="bg-surface py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="industries-h2"
          eyebrow="Pick your industry"
          title="Software and AI for the way your business really runs"
          intro="Choose your business type. You will see the products, examples and pricing that fit it."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i, n) => {
            const [from, to] = INDUSTRY_COLORS[i.icon];
            return (
              <li
                key={i.slug}
                style={{ '--hue': from, '--hue-deep': to } as React.CSSProperties}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_-16px_rgb(20_33_61/0.3)] ring-1 ring-line/70 transition duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgb(20_33_61/0.4)] motion-reduce:transition-shadow motion-reduce:hover:translate-y-0"
              >
                {/* Colour band: the industry hue, a dot grid, a big faded icon and the icon tile. */}
                <div
                  aria-hidden
                  className="relative h-32 overflow-hidden"
                  style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.22)_1.2px,transparent_1.4px)] [background-size:20px_20px]" />
                  <IndustryIcon
                    name={i.icon}
                    strokeWidth={1.1}
                    className="absolute -bottom-8 -right-4 size-40 text-white/20 transition-transform duration-[400ms] group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute left-6 top-6 grid size-14 place-items-center rounded-2xl bg-white shadow-[0_8px_20px_-8px_rgb(0_0_0/0.35)]">
                    <IndustryIcon name={i.icon} className="size-7 text-[color:var(--hue-deep)]" />
                  </span>
                  <span className="absolute right-6 top-6 text-sm font-semibold tabular-nums tracking-widest text-white/80">
                    {String(n + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl">
                    <Link
                      href={L(industryPath(i))}
                      className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700"
                    >
                      {i.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-500">{i.promise}</p>

                  <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    Business types
                  </p>
                  <ul className="relative z-10 mb-6 mt-3 flex flex-wrap gap-2">
                    {i.verticals.map((v) => (
                      <li key={v.slug}>
                        <Link
                          href={L(verticalPath(i, v))}
                          className="inline-flex min-h-8 items-center rounded-full border border-line bg-surface px-3 text-sm font-medium text-ink-800 transition-colors hover:border-[color:var(--hue)] hover:bg-white hover:text-[color:var(--hue-deep)] focus-visible:border-[color:var(--hue)] focus-visible:text-[color:var(--hue-deep)]"
                        >
                          {v.name}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden
                    className="mt-auto flex items-center justify-between border-t border-line pt-5 text-sm font-semibold text-ink-950"
                  >
                    Explore {i.shortName.split(' ')[0]}
                    <span className="grid size-9 place-items-center rounded-full bg-surface text-ink-950 transition-colors group-hover:bg-[color:var(--hue-deep)] group-hover:text-white">
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
