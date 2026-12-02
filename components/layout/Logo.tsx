import Image from 'next/image';
import Link from 'next/link';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

export function Logo({
  country,
  tone = 'dark',
  priority = false,
}: {
  country: CountryCode;
  tone?: 'dark' | 'light';
  priority?: boolean;
}) {
  return (
    <Link
      href={localHref(country, '/')}
      aria-label="Scalric home"
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src={
          tone === 'light'
            ? '/brand/scalric-wordmark-white.webp'
            : '/brand/scalric-wordmark-blue.webp'
        }
        alt="Scalric"
        width={300}
        height={75}
        priority={priority}
        className="h-8 w-auto"
      />
    </Link>
  );
}
