import type { Metadata } from 'next';
import Image from 'next/image';
import { BookOpenText, FileBarChart, Rocket, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';

const GET = [
  {
    label: 'Guides',
    text: 'In-depth help on software, AI and operations for service businesses.',
    Icon: BookOpenText,
  },
  {
    label: 'Product updates',
    text: 'What is new in Scalric products, in plain words.',
    Icon: Rocket,
  },
  { label: 'Benchmarks', text: 'Industry findings with their sources named.', Icon: FileBarChart },
];

const EXPECT = [
  ['How often', 'Only when worth it'],
  ['Length', 'Short'],
  ['Cost', 'Free'],
  ['Leave', 'Any time'],
];

const FAQ = [
  {
    q: 'How often will you email me?',
    a: 'Only when we have something worth reading. We do not send on a fixed schedule just to fill an inbox.',
  },
  {
    q: 'Is it free?',
    a: 'Yes. The newsletter is free.',
  },
  {
    q: 'How do I unsubscribe?',
    a: 'Every email has an unsubscribe link, and you can leave at any time.',
  },
  {
    q: 'What do you do with my email address?',
    a: 'We use it only to send the newsletter. The privacy policy explains how we handle it.',
    link: { label: 'Privacy policy', href: '/legal/privacy/' },
  },
];

type Props = { params: Promise<{ country: string }> };

const DESCRIPTION =
  'Subscribe to the Scalric newsletter for guides, product updates and industry benchmarks. One short email when we have something worth reading.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/insights/newsletter/',
    title: 'Scalric Newsletter: Guides and Industry Benchmarks',
    description: DESCRIPTION,
  });
}

export default async function NewsletterPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        plain
        visual={<InsightsHeroVisual country={country} />}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights/' },
          { name: 'Newsletter', path: '/insights/newsletter/' },
        ]}
        eyebrow="Newsletter"
        title="One short email"
        highlight="when it is worth reading"
        intro="Guides, product updates and industry benchmarks. We write only when we have something useful to say, and you can unsubscribe any time."
        description={DESCRIPTION}
      />
      <section
        id="subscribe"
        aria-labelledby="subscribe-h2"
        className="relative isolate scroll-mt-32 bg-white py-12 lg:py-16"
      >
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <div>
              <h2 id="subscribe-h2" className="text-2xl font-extrabold text-ink-950">
                What you get
              </h2>
              <dl className="mt-5 border-t border-line">
                {GET.map(({ label, text, Icon }) => (
                  <div
                    key={label}
                    className="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-8"
                  >
                    <dt className="flex items-center gap-3 font-extrabold text-ink-950">
                      <span
                        aria-hidden
                        className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"
                      >
                        <Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      {label}
                    </dt>
                    <dd className="leading-relaxed text-ink-700 sm:self-center">{text}</dd>
                  </div>
                ))}
              </dl>
              <h2 className="mt-10 text-2xl font-extrabold text-ink-950">What to expect</h2>
              <dl className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
                {EXPECT.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line py-3">
                    <dt className="font-bold text-ink-950">{k}</dt>
                    <dd className="text-right text-ink-700">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[16/8] bg-brand-50">
                  <Image
                    src="/images/art/saas.webp"
                    alt="Hands typing on a laptop that shows a software dashboard"
                    fill
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xl font-extrabold text-ink-950">Join the list</p>
                  <p className="mt-1 text-ink-700">
                    Free. One short email when there is something worth reading.
                  </p>
                  <div className="mt-5">
                    <NewsletterForm country={country} source="insights-newsletter" />
                  </div>
                  <p className="mt-3 flex items-start gap-1.5 text-sm text-ink-500">
                    <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                    We use your email only to send the newsletter. See the privacy policy for how we
                    handle it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Section id="archive" surface eyebrow="Archive" title="Past" highlight="issues">
        <p className="max-w-2xl text-ink-700">
          The first issue has not been sent yet. Past issues will appear here.
        </p>
      </Section>
      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="Before you"
        highlight="subscribe"
        intro="What we send, how often and how to stop."
        items={FAQ}
        help={{
          title: 'Another question?',
          text: 'Ask the team and we will reply by email.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
    </>
  );
}
