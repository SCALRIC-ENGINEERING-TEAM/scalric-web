import { notFound, permanentRedirect } from 'next/navigation';
import { isCountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';

type Props = { params: Promise<{ country: string }> };

/** Case studies live in one place, under Services. This address only points there. */
export default async function InsightsCaseStudiesRedirect({ params }: Props) {
  const { country } = await params;
  if (!isCountryCode(country)) notFound();
  permanentRedirect(localHref(country, '/services/case-studies/'));
}
