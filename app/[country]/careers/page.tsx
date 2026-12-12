import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BrainCircuit,
  Check,
  Scale,
  Code2,
  Handshake,
  Layers,
  Mail,
  PenTool,
  Rocket,
  Send,
  ShieldAlert,
  Wallet,
  SearchCheck,
  Users,
  FileCheck,
} from 'lucide-react';
import { RoleList } from '@/components/blocks/company/RoleList';
import { TalentForm } from '@/components/forms/TalentForm';
import { PageHero } from '@/components/blocks/company/PageHero';
import { FeatureCarousel } from '@/components/blocks/company/FeatureCarousel';
import { PhotoCards } from '@/components/blocks/company/PhotoCards';
import { PointedBanner } from '@/components/blocks/company/PointedBanner';
import { Container } from '@/components/ui/Container';
import { SectionWash } from '@/components/ui/SectionHeading';
import { CAREER_AREA_CARDS, CAREER_FEATURES } from '@/lib/site/company-visuals';
import {
  Banner,
  bannerButton,
  DoAndAvoid,
  Explore,
  Section,
  Timeline,
} from '@/components/blocks/company/Blocks';
import { LinkButton } from '@/components/ui/LinkButton';
import { ScalMascot } from '@/components/ui/ScalMascot';
import { CAREERS, COMPANY_PAGES } from '@/lib/site/company-content';
import { BENEFITS, TEAM_VOICES } from '@/lib/site/company-facts';
import { getOpenRoles } from '@/lib/site/roles';
import { APPLICATION, HIGHLIGHTS } from '@/lib/site/company-details';
import { CONTACT } from '@/lib/site/config';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

export const revalidate = 3600;

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) return {};
  const page = COMPANY_PAGES.careers;
  return buildMetadata({
    country,
    path: page.path,
    title: page.seoTitle,
    description: page.description,
  });
}

const inline = 'font-bold text-brand-700 underline underline-offset-4';
const apply = (subject: string) =>
  `mailto:${CONTACT.careers}?subject=${encodeURIComponent(subject)}`;

export default async function CareersPage({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  const L = (href: string) => localHref(country, href);
  const roles = await getOpenRoles(country);
  const benefits = BENEFITS[country] ?? [];
  const applicantPrivacy = L('/legal/privacy/#job-applicants');

  return (
    <>
      <PageHero
        country={country}
        page="careers"
        eyebrow={CAREERS.eyebrow}
        title={CAREERS.title}
        highlight={CAREERS.highlight}
        intro={CAREERS.intro}
        highlights={HIGHLIGHTS.careers}
        icons={[Rocket, Layers, Send, Wallet]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="#open-roles" arrow>
            See open roles
          </LinkButton>
          <LinkButton href="#talent" variant="outline-brand">
            Join the talent network
          </LinkButton>
        </div>
      </PageHero>

      <FeatureCarousel
        id="why"
        eyebrow="Why Scalric"
        title="Reasons to build"
        highlight="with us"
        intro="What the work is actually like at a SaaS and AI software company."
        noun="Reason"
        items={CAREER_FEATURES}
      />

      <Section
        id="teams"
        eyebrow="Where you could work"
        title="Areas of work"
        highlight="at Scalric"
        intro="Software, AI, design and consulting roles. Examples of the work are listed under each."
      >
        <PhotoCards
          country={country}
          items={CAREER_AREA_CARDS}
          icons={[Code2, BrainCircuit, PenTool, Handshake]}
          columns={4}
        />
      </Section>

      {TEAM_VOICES.length > 0 && (
        <Section id="culture" surface eyebrow="Our team" title="In their" highlight="own words">
          <ul className="grid gap-5 md:grid-cols-3">
            {TEAM_VOICES.map((v) => (
              <li key={v.name} className="rounded-[1.5rem] border border-line bg-white p-6">
                <figure>
                  <blockquote className="text-lg leading-relaxed">“{v.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-4">
                    <span className="relative size-14 overflow-hidden rounded-full">
                      <Image src={v.photo} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-extrabold">{v.name}</span>
                      <span className="text-sm text-ink-700">{v.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {benefits.length > 0 && (
        <Section id="benefits" eyebrow="Benefits" title="What you get" highlight="with the job">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl border border-line bg-white p-5">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {b}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section
        id="open-roles"
        surface
        eyebrow="Open roles"
        title="Current"
        highlight="job openings"
      >
        {roles.length > 0 ? (
          <RoleList
            roles={roles.map((r) => ({
              href: L(`${COMPANY_PAGES.careers.path}${r.slug}/`),
              title: r.title,
              team: r.team,
              location: r.location,
              type: r.type,
              remote: r.remote,
            }))}
          />
        ) : (
          <Banner
            character={<ScalMascot className="mascot-float w-44" />}
            title="No roles are listed right now"
            text="We still read good applications. Join the talent network below, or send your CV."
          >
            <a href={apply('Job application')} className={bannerButton}>
              <Mail aria-hidden className="size-4" />
              {CONTACT.careers}
            </a>
          </Banner>
        )}
      </Section>

      <Section
        id="hiring"
        eyebrow="Hiring process"
        title="How applying"
        highlight="works"
        intro={
          <>
            Your application is personal data. See how we treat it in the{' '}
            <Link href={applicantPrivacy} className={inline}>
              applicant privacy notice
            </Link>
            .
          </>
        }
      >
        <Timeline steps={CAREERS.process} icons={[Send, SearchCheck, Users, PenTool, FileCheck]} />
      </Section>

      <Section
        id="application"
        surface
        eyebrow="Your application"
        title="What to send,"
        highlight="and what to leave out"
      >
        <DoAndAvoid
          doTitle="Please include"
          doItems={APPLICATION.include}
          avoidTitle="Please leave out"
          avoidItems={APPLICATION.leaveOut}
        />
        <p className="mt-5 flex items-start gap-4 rounded-[1.5rem] border-[3px] border-brand-600 bg-white p-5 leading-relaxed text-ink-900 lg:p-6">
          <ShieldAlert aria-hidden className="size-8 shrink-0 text-brand-600" />
          {CAREERS.safety}
        </p>
      </Section>

      <section
        id="equal"
        aria-labelledby="equal-h2"
        className="relative isolate scroll-mt-32 bg-white py-14 lg:py-20"
      >
        <SectionWash />
        <Container>
          <PointedBanner
            id="equal-h2"
            eyebrow="Equal opportunity"
            title="Open to"
            highlight="everyone qualified"
            intro={CAREERS.equalOpportunity}
            Icon={Scale}
          />
        </Container>
      </section>

      <Section
        id="talent"
        surface
        eyebrow="Talent network"
        title="Don't see"
        highlight="your role?"
        intro="Leave your email and we will write when something that fits opens."
      >
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-5 shadow-[0_30px_60px_-36px_rgb(17_85_217/0.5)] sm:p-8">
          <TalentForm country={country} privacyHref={applicantPrivacy} />
        </div>
      </Section>

      <FaqBlock
        country={country}
        eyebrow="Common questions"
        title="Applying to Scalric:"
        highlight="what to know"
        items={CAREERS.faq}
        intro={
          <>
            Curious about the company first? Read{' '}
            <Link href={L(COMPANY_PAGES.about.path)} className={inline}>
              about Scalric
            </Link>
            .
          </>
        }
        help={{
          title: "Don't see your role?",
          text: 'Join the talent network and we will write when something fits.',
          cta: { label: 'Join the network', href: '#talent' },
        }}
      />
      <Explore country={country} current="careers" />
    </>
  );
}
