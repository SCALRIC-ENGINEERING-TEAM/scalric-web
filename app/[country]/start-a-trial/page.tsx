import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalendarCheck, Eye, FileText } from 'lucide-react';
import { CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section, Timeline } from '@/components/blocks/company/Blocks';
import { TrialForm } from '@/components/forms/TrialForm';
import { Container } from '@/components/ui/Container';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Request a Scalric Trial';
const DESCRIPTION =
  'Ask for a trial of Scalric SaaS and AI-native products. Tell us who you are and our team replies by email to set it up.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/start-a-trial/',
    title: TITLE,
    description: DESCRIPTION,
  });
}

export default async function TrialPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Start a trial', path: '/start-a-trial/' },
        ]}
        eyebrow="Start a trial"
        title="Try Scalric on"
        highlight="your own business"
        intro="Tell us who you are. A person on our team replies by email to set up your trial around the way you work."
        description={DESCRIPTION}
      />
      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-xl">
            <TrialForm country={country} privacyHref={localHref(country, '/legal/privacy/')} />
          </div>
        </Container>
      </section>
      <Section id="next" eyebrow="What happens next" title="Three steps," highlight="no surprises">
        <Timeline
          steps={[
            {
              title: 'Send your request',
              text: 'Give your name and work email.',
              outcome: 'Your request in a minute',
            },
            {
              title: 'We reply',
              text: 'A person writes to you to learn about your business.',
              outcome: 'A reply by email',
            },
            {
              title: 'We set it up',
              text: 'We set up the trial around how you work.',
              outcome: 'A trial that fits',
            },
          ]}
          icons={[FileText, CalendarCheck, Eye]}
        />
      </Section>
    </>
  );
}
