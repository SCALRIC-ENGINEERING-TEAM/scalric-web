import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { COUNTRIES, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { SITE } from '@/lib/site/config';
import { FINAL_CTA } from '@/lib/site/home-content';
import { CTA, FOOTER_COLUMNS, LEGAL_LINKS } from '@/lib/site/navigation';
import { LinkButton } from '@/components/ui/LinkButton';
import { GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from '@/components/ui/SocialIcons';
import { CountrySwitcher } from './CountrySwitcher';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { CookieSettingsLink } from './CookieSettingsLink';

const SOCIALS = [
  { label: 'Scalric on LinkedIn', href: SITE.social.linkedin, Icon: LinkedInIcon },
  { label: 'Scalric on YouTube', href: SITE.social.youtube, Icon: YouTubeIcon },
  { label: 'Scalric on X', href: SITE.social.x, Icon: XIcon },
  { label: 'Scalric on GitHub', href: SITE.social.github, Icon: GitHubIcon },
];

/**
 * Three layers, identical on every page:
 *  1. Closing call to action over the brand imagery (so every page ends with a next step)
 *  2. A rounded panel of real links: 5 link columns, brand + trust notes, newsletter
 *  3. A legal bar: legal links, social icons, a large wordmark, copyright and country switcher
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

        <div className="mx-auto max-w-3xl px-4 pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
          <h2 className="text-3xl font-extrabold !text-white sm:text-5xl">{FINAL_CTA.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            {FINAL_CTA.text}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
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

        <div className="mx-auto w-full max-w-site px-3 sm:px-6 lg:px-8">
          <div className="rounded-t-[1.75rem] bg-white px-6 pb-10 pt-10 text-ink-900 shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.5)] sm:px-10 sm:pt-12 lg:px-14">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,17rem)_1fr]">
              <div>
                <Logo country={country} />
                <p className="mt-4 text-sm font-extrabold text-ink-950">{SITE.tagline}</p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-500">
                  SaaS and AI-native software for clinics, studios, gyms, hotels, trades and
                  restaurants in the United States, United Kingdom, Australia and India.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-bold text-ink-700">
                  <span aria-hidden className="size-1.5 rounded-full bg-saas" />
                  {c.name} site · {c.currency}
                </p>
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
          </div>
        </div>
      </div>

      {/* 3: legal links, socials and a large wordmark */}
      <div className="relative overflow-hidden bg-ink-950">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/70 to-transparent"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-0 h-48 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-brand-600/15 blur-[90px]"
        />

        <div className="relative mx-auto w-full max-w-site px-4 pt-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Legal">
              <ul className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-white/70">
                {LEGAL_LINKS.map((l, i) => (
                  <li key={l.href} className="flex items-center gap-x-2">
                    {l.href === '/legal/cookies/' ? (
                      <CookieSettingsLink
                        label={l.label}
                        className="hover:text-white hover:underline"
                      />
                    ) : (
                      <Link href={L(l.href)} className="hover:text-white hover:underline">
                        {l.label}
                      </Link>
                    )}
                    {i < LEGAL_LINKS.length - 1 && (
                      <span aria-hidden className="text-white/25">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="flex items-center gap-2.5" aria-label="Scalric on social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:border-brand-600 focus-visible:bg-brand-600 focus-visible:text-white"
                  >
                    <Icon className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Large faded wordmark, cropped at the bottom. Decoration only. */}
          <div
            aria-hidden
            className="pointer-events-none mt-8 select-none overflow-hidden text-center"
          >
            <span className="block bg-gradient-to-b from-white/[0.22] via-white/[0.06] to-transparent bg-clip-text font-extrabold leading-[0.8] tracking-[-0.045em] text-transparent [font-size:clamp(4.5rem,21vw,19rem)]">
              Scalric
            </span>
          </div>

          <div className="relative flex flex-col gap-4 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/55">
              © {year} {SITE.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <div id="country-switcher">
                <CountrySwitcher country={country} tone="dark" dropUp />
              </div>
              <a
                href="#main"
                aria-label="Back to top"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ArrowUp aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
