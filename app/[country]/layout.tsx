import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { COUNTRIES, COUNTRY_CODES, isCountryCode } from '@/lib/countries';
import { SITE } from '@/lib/site/config';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { TagManager } from '@/components/layout/TagManager';
import { HideOnLanding } from '@/components/layout/HideOnLanding';
import { CONSENT_BOOTSTRAP } from '@/lib/consent/consent';
import '../globals.css';

// Self-hosted at build time by next/font: no render-blocking request, no layout shift.
const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
});

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_CODES.map((country) => ({ country }));

export const viewport: Viewport = { themeColor: '#14213d', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  icons: { icon: '/brand/favicon-64.png', apple: '/brand/favicon-192.png' },
};

export default async function CountryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();

  return (
    <html lang={COUNTRIES[country].locale} className={manrope.variable}>
      <body>
        {/* Consent Mode v2: everything non-essential is denied before any tag can load. */}
        <Script
          id="consent-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: CONSENT_BOOTSTRAP }}
        />
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-white px-4 py-2 font-semibold text-brand-700 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <HideOnLanding>
          <AnnouncementBar country={country} />
          <Header country={country} />
        </HideOnLanding>
        <main id="main">{children}</main>
        <HideOnLanding>
          <Footer country={country} />
        </HideOnLanding>
        <CookieConsent country={country} />
        <TagManager />
      </body>
    </html>
  );
}
