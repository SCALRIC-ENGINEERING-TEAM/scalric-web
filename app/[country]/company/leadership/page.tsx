import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BadgeCheck,
  Handshake,
  Lock,
  Quote,
  UserCheck,
  Users,
  Ear,
  Scale,
  RefreshCw,
} from 'lucide-react';
import { PageHero } from '@/components/blocks/company/PageHero';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { PhotoCards } from '@/components/blocks/company/PhotoCards';
import { LEADERSHIP_DUTIES, LEADERSHIP_PROMISES } from '@/lib/site/company-visuals';
import {
  Banner,
  bannerButton,
  Explore,
  Section,
  Timeline,
} from '@/components/blocks/company/Blocks';
import { LinkButton } from '@/components/ui/LinkButton';
import { ScalMascot } from '@/components/ui/ScalMascot';
import { PeopleGrid } from '@/components/blocks/company/People';
import { COMPANY_PAGES, LEADERSHIP } from '@/lib/site/company-content';
import { ADVISERS, LEADERS } from '@/lib/site/company-facts';
import { HIGHLIGHTS, LEADERSHIP_APPROACH } from '@/lib/site/company-details';
import { CTA } from '@/lib/site/navigation';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.leadership;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
    // A leadership page without named people is not worth ranking yet.
    noindex: LEADERS.length === 0,
  });
}

const inline = 'font-bold text-brand-700 underline underline-offset-4';

export default async function LeadershipPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <PageHero
        country={country}
        page="leadership"
        eyebrow={LEADERSHIP.eyebrow}
        title={LEADERSHIP.title}
        highlight={LEADERSHIP.highlight}
        intro={LEADERSHIP.intro}
        highlights={HIGHLIGHTS.leadership}
        icons={[BadgeCheck, UserCheck, Lock, Quote]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href={L(CTA.expert.href)} arrow>
            {CTA.expert.label}
          </LinkButton>
          <LinkButton href={L(COMPANY_PAGES.about.path)} variant="outline-brand">
            About Scalric
          </LinkButton>
        </div>
      </PageHero>

      <Section
        id="team"
        eyebrow="The people"
        title="Who leads"
        highlight="Scalric"
        intro="Leadership answers for product quality, responsible AI, data protection and honest claims."
      >
        {LEADERS.length > 0 ? (
          <PeopleGrid country={country} people={LEADERS} />
        ) : (
          <Banner
            character={<ScalMascot className="mascot-float w-44" />}
            title="Profiles are on the way"
            text="We will publish leadership profiles here. Until then, write to us and the right person will reply."
          >
            <Link href={L(CTA.expert.href)} className={bannerButton}>
              Contact the team
            </Link>
            <Link href={L(COMPANY_PAGES.careers.path)} className={bannerButton}>
              See careers
            </Link>
          </Banner>
        )}
      </Section>

      {ADVISERS.length > 0 && (
        <Section id="advisers" surface eyebrow="Advisers" title="Who advises" highlight="us">
          <PeopleGrid country={country} people={ADVISERS} />
        </Section>
      )}

      <FeatureCarousel
        id="accountability"
        eyebrow="Accountability"
        title="Four things our"
        highlight="leaders answer for"
        intro="These apply to every product and every piece of client work."
        noun="Duty"
        items={LEADERSHIP_DUTIES}
      />

      <Section
        id="decisions"
        eyebrow="How we decide"
        title="From a customer problem"
        highlight="to a named owner"
        intro="A simple loop keeps decisions close to the people they affect."
      >
        <Timeline steps={LEADERSHIP_APPROACH.steps} icons={[Ear, Scale, UserCheck, RefreshCw]} />
      </Section>

      <Section
        id="promises"
        surface
        eyebrow="Our promises"
        title="What leadership owes"
        highlight="the people around us"
      >
        <PhotoCards
          country={country}
          items={LEADERSHIP_PROMISES}
          icons={[Handshake, Users, BadgeCheck]}
        />
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Common questions"
        title="Reaching the people"
        highlight="responsible"
        items={LEADERSHIP_APPROACH.faq}
        intro={
          <>
            How we protect data is set out on{' '}
            <Link href={L(COMPANY_PAGES.trust.path)} className={inline}>
              trust and security
            </Link>
            .
          </>
        }
        help={{
          title: 'Want to reach someone?',
          text: 'Write to us and the right person will reply.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
      <Explore country={country} current="leadership" />
    </>
  );
}
