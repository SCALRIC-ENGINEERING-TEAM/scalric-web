import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import { getService, servicePath } from '@/lib/site/services-content';

type Props = {
  params: Promise<{ country: string }>;
  searchParams: Promise<{ service?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({
    country,
    path: '/services/thank-you/',
    title: 'Thank you for your enquiry | Scalric',
    description: 'What happens after you contact the Scalric services team.',
    noindex: true,
  });
}

const NEXT = [
  'A specialist reads your message and replies by email within one business day.',
  'You agree a time to talk, so the conversation is about your project and not ours.',
  'If you asked for a proposal, we send it in writing before any work starts.',
];

export default async function ServicesThanksPage({ params, searchParams }: Props) {
  const { country } = await params;
  const { service: slug } = await searchParams;
  if (!isCountryCode(country)) notFound();
  const service = slug ? getService(slug) : undefined;
  const L = (href: string) => localHref(country, href);

  return (
    <section aria-labelledby="thanks-h1" className="relative isolate bg-surface py-12 lg:py-20">
      <SectionWash />
      <Container>
        <SectionHeading
          id="thanks-h1"
          as="h1"
          align="center"
          size="md"
          eyebrow="Services"
          title="Thank you,"
          highlight="here is what happens next"
          intro={service ? `We have your enquiry about ${service.label.toLowerCase()}.` : undefined}
        />
        <ol className="mx-auto mt-10 max-w-2xl space-y-3">
          {NEXT.map((line) => (
            <li
              key={line}
              className="flex gap-3 rounded-xl border border-line bg-white p-5 font-semibold text-ink-900"
            >
              <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
              {line}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <LinkButton href={L('/services/process/')} variant="outline-brand" size="lg">
            See how we work
          </LinkButton>
          <LinkButton
            href={L(service ? servicePath(service) : '/services/')}
            variant="outline-brand"
            size="lg"
          >
            Back to {service ? service.label.toLowerCase() : 'services'}
          </LinkButton>
        </div>
        <p className="mt-8 text-center text-sm text-ink-700">
          Need something sooner?{' '}
          <Link href={L('/contact/')} className="font-bold text-brand-700 underline">
            Contact us
          </Link>
        </p>
      </Container>
    </section>
  );
}
