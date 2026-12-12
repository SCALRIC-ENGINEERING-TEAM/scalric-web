import Link from 'next/link';
import { SequenceList } from '@/components/blocks/company/SequenceList';
import { CONTACT } from '@/lib/site/config';
import { LinkButton } from '@/components/ui/LinkButton';
import { ScalHelper } from '@/components/ui/ScalMascot';
import { PanelArt } from '@/components/blocks/shared/PanelArt';
import { ArrowRight, Check, ChevronRight, X, Mail, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import {
  COMPANY_PAGES,
  companyPagesShown,
  type CompanyPageKey,
  type Step,
} from '@/lib/site/company-content';
import type { DetailTile } from '@/lib/site/company-details';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  intro?: React.ReactNode;
  surface?: boolean;
  children: React.ReactNode;
}

/** A titled page section. Every one shares the same width, spacing and heading split. */
export function Section({
  id,
  eyebrow,
  title,
  highlight,
  intro,
  surface = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h2`}
      className={`relative isolate scroll-mt-32 py-14 lg:py-20 ${surface ? 'bg-surface' : 'bg-white'}`}
    >
      <SectionWash />
      <Container>
        <SectionHeading
          id={`${id}-h2`}
          size="md"
          eyebrow={eyebrow}
          title={title}
          highlight={highlight}
          intro={intro}
        />
        <div className="mt-10 lg:mt-12">{children}</div>
      </Container>
    </section>
  );
}

const COLUMNS = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

/** Numbered cards, equal height, with an optional checklist and one link pinned to the bottom. */
export function Tiles({
  country,
  items,
  icons,
  columns = 3,
}: {
  country: CountryCode;
  items: readonly DetailTile[];
  icons: readonly LucideIcon[];
  columns?: keyof typeof COLUMNS;
}) {
  return (
    <ul className={`grid gap-5 ${COLUMNS[columns]}`}>
      {items.map((item, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li
            key={item.title}
            className="group relative flex flex-col rounded-[1.5rem] border border-line bg-white p-6 shadow-card transition duration-300 hover:border-brand-600 hover:shadow-[0_26px_48px_-26px_rgb(17_85_217/0.5)] motion-reduce:transition-none lg:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              {Icon && (
                <span className="grid size-13 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white motion-reduce:transition-none">
                  <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                </span>
              )}
              <p
                aria-hidden
                className="flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-brand-700"
              >
                <span className="h-0.5 w-6 rounded-full bg-brand-600 transition-all duration-500 group-hover:w-12 motion-reduce:transition-none" />
                {String(i + 1).padStart(2, '0')}
              </p>
            </div>
            <h3 className="mt-5 text-xl font-extrabold leading-snug text-ink-950">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-700">{item.text}</p>
            {item.points && (
              <ul className="mt-5 space-y-2.5 border-t border-dashed border-line pt-5">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.9375rem] font-medium text-ink-900">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {item.link && (
              <div className="mt-auto pt-6">
                <Link
                  href={localHref(country, item.link.href)}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-full bg-brand-50 py-1.5 pl-5 pr-1.5 text-sm font-bold text-brand-700 transition-colors after:absolute after:inset-0 after:rounded-[1.5rem] after:content-[''] group-hover:bg-brand-600 group-hover:text-white"
                >
                  {item.link.label}
                  <span className="grid size-8 place-items-center rounded-full bg-white text-brand-700">
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </Link>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const STEP_COLUMNS: Record<number, string> = {
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
};

/** Ordered steps: a connected row on wide screens, a connected column on small ones. */
export function Timeline({
  steps,
  icons = [],
}: {
  steps: readonly Step[];
  /** One per step. Without them the circles carry the step numbers. */
  icons?: readonly LucideIcon[];
}) {
  return (
    <SequenceList
      className={`grid gap-4 lg:gap-5 ${STEP_COLUMNS[steps.length] ?? 'lg:grid-cols-3'}`}
    >
      {steps.map((step, i) => {
        const Icon = icons[i];
        return (
          <li
            key={step.title}
            style={{ '--i': i } as React.CSSProperties}
            className="group relative flex gap-4 lg:flex-col lg:gap-0"
          >
            {i < steps.length - 1 && (
              <>
                <span
                  aria-hidden
                  className="absolute -bottom-4 left-[1.6875rem] top-14 w-0.5 bg-brand-600/20 lg:hidden"
                >
                  <span className="seq-line-y absolute inset-0 bg-brand-600" />
                </span>
                <span
                  aria-hidden
                  className="absolute left-14 top-[1.6875rem] hidden h-0.5 w-[calc(100%-2.25rem)] bg-brand-600/20 lg:block"
                >
                  <span className="seq-line-x absolute inset-0 bg-brand-600" />
                </span>
                <ChevronRight
                  aria-hidden
                  className="absolute left-[calc(50%+1.25rem)] top-[1.1875rem] hidden size-[1.125rem] rounded-full bg-white text-brand-600 shadow-card lg:block"
                />
              </>
            )}
            <span
              aria-hidden
              className="seq-dot relative grid size-14 shrink-0 place-items-center rounded-full bg-brand-600 text-lg font-extrabold text-white ring-4 ring-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
            >
              {Icon ? <Icon className="size-6" strokeWidth={1.75} /> : i + 1}
            </span>
            <div className="seq-card relative flex min-w-0 flex-1 flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-colors duration-300 group-hover:border-brand-600 motion-reduce:transition-none lg:mt-5">
              <span
                aria-hidden
                className="absolute -top-[0.4375rem] left-[1.375rem] hidden size-3 rotate-45 border-l border-t border-line bg-white transition-colors duration-300 group-hover:border-brand-600 lg:block"
              />
              <p
                aria-hidden
                className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700"
              >
                Step {i + 1}
              </p>
              <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-ink-950">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-700">{step.text}</p>
              {step.outcome && (
                <div className="mt-auto pt-4">
                  <p className="rounded-xl bg-brand-50 p-3 text-sm font-bold leading-snug text-ink-950">
                    <span className="block text-xs font-extrabold text-brand-700">You get</span>
                    {step.outcome}
                  </p>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </SequenceList>
  );
}

/** A full-width blue panel with a character, for empty states and invitations. */
export function Banner({
  character,
  title,
  text,
  children,
}: {
  character: React.ReactNode;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative isolate grid grid-cols-[minmax(0,1fr)] items-center gap-6 overflow-hidden rounded-[2rem] bg-brand-700 p-6 text-white shadow-[0_34px_60px_-36px_rgb(17_85_217/0.8)] sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
      <PanelArt />
      <div className="mx-auto grid size-52 place-items-center rounded-full bg-white">
        {character}
      </div>
      <div className="text-center md:text-left">
        <h3 className="text-2xl font-extrabold leading-snug !text-white sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/90">{text}</p>
        {children && (
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export const bannerButton =
  'inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50';

/** Two matching checklists: what to do and what to avoid. */
export function DoAndAvoid({
  doTitle,
  doItems,
  avoidTitle,
  avoidItems,
}: {
  doTitle: string;
  doItems: readonly string[];
  avoidTitle: string;
  avoidItems: readonly string[];
}) {
  const columns = [
    { title: doTitle, items: doItems, Icon: Check, mark: 'bg-brand-600 text-white' },
    { title: avoidTitle, items: avoidItems, Icon: X, mark: 'bg-ink-950 text-white' },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {columns.map((c) => (
        <div
          key={c.title}
          className="rounded-[1.5rem] border border-line bg-white p-6 shadow-card lg:p-7"
        >
          <h3 className="text-xl font-extrabold text-ink-950">{c.title}</h3>
          <ul className="mt-5 divide-y divide-dashed divide-line">
            {c.items.map((item) => (
              <li key={item} className="flex items-center gap-4 py-3.5 font-medium text-ink-900">
                <span
                  aria-hidden
                  className={`grid size-7 shrink-0 place-items-center rounded-full ${c.mark}`}
                >
                  <c.Icon className="size-4" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Links to the other company pages, so every page leads on to the next. */
export function Explore({ country, current }: { country: CountryCode; current: CompanyPageKey }) {
  return (
    <nav aria-labelledby="explore-h2" className="border-t border-line bg-white py-14 lg:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20">
          <div className="flex flex-col">
            <span aria-hidden className="block h-1 w-10 bg-brand-600" />
            <h2
              id="explore-h2"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl"
            >
              Keep exploring Scalric
            </h2>
            <div className="mt-6 flex flex-1 flex-col justify-between gap-5 rounded-[1.5rem] border border-line bg-brand-50 p-6">
              <div className="flex items-start gap-4">
                <ScalHelper className="w-20 shrink-0 sm:w-24" />
                <div className="min-w-0">
                  <p className="text-lg font-extrabold leading-snug text-ink-950">
                    Not sure where to start?
                  </p>
                  <p className="mt-1.5 leading-relaxed text-ink-700">
                    Tell us what your business needs and we will point you to the right product or
                    service.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <LinkButton
                  href={localHref(country, `${COMPANY_PAGES.contact.path}#message`)}
                  arrow
                >
                  Talk to us
                </LinkButton>
                <a
                  href={`mailto:${CONTACT.general}`}
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 hover:underline"
                >
                  <Mail aria-hidden className="size-4" />
                  {CONTACT.general}
                </a>
              </div>
            </div>
          </div>
          <ul className="border-t border-ink-950">
            {companyPagesShown()
              .filter((key) => key !== current)
              .map((key) => {
                const page = COMPANY_PAGES[key];
                return (
                  <li key={key} className="border-b border-line">
                    <Link
                      href={localHref(country, page.path)}
                      className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:py-6"
                    >
                      <span className="text-xl font-extrabold tracking-tight text-ink-950 transition-colors group-hover:text-brand-600 motion-reduce:transition-none sm:text-2xl">
                        {page.label}
                      </span>
                      <span className="col-start-1 row-start-2 text-sm text-ink-700 sm:col-start-2 sm:row-start-1 sm:text-base">
                        {page.blurb}
                      </span>
                      <ArrowRight
                        aria-hidden
                        className="col-start-2 row-span-2 row-start-1 size-6 text-ink-950 transition-[translate,color] group-hover:translate-x-1.5 group-hover:text-brand-600 motion-reduce:transition-none sm:col-start-3 sm:row-span-1"
                        strokeWidth={1.75}
                      />
                      <span
                        aria-hidden
                        className="absolute -bottom-px left-0 h-0.5 w-0 bg-brand-600 transition-[width] duration-300 group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none"
                      />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      </Container>
    </nav>
  );
}
