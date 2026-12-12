import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CatalogCta, CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { ENGAGEMENT_MODELS } from '@/lib/site/services-content';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Engagement Models: Fixed Scope, Team, Retainer | Scalric';
const DESCRIPTION =
  'Compare how you can work with Scalric: fixed scope, a dedicated team or a retainer, with best use, how pricing works and who manages the work.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/services/engagement-models/',
    title: TITLE,
    description: DESCRIPTION,
  });
}

const ROWS = [
  ['Best for', 'bestFor'],
  ['How pricing works', 'pricing'],
  ['How changes are handled', 'changes'],
  ['Who manages the work', 'manager'],
] as const;

export default async function EngagementModelsPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: 'Engagement models', path: '/services/engagement-models/' },
        ]}
        eyebrow="Engagement models"
        title="Choose how we"
        highlight="work together"
        intro="Three ways to work with us. We help you pick the one that fits, and put it in writing."
        description={DESCRIPTION}
      />
      <Section
        id="compare"
        surface
        eyebrow="Compare"
        title="Side by side,"
        highlight="in plain words"
      >
        <div className="overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption className="sr-only">Comparison of Scalric engagement models</caption>
            <thead>
              <tr className="border-b border-line bg-brand-50">
                <th scope="col" className="p-4">
                  <span className="sr-only">Detail</span>
                </th>
                {ENGAGEMENT_MODELS.map((m) => (
                  <th key={m.title} scope="col" className="p-4 text-lg font-extrabold text-ink-950">
                    {m.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, key]) => (
                <tr key={key} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 text-sm font-extrabold text-brand-700">
                    {label}
                  </th>
                  {ENGAGEMENT_MODELS.map((m) => (
                    <td key={m.title} className="p-4 align-top text-ink-900">
                      {m[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-700">
          Timings and prices depend on your project. They are always written into your proposal.
        </p>
      </Section>
      <CatalogCta
        country={country}
        source="services-models"
        mode="services"
        title="Not sure which fits?"
        text="Tell us about your project and we will recommend one, and say why."
      />
    </>
  );
}
