import type { Metadata } from 'next';
import { BellRing, BookOpenText, Calculator, FileCheck2 } from 'lucide-react';
import { EventAlert } from '@/components/blocks/events/EventAlert';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { InsightsHeroVisual } from '@/components/blocks/insights/InsightsHeroVisual';
import { notFound } from 'next/navigation';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { ArticleCards } from '@/components/blocks/hub/ArticleCards';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { REPORTS, articlePath } from '@/lib/site/insights-facts';

const STANDARD = [
  {
    label: 'Source named',
    text: 'Every figure says where it came from, so you can check it yourself.',
    Icon: FileCheck2,
  },
  {
    label: 'Method shown',
    text: 'We explain how we worked a number out, not only the number.',
    Icon: Calculator,
  },
  {
    label: 'Plain English',
    text: 'Findings lead with what it means for a service business.',
    Icon: BookOpenText,
  },
];

const FAQ = [
  {
    q: 'Are reports free to read?',
    a: 'Yes. Every report is free to read, with no sign-up.',
  },
  {
    q: 'Can I quote a figure?',
    a: 'Yes. Each figure names its source, so please cite the original source along with Scalric.',
  },
  {
    q: 'How do you work out the numbers?',
    a: 'Each report explains its method, so you can see what was counted and how.',
  },
  {
    q: 'How do I hear when a new report is out?',
    a: 'Join the newsletter. We send one short email when a report is published.',
    link: { label: 'Get the newsletter', href: '/insights/newsletter/' },
  },
];

type Props = { params: Promise<{ country: string }> };

const DESCRIPTION =
  'Scalric reports and benchmarks: industry data for service businesses, each figure with its source and the method behind it.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/insights/reports/',
    title: 'Reports and Industry Benchmarks | Scalric',
    description: DESCRIPTION,
    noindex: REPORTS.length === 0,
  });
}

export default async function ReportsPage({ params }: Props) {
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
          { name: 'Reports', path: '/insights/reports/' },
        ]}
        eyebrow="Reports and benchmarks"
        title="Industry data,"
        highlight="with sources"
        intro="Findings for service businesses, each with where it came from and how we worked it out."
        description={DESCRIPTION}
      />
      <Section
        id="standard"
        eyebrow="Our standard"
        title="How every report"
        highlight="is built"
        intro="So you can quote a figure without guessing where it came from."
      >
        <dl className="border-t border-line">
          {STANDARD.map(({ label, text, Icon }) => (
            <div
              key={label}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8"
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
      </Section>
      <Section id="list" surface eyebrow="Reports" title="Findings you" highlight="can cite">
        {REPORTS.length > 0 ? (
          <ArticleCards
            country={country}
            items={REPORTS.map((a) => ({
              href: articlePath(a),
              title: a.title,
              excerpt: a.excerpt,
              industry: 'Report',
              readTime: a.readTime,
              image: a.image,
            }))}
          />
        ) : (
          <EventAlert
            country={country}
            source="insights-reports"
            eyebrow="Be first to read"
            message="No reports are ready yet. We publish a figure only when its source is named."
            perks={[
              { Icon: BellRing, text: 'One short email when a report is published' },
              { Icon: FileCheck2, text: 'Sources and method shown for every figure' },
              { Icon: BookOpenText, text: 'Free to read, with no sign-up needed' },
            ]}
            image="/images/art/saas.webp"
            imageAlt="Hands typing on a laptop that shows a software dashboard"
          />
        )}
      </Section>
      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="About our"
        highlight="reports"
        intro="Sources, method and how to cite a figure."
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
