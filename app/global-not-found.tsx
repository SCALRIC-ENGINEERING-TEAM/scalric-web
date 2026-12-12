import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { NotFoundContent } from '@/components/layout/NotFoundContent';
import { COUNTRIES, DEFAULT_COUNTRY } from '@/lib/countries';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Page not found | Scalric',
  robots: { index: false, follow: true },
};

/** For addresses that match no page at all. Pages that call notFound() use app/[country]/not-found.tsx. */
export default function GlobalNotFound() {
  return (
    <html lang={COUNTRIES[DEFAULT_COUNTRY].locale} className={manrope.variable}>
      <body>
        <Header country={DEFAULT_COUNTRY} />
        <main id="main">
          <NotFoundContent />
        </main>
        <Footer country={DEFAULT_COUNTRY} />
      </body>
    </html>
  );
}
