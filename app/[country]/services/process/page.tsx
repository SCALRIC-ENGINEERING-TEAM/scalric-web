import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PackageCheck, UserRound } from 'lucide-react';
import { SequenceList } from '@/components/blocks/company/SequenceList';
import { CatalogCta, CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { PROCESS_PHASES } from '@/lib/site/services-content';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Our Software Delivery Process | Scalric';
const DESCRIPTION =
  'How Scalric delivers software and AI work in five steps: discover, design, build, launch and support, with what you do and get in each.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/services/process/',
    title: TITLE,
    description: DESCRIPTION,
  });
}

export default async function ProcessPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: 'Process', path: '/services/process/' },
        ]}
        eyebrow="Our process"
        title="Five steps,"
        highlight="no surprises"
        intro="You know what happens next, what we need from you and what you will have at each step."
        description={DESCRIPTION}
      />
      <Section
        id="steps"
        surface
        eyebrow="The steps"
        title="From first call"
        highlight="to support"
      >
        <SequenceList className="space-y-5">
          {PROCESS_PHASES.map((p, i) => (
            <li
              key={p.title}
              style={{ '--i': i } as React.CSSProperties}
              className="relative flex gap-4 sm:gap-6"
            >
              {i < PROCESS_PHASES.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -bottom-5 left-[1.3125rem] top-12 w-0.5 bg-brand-600/20"
                >
                  <span className="seq-line-y absolute inset-0 bg-brand-600" />
                </span>
              )}
              <span
                aria-hidden
                className="seq-dot relative grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold tabular-nums text-white"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="seq-card grid min-w-0 flex-1 overflow-hidden rounded-xl border border-line bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)]">
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-ink-950">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{p.text}</p>
                </div>
                <dl className="contents">
                  <div className="border-t border-line bg-brand-50/50 p-5 sm:p-6 lg:border-l lg:border-t-0">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                      <PackageCheck aria-hidden className="size-4" />
                      You get
                    </dt>
                    <dd className="mt-2 font-semibold leading-snug text-ink-950">{p.outcome}</dd>
                  </div>
                  <div className="border-t border-line p-5 sm:p-6 lg:border-l lg:border-t-0">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-ink-500">
                      <UserRound aria-hidden className="size-4" />
                      You do
                    </dt>
                    <dd className="mt-2 leading-snug text-ink-900">{p.you}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </SequenceList>
      </Section>
      <CatalogCta
        country={country}
        source="services-process"
        mode="services"
        title="Ready to start the first step?"
        text="Tell us what you need and a specialist replies within one business day."
      />
    </>
  );
}
