import type { CountryCode } from '@/lib/countries';
import { openRoles, type Role } from '@/lib/site/company-facts';

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL?.replace(/\/$/, '');

interface ApiRole extends Omit<Role, 'salary' | 'datePosted'> {
  salary: Role['salary'] | null;
  datePosted: string | null;
}

const toRole = (r: ApiRole): Role => ({
  ...r,
  salary: r.salary ?? undefined,
  niceToHave: r.niceToHave?.length ? r.niceToHave : undefined,
  benefits: r.benefits?.length ? r.benefits : undefined,
  datePosted: r.datePosted ?? new Date().toISOString().slice(0, 10),
});

/**
 * Roles open today for one country site, from the admin through scalric-api. Refreshed hourly.
 * If the API is not set or cannot be reached, the page shows no roles rather than guessing.
 */
export async function getOpenRoles(country: CountryCode): Promise<Role[]> {
  if (!API_URL) return openRoles(country);
  try {
    const res = await fetch(`${API_URL}/public/jobs?country=${country}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: ApiRole[] };
    return (data.items ?? []).map(toRole);
  } catch {
    return [];
  }
}
