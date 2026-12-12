import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/blocks/company/PageHero';
import { Explore } from '@/components/blocks/company/Blocks';
import { personPath } from '@/components/blocks/company/People';
import { LinkedInIcon } from '@/components/ui/SocialIcons';
import { LinkButton } from '@/components/ui/LinkButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { ADVISERS, LEADERS } from '@/lib/site/company-facts';
import { SITE } from '@/lib/site/config';
import { countryPath, isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { buildMetadata } from '@/lib/metadata/build-metadata';

type Props = { params: Promise<{ country: string; slug: string }> };

const people = () => [...LEADERS, ...ADVISERS];
const find = (slug: string) => people().find((p) => p.slug === slug);

export const generateStaticParams = () => people().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const person = find(slug);
  if (!isCountryCode(country) || !person) return {};
  return buildMetadata({
    country,
    path: personPath(person),
    title: `${person.name}, ${person.role} | ${SITE.name}`,
    description: person.summary.slice(0, 158),
  });
}

export default async function PersonPage({ params }: Props) {
  const { country, slug } = await params;
  const person = find(slug);
  if (!isCountryCode(country) || !person) notFound();
  const L = (href: string) => localHref(country, href);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: person.name,
          jobTitle: person.role,
          description: person.summary,
          url: `${SITE.url}${countryPath(country, personPath(person))}`,
          image: `${SITE.url}${person.photo}`,
          worksFor: { '@id': `${SITE.url}/#organization` },
          knowsAbout: person.expertise,
          sameAs: [person.linkedin, ...(person.sameAs ?? [])],
        }}
      />
      <PageHero
        country={country}
        page="leadership"
        eyebrow={person.role}
        title={person.name}
        highlight=""
        intro={person.summary}
        visual={
          <span className="relative mx-auto block aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src={person.photo}
              alt={`${person.name}, ${person.role} at Scalric`}
              fill
              priority
              sizes="384px"
              className="object-cover"
            />
          </span>
        }
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700"
          >
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
          <LinkButton href={L('/company/leadership/')} variant="outline-brand">
            All leaders
          </LinkButton>
        </div>
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6">
        <div className="space-y-4 text-lg leading-relaxed text-ink-700">
          {person.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <section aria-labelledby="expertise-h2">
          <h2 id="expertise-h2" className="text-2xl">
            Areas of expertise
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {person.expertise.map((item) => (
              <li
                key={item}
                className="rounded-full bg-brand-50 px-4 py-2 font-semibold text-brand-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
        {person.writing && person.writing.length > 0 && (
          <section aria-labelledby="writing-h2">
            <h2 id="writing-h2" className="text-2xl">
              Talks and articles
            </h2>
            <ul className="mt-4 space-y-2">
              {person.writing.map((item) => (
                <li key={item.href}>
                  <Link
                    href={L(item.href)}
                    className="font-semibold text-brand-700 underline underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Explore country={country} current="leadership" />
    </>
  );
}
