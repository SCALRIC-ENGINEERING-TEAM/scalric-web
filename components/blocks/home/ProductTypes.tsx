import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ProductTypeArt, type ProductTypeArtKind } from '@/components/ui/ProductTypeArt';
import { IndustryFinder } from './IndustryFinder';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

interface Audience {
  id: ProductTypeArtKind;
  title: string;
  question: string;
  text: string;
  cta: { label: string; href: string };
}

const CARDS: Audience[] = [
  {
    id: 'saas',
    title: 'SaaS products',
    question: 'Want one tool for the day-to-day?',
    text: 'Software for scheduling, records, orders and billing in one place, priced per location each month. Replace the spreadsheets and paper diaries, and start with a trial.',
    cta: { label: 'Browse SaaS products', href: '/products/#saas' },
  },
  {
    id: 'ai',
    title: 'AI-native products',
    question: 'Want a whole job done for you?',
    text: 'AI assistants that answer calls, draft notes and write quotes, then hand over to your team when a person is needed. Add them on, or pay by usage, and see one in a demo.',
    cta: { label: 'See AI-native products', href: '/products/#ai-native' },
  },
  {
    id: 'custom',
    title: 'Custom builds',
    question: 'Need something that does not exist yet?',
    text: 'Our engineers design and build software, automations and integrations around the way your business already works, then run and improve it with you.',
    cta: { label: 'Talk about a build', href: '/services/' },
  },
];

/**
 * Block 4. "Which kind of product fits me?" as three cards that each show the idea as a small scene,
 * then the "new here?" industry finder. The H2 names the three things people search for.
 */
export function ProductTypes({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  return (
    <section aria-labelledby="types-h2" className="relative isolate bg-white py-12 lg:py-16">
      <SectionWash />
      <Container>
        <SectionHeading
          id="types-h2"
          eyebrow="What you can get"
          title="Choose software, an AI assistant"
          highlight="or a custom build"
          intro="Every Scalric industry pack has tools that run the business and AI that does a job end to end. Use one, use both, or ask us to build the rest."
        />

        <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
          {CARDS.map((c) => (
            <li key={c.id}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 focus-within:border-brand-600 hover:border-brand-600 hover:shadow-[0_26px_50px_-28px_rgb(17_85_217/0.5)] motion-reduce:transition-none">
                <ProductTypeArt kind={c.id} />
                <div className="flex flex-1 flex-col border-t border-line p-7">
                  <h3 className="text-2xl font-extrabold">{c.title}</h3>
                  <p className="mt-2 text-base font-bold text-brand-700">{c.question}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-700">{c.text}</p>
                  <Link
                    href={L(c.cta.href)}
                    className="mt-7 flex items-center justify-between gap-4 text-base font-bold text-ink-950 after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                  >
                    {c.cta.label}
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-colors group-focus-within:bg-brand-600 group-focus-within:text-white group-hover:bg-brand-600 group-hover:text-white motion-reduce:transition-none"
                    >
                      <ArrowRight className="size-4" strokeWidth={2.5} />
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <IndustryFinder country={country} />
      </Container>
    </section>
  );
}
