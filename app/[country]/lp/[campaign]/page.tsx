import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { ProductPeek } from '@/components/blocks/demo/ProductPeek';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { DemoBooking } from '@/components/forms/demo/DemoBooking';
import { CookieSettingsLink } from '@/components/layout/CookieSettingsLink';
import { Logo } from '@/components/layout/Logo';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { CAMPAIGNS, DEMO_PAGE } from '@/lib/site/demo-content';

type Props = { params: Promise<{ country: string; campaign: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CAMPAIGNS.map((c) => ({ campaign: c.slug }));

const find = (slug: string) => CAMPAIGNS.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, campaign } = await params;
  const page = find(campaign);
  if (!isCountryCode(country) || !page) return {};
  return buildMetadata({
    country,
    path: `/lp/${page.slug}/`,
    title: `${page.title} ${page.highlight}`,
    description: page.intro,
    noindex: true,
  });
}

const LEGAL = [
  { label: 'Privacy', href: '/legal/privacy/' },
  { label: 'Terms', href: '/legal/terms/' },
  { label: 'Cookies', href: '/legal/cookies/' },
];

/** Ad landing page: it repeats the ad, offers one action and carries no menus or schema. */
export default async function CampaignPage({ params }: Props) {
  const { country, campaign } = await params;
  const page = find(campaign);
  if (!isCountryCode(country) || !page) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <div className="border-b border-line bg-white">
        <Container>
          <div className="flex min-h-16 items-center justify-between gap-4">
            <Logo country={country} priority />
            <LinkButton href="#book" size="sm">
              Book a demo
            </LinkButton>
          </div>
        </Container>
      </div>

      <section aria-labelledby="lp-h1" className="relative isolate bg-white py-10 lg:py-14">
        <SectionWash />
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <div>
              <SectionHeading
                id="lp-h1"
                as="h1"
                align="stack"
                size="md"
                eyebrow="30-minute walkthrough"
                title={page.title}
                highlight={page.highlight}
                intro={page.intro}
              />
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {page.benefits.map((b) => (
                  <li key={b.title} className="flex gap-3 py-4">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span>
                      <span className="block font-extrabold text-ink-950">{b.title}</span>
                      <span className="block leading-snug text-ink-700">{b.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="book" className="scroll-mt-6">
              <DemoBooking
                country={country}
                privacyHref={L('/legal/privacy/')}
                thanksHref={L(DEMO_PAGE.thanksPath)}
                defaultIndustry={page.industry}
                campaign={page.slug}
              />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="lp-see" className="bg-surface py-12">
        <Container>
          <h2 id="lp-see" className="mb-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            See it before you book
          </h2>
          <ProductPeek initial={page.industry} />
        </Container>
      </section>

      <FaqBlock
        country={country}
        schema={false}
        eyebrow="Demo questions"
        title="Before you"
        highlight="book"
        intro="Short answers about the call, pricing and your data."
        items={DEMO_PAGE.faq.map(({ q, a }) => ({ q, a }))}
        help={{
          title: 'Ready to see it?',
          text: 'Give your details and choose a time.',
          cta: { label: 'Go to the form', href: '#book' },
        }}
      />

      <footer aria-label="Legal" className="bg-ink-950 py-8 text-sm text-white">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Scalric. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={L(l.href)} className="underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsLink />
              </li>
            </ul>
          </div>
        </Container>
      </footer>
    </>
  );
}
