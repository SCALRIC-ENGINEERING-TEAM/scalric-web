import { SectionHeading } from '@/components/ui/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { CONTACT, SITE } from '@/lib/site/config';
import { INDUSTRIES, PRODUCT_COUNT } from '@/lib/site/catalog';
import { FINAL_CTA } from '@/lib/site/home-content';
import { CTA, FOOTER_COLUMNS, LEGAL_LINKS, demoHref } from '@/lib/site/navigation';
import { LinkButton } from '@/components/ui/LinkButton';
import { GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from '@/components/ui/SocialIcons';
import { CountrySwitcher } from './CountrySwitcher';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { RegionNotice } from './RegionNotice';
import { CookieSettingsLink } from './CookieSettingsLink';

const PROOF = [
  {
    value: INDUSTRIES.length,
    label: 'Industries',
    text: 'Clinics, hotels, restaurants and more',
    href: '/industries/',
  },
  {
    value: PRODUCT_COUNT,
    label: 'Products',
    text: 'SaaS and AI-native, one job each',
    href: '/products/',
  },
  {
    value: COUNTRY_CODES.length,
    label: 'Countries',
    text: 'US, UK, Australia and India',
    href: '#country-switcher',
  },
] as const;

const SOCIALS = [
  { label: 'Scalric on LinkedIn', href: SITE.social.linkedin, Icon: LinkedInIcon },
  { label: 'Scalric on YouTube', href: SITE.social.youtube, Icon: YouTubeIcon },
  { label: 'Scalric on X', href: SITE.social.x, Icon: XIcon },
  { label: 'Scalric on GitHub', href: SITE.social.github, Icon: GitHubIcon },
];

/**
 * Two layers, identical on every page:
 *  1. Closing call to action over the brand imagery (so every page ends with a next step)
 *  2. One white box holding everything else: brand and trust notes, 5 link columns, newsletter,
 *     and a last row with the copyright, legal links, socials, region picker and back to top
 * Server component: all links are in the HTML for crawlers.
 */
export function Footer({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  const year = new Date().getFullYear();
  const c = COUNTRIES[country];

  return (
    <footer aria-label="Site footer" className="bg-ink-950 text-white">
      {/* 1 + 2: call to action over imagery, with the link panel rising from the bottom */}
      <div className="relative isolate overflow-hidden">
        <Image
          src="/video/hero-home-poster.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_19_38/0.9)_0%,rgb(17_85_217/0.55)_100%)]"
        />

        {/* Same gutters as the white box below, so the text lines up with the logo */}
        <div className="mx-auto w-full max-w-site px-3 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 px-6 pb-14 pt-16 sm:px-10 sm:pb-16 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:px-14">
            <div>
              <SectionHeading
                align="stack"
                tone="dark"
                eyebrow="Software for service businesses"
                title={FINAL_CTA.title}
                highlight={FINAL_CTA.titleHighlight}
                intro={FINAL_CTA.text}
              />
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <LinkButton href={L(demoHref('footer'))} size="lg" arrow>
                  {CTA.demo.label}
                </LinkButton>
                <LinkButton href={L(CTA.trial.href)} variant="outline-light" size="lg">
                  {CTA.trial.label}
                </LinkButton>
              </div>
              <p className="mt-5 text-sm text-white/70">
                Prefer to talk first?{' '}
                <Link
                  href={L(CTA.expert.href)}
                  className="font-semibold text-white underline underline-offset-2"
                >
                  Talk to an expert
                </Link>
              </p>
            </div>

            <ul className="border-t border-white/25">
              {PROOF.map((p) => (
                <li key={p.label} className="border-b border-white/25">
                  <Link
                    href={p.href.startsWith('#') ? p.href : L(p.href)}
                    className="group flex items-center gap-6 py-5 transition-colors hover:bg-white/5"
                  >
                    <span className="w-16 shrink-0 text-4xl font-bold tabular-nums leading-none text-white">
                      {p.value}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold text-white">{p.label}</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-white/80">{p.text}</span>
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-5 shrink-0 text-white/80 transition-transform group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white text-ink-900">
        <div className="mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16 lg:py-16">
            <div>
              <Logo country={country} />
              <p className="mt-4 text-base font-bold text-ink-950">{SITE.tagline}</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-700">
                SaaS and AI-native software for clinics, studios, gyms, hotels, trades and
                restaurants in the United States, United Kingdom, Australia and India.
              </p>
              <ul className="mt-6 flex items-center gap-5" aria-label="Scalric on social media">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-lg border border-line text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600 focus-visible:text-brand-600"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-700">
                Write to us at{' '}
                <a
                  href={`mailto:${CONTACT.general}`}
                  className="font-semibold text-brand-700 hover:underline"
                >
                  {CONTACT.general}
                </a>
              </p>
              <RegionNotice country={country} />
            </div>

            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5"
            >
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="text-base font-bold !text-ink-950">{col.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link
                          href={L(l.href)}
                          className="text-[0.9375rem] leading-snug text-ink-700 transition-colors hover:text-brand-700 hover:underline"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="grid gap-6 border-t border-line py-8 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center">
            <div>
              <h3 className="text-base font-bold !text-ink-950">
                Product updates, guides and industry benchmarks
              </h3>
              <p className="mt-1 text-sm text-ink-700">
                One short email when we have something worth reading. Unsubscribe any time.{' '}
                <Link href={L('/legal/privacy/')} className="underline hover:text-brand-700">
                  Privacy policy
                </Link>
              </p>
            </div>
            <div
              id="newsletter"
              className="scroll-mt-28 [&_div.flex]:border [&_div.flex]:border-line"
            >
              <NewsletterForm country={country} />
            </div>
          </div>

          <p className="border-t border-line py-5 text-xs leading-relaxed text-ink-500">
            {c.complianceLabel}. Compliance claims are confirmed per product.{' '}
            <Link href={L('/company/trust/')} className="font-semibold text-brand-700 underline">
              Trust and security
            </Link>
          </p>

          <div className="flex flex-col gap-5 border-t border-line py-6 text-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6">
              <p className="text-ink-500">
                © {year} {SITE.name}. All rights reserved.
              </p>
              <nav aria-label="Legal">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-ink-950">
                  {LEGAL_LINKS.map((l) => (
                    <li key={l.href}>
                      {l.href === '/legal/cookies/' ? (
                        <CookieSettingsLink
                          label={l.label}
                          className="transition-colors hover:text-brand-600 hover:underline"
                        />
                      ) : (
                        <Link
                          href={L(l.href)}
                          className="transition-colors hover:text-brand-600 hover:underline"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div id="country-switcher">
                <CountrySwitcher country={country} tone="plain" dropUp />
              </div>
              <a
                href="#main"
                className="inline-flex items-center gap-1.5 font-medium text-ink-950 transition-colors hover:text-brand-600"
              >
                Back to top <ArrowUp aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
