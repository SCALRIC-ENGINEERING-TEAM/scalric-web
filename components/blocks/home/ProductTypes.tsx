import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

interface Audience {
  id: string;
  /** Tinted header, the way CNCF labels its Members, Contributors and End Users. */
  title: string;
  tint: string;
  question: string;
  text: string;
  cta: { label: string; href: string };
}

const CARDS: Audience[] = [
  {
    id: 'saas',
    title: 'SaaS products',
    tint: 'bg-[#b6f0dc]',
    question: 'Want one tool for the day-to-day?',
    text: 'Software for scheduling, records, orders and billing in one place, priced per location each month. Replace the spreadsheets and paper diaries, and start with a trial.',
    cta: { label: 'Browse SaaS products', href: '/products/#saas' },
  },
  {
    id: 'ai',
    title: 'AI-native products',
    tint: 'bg-[#c4dbff]',
    question: 'Want a whole job done for you?',
    text: 'AI assistants that answer calls, draft notes and write quotes, then hand over to your team when a person is needed. Add them on, or pay by usage, and see one in a demo.',
    cta: { label: 'See AI-native products', href: '/products/#ai-native' },
  },
  {
    id: 'custom',
    title: 'Custom builds',
    tint: 'bg-[#e5c9ff]',
    question: 'Need something that does not exist yet?',
    text: 'Our engineers design and build software, automations and integrations around the way your business already works, then run and improve it with you.',
    cta: { label: 'Talk about a build', href: '/services/' },
  },
];

/**
 * Block 4. "Which kind of product fits me?" as three cards with tinted headers (the CNCF audience-card
 * pattern), then a short "new here?" strip. The H2 names the three things people search for.
 */
export function ProductTypes({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  return (
    <section aria-labelledby="types-h2" className="bg-white py-20 lg:py-28">
      <Container>
        <h2 id="types-h2" className="max-w-3xl text-3xl leading-[1.1] sm:text-5xl">
          Choose software, an AI assistant or a custom build
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
          Every Scalric industry pack has tools that run the business and AI that does a job end to
          end. Use one, use both, or ask us to build the rest.
        </p>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {CARDS.map((c) => (
            <li key={c.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_22px_-8px_rgb(20_33_61/0.22)] ring-1 ring-line/70 transition-shadow hover:shadow-[0_14px_36px_-14px_rgb(20_33_61/0.35)]">
                <h3 className={`px-8 py-7 text-2xl font-extrabold text-ink-950 ${c.tint}`}>
                  {c.title}
                </h3>
                <div className="flex flex-1 flex-col px-8 pb-8 pt-7">
                  <p className="text-base font-bold text-ink-950">{c.question}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-700">{c.text}</p>
                  <Link
                    href={L(c.cta.href)}
                    className="mt-8 w-fit border-b-[3px] border-[#c026a3] pb-1 text-sm font-extrabold uppercase tracking-wide text-ink-950 transition-colors hover:text-brand-700"
                  >
                    {c.cta.label}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-white px-8 py-7 shadow-[0_4px_22px_-8px_rgb(20_33_61/0.18)] ring-1 ring-line/70 sm:flex-row sm:items-center">
          <div>
            <p className="text-2xl font-extrabold text-ink-950">New to Scalric?</p>
            <p className="mt-1 text-ink-700">
              Tell us your business type and see the products, examples and prices that fit.
            </p>
          </div>
          <Link
            href={L('/industries/')}
            className="w-fit shrink-0 border-b-[3px] border-[#c026a3] pb-1 text-sm font-extrabold uppercase tracking-wide text-ink-950 transition-colors hover:text-brand-700"
          >
            Find my industry
          </Link>
        </div>
      </Container>
    </section>
  );
}
