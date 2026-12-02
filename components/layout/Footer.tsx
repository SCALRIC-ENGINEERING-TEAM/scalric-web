import Link from 'next/link';
import { COUNTRIES, COUNTRY_CODES, countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { SITE } from '@/lib/site/config';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/lib/site/navigation';
import { GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from '@/components/ui/SocialIcons';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';

const SOCIALS = [
  { label: 'Scalric on LinkedIn', href: SITE.social.linkedin, Icon: LinkedInIcon },
  { label: 'Scalric on YouTube', href: SITE.social.youtube, Icon: YouTubeIcon },
  { label: 'Scalric on X', href: SITE.social.x, Icon: XIcon },
  { label: 'Scalric on GitHub', href: SITE.social.github, Icon: GitHubIcon },
];

/**
 * Identical on every page: real links in the HTML, 5 link columns, newsletter,
 * country list, compliance note and legal row. Server component (no JS needed to read it).
 */
export function Footer({ country }: { country: CountryCode }) {
  const L = (href: string) => localHref(country, href);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-white" aria-label="Site footer">
      <div className="mx-auto w-full max-w-[90rem] px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,15rem)_1fr_minmax(0,17rem)]">
          <div>
            <Logo country={country} tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              SaaS and AI-native software for clinics, studios, hotels, trades and restaurants in the United States,
              United Kingdom and Australia.
            </p>
            <ul className="mt-5 flex gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                  >
                    <Icon className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-bold text-white">{col.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={L(l.href)} className="text-sm text-white/70 hover:text-white hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div>
            <h2 className="text-sm font-bold text-white">Stay updated</h2>
            <p className="mb-4 mt-4 text-sm leading-relaxed text-white/70">
              Product updates, guides and industry benchmarks from Scalric. No spam. Unsubscribe any time.
            </p>
            <NewsletterForm country={country} />
            <p className="mt-3 text-xs text-white/50">
              By subscribing you agree to our{' '}
              <Link href={L('/legal/privacy/')} className="underline hover:text-white">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1.5">
            <p>
              © {year} {SITE.name}. All rights reserved.
            </p>
            <p className="text-xs text-white/45">{COUNTRIES[country].complianceLabel}. Compliance claims are confirmed per product.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <ul className="flex items-center gap-3" aria-label="Country sites">
              {COUNTRY_CODES.map((code) => (
                <li key={code}>
                  <Link
                    href={countryPath(code, '/')}
                    hrefLang={COUNTRIES[code].hreflang}
                    aria-current={code === country ? 'true' : undefined}
                    className={`rounded px-1.5 py-0.5 hover:text-white ${code === country ? 'bg-white/15 font-semibold text-white' : ''}`}
                  >
                    {code.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={L(l.href)} className="hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
