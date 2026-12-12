import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ScalHelper } from '@/components/ui/ScalMascot';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { JsonLd } from '@/components/seo/JsonLd';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

export interface FaqItem {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export interface FaqHelp {
  title: string;
  text: string;
  /** A site path, or `#section` on the same page. */
  cta: { label: string; href: string };
}

interface Props {
  country: CountryCode;
  id?: string;
  eyebrow: string;
  title: string;
  highlight: string;
  intro: React.ReactNode;
  items: readonly FaqItem[];
  help: FaqHelp;
  /** False on pages kept out of search, which must carry no structured data. */
  schema?: boolean;
}

const href = (country: CountryCode, to: string) =>
  to.startsWith('#') ? to : localHref(country, to);

/**
 * The one FAQ section of the site: questions beside a helper who offers to answer the rest, with
 * matching FAQPage data. Native <details>, so it works without JavaScript, is keyboard friendly and
 * keeps every answer in the HTML. One answer is open at a time.
 */
export function FaqBlock({
  country,
  id = 'questions',
  eyebrow,
  title,
  highlight,
  intro,
  items,
  help,
  schema = true,
}: Props) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-h2`}
      className="relative isolate scroll-mt-32 bg-surface py-12 lg:py-16"
    >
      {schema && <JsonLd data={jsonLd} />}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Image src="/images/faq-wave.webp" alt="" fill sizes="100vw" className="object-cover" />
        {/* Keeps the heading readable where the wave deepens behind it on narrow screens. */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/55 to-white/35 lg:bg-gradient-to-r lg:from-white/85 lg:via-white/35 lg:to-transparent" />
      </div>
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id={`${id}-h2`}
              align="stack"
              size="md"
              eyebrow={eyebrow}
              title={title}
              highlight={highlight}
              intro={intro}
            />
            <div className="mt-10 hidden lg:block">
              <HelpDesk country={country} help={help} />
            </div>
          </div>

          <ul className="space-y-3">
            {items.map((item, i) => (
              <li key={item.q}>
                <details
                  name={`${id}-faq`}
                  open={i === 0}
                  className="group rounded-2xl border border-line bg-white transition-colors open:border-brand-600 open:shadow-card hover:border-brand-600 motion-reduce:transition-none"
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-bold leading-snug sm:text-lg">{item.q}</h3>
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white motion-reduce:transition-none"
                    >
                      <Plus className="size-4" strokeWidth={3} />
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="max-w-2xl leading-relaxed text-ink-700">{item.a}</p>
                    {item.link && (
                      <Link
                        href={href(country, item.link.href)}
                        className="mt-3 inline-flex min-h-8 items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"
                      >
                        {item.link.label}
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>

          <div className="lg:hidden">
            <HelpDesk country={country} help={help} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HelpDesk({ country, help }: { country: CountryCode; help: FaqHelp }) {
  return (
    <div className="flex flex-col items-start sm:flex-row-reverse sm:items-end sm:gap-5">
      <div className="relative w-full min-w-0 rounded-[2rem] bg-gradient-to-br from-[#3f7df0] via-brand-600 to-brand-700 p-6 text-white shadow-[0_28px_48px_-28px_rgb(17_85_217/0.75)] sm:mb-8 sm:flex-1">
        {/* Speech bubble tail: points down to the helper on phones, sideways from sm up. */}
        <span
          aria-hidden
          className="absolute -bottom-2 left-14 size-5 rotate-45 rounded-sm bg-brand-600 sm:-left-2 sm:bottom-9"
        />
        <p className="text-xl font-extrabold leading-snug">{help.title}</p>
        <p className="mt-1.5 leading-relaxed text-white/90">{help.text}</p>
        <Link
          href={href(country, help.cta.href)}
          className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
        >
          {help.cta.label}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <ScalHelper className="ml-3 mt-4 w-32 shrink-0 sm:ml-0 sm:mt-0 sm:w-36" />
    </div>
  );
}
