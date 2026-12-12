import { Cookie, Lock, ShieldCheck, UserCheck, UserLock } from 'lucide-react';
import { PointedBanner } from '@/components/blocks/company/PointedBanner';
import { ProgressColumns } from '@/components/blocks/company/ProgressColumns';
import { Container } from '@/components/ui/Container';
import { SectionWash } from '@/components/ui/SectionHeading';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import type { CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

const COMMITMENTS = [
  {
    Icon: Lock,
    topic: 'Security',
    title: 'Encrypted connections',
    text: 'This website uses HTTPS, so what you send is encrypted on the way to us.',
    link: { label: 'How we protect it', href: `${COMPANY_PAGES.trust.path}#protection` },
  },
  {
    Icon: Cookie,
    topic: 'Cookies',
    title: 'Consent before tracking',
    text: 'Analytics and marketing cookies stay off until you allow them.',
    link: { label: 'Cookie policy', href: '/legal/cookies/' },
  },
  {
    Icon: UserLock,
    topic: 'Privacy',
    title: 'No sale of personal data',
    text: 'We do not sell the personal data you give us.',
    link: { label: 'Privacy policy', href: '/legal/privacy/' },
  },
  {
    Icon: UserCheck,
    topic: 'AI',
    title: 'People review AI output',
    text: 'AI drafts and suggests. A person checks it and keeps the final say.',
    link: { label: 'How we use AI', href: `${COMPANY_PAGES.trust.path}#ai` },
  },
];

/** A pointed banner that says which law applies, over four commitments side by side. */
export function TrustPanel({ country, law }: { country: CountryCode; law: string }) {
  const L = (href: string) => localHref(country, href);

  return (
    <section
      id="trust"
      aria-labelledby="trust-h2"
      className="relative isolate scroll-mt-32 bg-white py-14 lg:py-20"
    >
      <SectionWash />
      <Container>
        <PointedBanner
          id="trust-h2"
          eyebrow="Trust"
          title="How we look after"
          highlight="your data"
          intro={`For visitors to this country site we follow ${law}.`}
          Icon={ShieldCheck}
          link={{ label: 'Read our trust and security page', href: L(COMPANY_PAGES.trust.path) }}
        />
        <div className="mt-10">
          <ProgressColumns country={country} items={COMMITMENTS} />
        </div>
      </Container>
    </section>
  );
}
