import Link from 'next/link';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

/** Thin top bar (CNCF pattern). Scrolls away; the header below it stays sticky. */
export function AnnouncementBar({ country }: { country: CountryCode }) {
  return (
    <div className="bg-brand-600 px-4 py-2.5 text-center text-sm font-medium text-white">
      Meet AI Scribe: finish clinical notes in the room, not after hours.{' '}
      <Link
        href={localHref(country, '/products/healthcare-medical/ai-scribe/')}
        className="font-bold underline underline-offset-2 hover:text-brand-100"
      >
        EXPLORE AI SCRIBE
      </Link>
    </div>
  );
}
