import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import { COMPANY } from '@/lib/site/company-facts';
import { COUNTRIES, COUNTRY_CODES, countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

/** Short names that fit one line. The full wording is in each country's privacy policy. */
const LAW: Record<CountryCode, string> = {
  us: 'CCPA/CPRA and state laws',
  uk: 'UK GDPR and DPA 2018',
  au: 'Privacy Act 1988',
  in: 'DPDP Act, 2023',
};

const currencyName = new Intl.DisplayNames(['en'], { type: 'currency' });

/** The four country sites as matching cards, with the visitor's own one marked. */
export function CountryCards({ country }: { country: CountryCode }) {
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {COUNTRY_CODES.map((code) => {
          const info = COUNTRIES[code];
          const here = code === country;
          const office = COMPANY.offices.find((o) => o.country === code);
          const rows = [
            { term: 'Currency', value: `${currencyName.of(info.currency)} (${info.currency})` },
            {
              term: 'Language',
              value: info.spelling === 'us' ? 'American English' : 'British English',
            },
            { term: 'Privacy law', value: LAW[code] },
            ...(office ? [{ term: 'Office', value: office.address.join(', ') }] : []),
          ];
          return (
            <li
              key={code}
              className={`flex flex-col rounded-2xl border bg-white p-6 ${
                here ? 'border-brand-600 ring-1 ring-brand-600' : 'border-line'
              }`}
            >
              <div className="flex min-h-8 items-center justify-between gap-3">
                <CountryFlag code={code} className="!h-8 !w-12 !rounded-md" />
                {here && (
                  <p className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
                    You are here
                  </p>
                )}
              </div>
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-ink-950">{info.name}</h3>
              <dl className="mb-5 mt-4 space-y-3 border-t border-line pt-4">
                {rows.map((row) => (
                  <div key={row.term}>
                    <dt className="text-sm text-ink-500">{row.term}</dt>
                    <dd className="font-bold leading-snug text-ink-950">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={countryPath(code, COMPANY_PAGES.contact.path)}
                hrefLang={info.hreflang}
                className="group mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-line pt-3 font-bold text-brand-700 hover:underline"
              >
                <span>
                  Contact details<span className="sr-only"> for {info.name}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-ink-700">
        Somewhere else?{' '}
        <Link
          href={localHref(country, COMPANY_PAGES.contact.path)}
          className="font-bold text-brand-700 underline underline-offset-4"
        >
          Write to us
        </Link>{' '}
        and tell us where your business is.
      </p>
    </>
  );
}
