import Link from 'next/link';
import { ChevronRight, Cookie, Lock, UserCheck, UserLock } from 'lucide-react';
import { underlineLink } from '@/components/blocks/company/ProgressColumns';
import { Container } from '@/components/ui/Container';
import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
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

/** The law that applies on the left, four commitments as ruled rows on the right. */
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
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="trust-h2"
              align="stack"
              size="md"
              eyebrow="Trust"
              title="How we look after"
              highlight="your data"
              intro={`For visitors to this country site we follow ${law}.`}
            />
            <Link href={L(COMPANY_PAGES.trust.path)} className={`${underlineLink} mt-4`}>
              Read our trust and security page
              <ChevronRight aria-hidden className="size-4 text-brand-600" />
            </Link>
          </div>

          <ul className="overflow-hidden rounded-2xl border border-line bg-white">
            {COMMITMENTS.map(({ Icon, topic, title, text, link }) => (
              <li
                key={title}
                className="grid gap-4 border-b border-line p-5 last:border-b-0 sm:grid-cols-[3rem_minmax(0,1fr)] sm:p-6"
              >
                <span
                  aria-hidden
                  className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700"
                >
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                    {topic}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-ink-950">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-700">{text}</p>
                  <Link href={L(link.href)} className={`${underlineLink} mt-1 text-sm`}>
                    {link.label}
                    <ChevronRight aria-hidden className="size-4 text-brand-600" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
