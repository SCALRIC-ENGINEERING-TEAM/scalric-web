import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { SITE } from '@/lib/site/config';
import { INDUSTRIES, PRODUCT_COUNT } from '@/lib/site/catalog';
import { FINAL_CTA } from '@/lib/site/home-content';
import { CTA, FOOTER_COLUMNS, LEGAL_LINKS } from '@/lib/site/navigation';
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
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-100">
                Software for service businesses
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold !text-white sm:text-5xl">
                {FINAL_CTA.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {FINAL_CTA.text}
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <LinkButton href={L(CTA.demo.href)} size="lg" arrow>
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

            <ul className="grid gap-3.5">
              {PROOF.map((p) => (
                <li key={p.label}>
                  <Link
                    href={p.href.startsWith('#') ? p.href : L(p.href)}
                    className="group flex min-h-[5.25rem] items-center gap-5 rounded-2xl border border-white/20 bg-white/[0.12] px-5 py-4 backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/[0.18]"
                  >
                    <span className="w-14 shrink-0 border-r border-white/20 pr-4 text-right text-3xl font-extrabold tabular-nums leading-none text-white">
                      {p.value}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-bold text-white">{p.label}</span>
                      <span className="mt-0.5 block text-sm text-white/75">{p.text}</span>
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-white group-hover:text-brand-700">
                      <ArrowRight aria-hidden className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-site px-3 sm:px-6 lg:px-8">
          <div className="rounded-t-[1.75rem] bg-white px-6 pb-8 pt-10 text-ink-900 shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.5)] sm:px-10 sm:pt-12 lg:px-14">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,17rem)_1fr]">
              <div>
                <Logo country={country} />
                <p className="mt-4 text-base font-extrabold text-ink-950">{SITE.tagline}</p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-500">
                  SaaS and AI-native software for clinics, studios, gyms, hotels, trades and
                  restaurants in the United States, United Kingdom, Australia and India.
                </p>
                <RegionNotice country={country} />
                <p className="mt-3 text-xs leading-relaxed text-ink-500">
                  {c.complianceLabel}. Compliance claims are confirmed per product.{' '}
                  <Link
                    href={L('/company/trust-security/')}
                    className="font-semibold text-brand-700 underline"
                  >
                    Trust and security
                  </Link>
                </p>
              </div>

              <nav
                aria-label="Footer"
                className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 xl:grid-cols-5"
              >
                {FOOTER_COLUMNS.map((col) => (
                  <div key={col.title}>
                    <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em] !text-ink-950">
                      {col.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {col.links.map((l) => (
                        <li key={l.href + l.label}>
                          <Link
                            href={L(l.href)}
                            className="text-[0.82rem] leading-snug text-ink-500 hover:text-brand-700 hover:underline"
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

            <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center">
              <div>
                <h3 className="text-base font-extrabold !text-ink-950">
                  Product updates, guides and industry benchmarks
                </h3>
                <p className="mt-1 text-sm text-ink-500">
                  One short email when we have something worth reading. Unsubscribe any time.{' '}
                  <Link href={L('/legal/privacy/')} className="underline hover:text-brand-700">
                    Privacy policy
                  </Link>
                </p>
              </div>
              <div className="[&_div.flex]:border [&_div.flex]:border-line">
                <NewsletterForm country={country} />
              </div>
            </div>

            {/* Bottom row of the box: copyright and legal links, socials, region, back to top */}
            <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 text-sm lg:flex-row lg:items-center lg:justify-between">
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

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <ul className="flex items-center gap-4" aria-label="Scalric on social media">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer me"
                        aria-label={label}
                        className="block text-ink-950 transition-colors hover:text-brand-600 focus-visible:text-brand-600"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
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
      </div>
    </footer>
  );
}
