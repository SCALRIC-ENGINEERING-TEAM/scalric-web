import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
        <ol className="space-y-4">
          {PROCESS_PHASES.map((p, i) => (
            <li
              key={p.title}
              className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <span
                aria-hidden
                className="grid size-14 place-items-center rounded-full bg-brand-600 text-lg font-extrabold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-ink-950">{p.title}</h3>
                <p className="mt-2 text-ink-700">{p.text}</p>
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-extrabold text-brand-700">You get</dt>
                  <dd className="text-ink-900">{p.outcome}</dd>
                </div>
                <div>
                  <dt className="font-extrabold text-brand-700">You do</dt>
                  <dd className="text-ink-900">{p.you}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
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
