import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DemoConfirmation } from '@/components/forms/demo/DemoConfirmation';
import { Container } from '@/components/ui/Container';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { DEMO_PAGE } from '@/lib/site/demo-content';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: DEMO_PAGE.thanksPath,
    title: 'Your Scalric demo request',
    description: 'The details of your Scalric demo request and how to prepare for it.',
    noindex: true,
  });
}

export default async function DemoThanksPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  return (
    <section aria-labelledby="thanks-h1" className="relative isolate bg-surface py-12 lg:py-20">
      <SectionWash />
      <Container>
        <SectionHeading
          id="thanks-h1"
          as="h1"
          align="center"
          size="md"
          eyebrow="Book a demo"
          title="Thank you,"
          highlight="here is what happens next"
        />
        <div className="mx-auto mt-10 max-w-5xl">
          <DemoConfirmation bookHref={localHref(country, DEMO_PAGE.path)} />
        </div>
      </Container>
    </section>
  );
}
