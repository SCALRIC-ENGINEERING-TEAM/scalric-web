import type { Metadata } from 'next';
import { FileSignature, Mail, MessagesSquare } from 'lucide-react';
import { notFound } from 'next/navigation';
import { CatalogCta, CatalogHero } from '@/components/blocks/catalog/Catalog';
import { Section } from '@/components/blocks/company/Blocks';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { EventSteps } from '@/components/blocks/events/EventSteps';
import { PartnersHeroVisual } from '@/components/blocks/partners/PartnersHeroVisual';
import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { localHref } from '@/lib/countries/href';
import { isCountryCode } from '@/lib/countries';
import { buildMetadata } from '@/lib/metadata/build-metadata';
import {
  PARTNERS_FAQ,
  PARTNER_LOOK,
  PARTNER_PAGES,
  partnerPath,
} from '@/lib/site/partners-content';

type Props = { params: Promise<{ country: string }> };

const TITLE = 'Scalric Partner Programme: Integrate, Refer or Resell';
const DESCRIPTION =
  'Work with Scalric as a technology, integration, reseller or referral partner, serving clinics, studios, restaurants, travel firms and trades.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  return buildMetadata({ country, path: '/partners/', title: TITLE, description: DESCRIPTION });
}

export default async function PartnersPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <>
      <CatalogHero
        country={country}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Partners', path: '/partners/' },
        ]}
        eyebrow="Partners"
        title="Grow with Scalric as"
        highlight="a partner"
        intro="Connect your product to ours, or refer and offer Scalric to the service businesses you work with."
        description={DESCRIPTION}
        plain
        visual={<PartnersHeroVisual />}
      />
      <FeatureCarousel
        id="ways"
        eyebrow="Ways to partner"
        title="Choose how you"
        highlight="would like to work"
        intro="Four ways to work with us. Pick the one closest to what you do."
        noun="Option"
        items={PARTNER_PAGES.map((p) => ({
          title: p.label,
          text: p.intro,
          example: p.benefits[0]?.text,
          link: { label: p.cta, href: localHref(country, partnerPath(p)) },
          ...PARTNER_LOOK[p.slug]!,
        }))}
      />
      <Section
        id="how"
        eyebrow="How it starts"
        title="From first message to"
        highlight="written terms"
        intro="The same three steps for every kind of partner."
      >
        <EventSteps steps={PARTNER_PAGES[0]!.steps} icons={[Mail, MessagesSquare, FileSignature]} />
      </Section>
      <FaqBlock
        country={country}
        eyebrow="Questions"
        title="Before you"
        highlight="get in touch"
        intro="Cost, terms, contacts and data."
        items={PARTNERS_FAQ}
        help={{
          title: 'Another question?',
          text: 'Ask the team and we will reply by email.',
          cta: { label: 'Contact us', href: '/contact/' },
        }}
      />
      <CatalogCta
        country={country}
        source="partners"
        title="Start with a conversation"
        text="Tell us who you are. A person reads every message and replies by email."
      />
    </>
  );
}
