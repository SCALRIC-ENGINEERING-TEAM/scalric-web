import Image from 'next/image';
import Link from 'next/link';
import { LinkedInIcon } from '@/components/ui/SocialIcons';
import { COMPANY_PAGES } from '@/lib/site/company-content';
import type { Person } from '@/lib/site/company-facts';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';

export const personPath = (person: Person) => `${COMPANY_PAGES.leadership.path}${person.slug}/`;

/** One card style for leaders and advisers: same 4:5 crop, name, role, two sentences, LinkedIn. */
export function PeopleGrid({ country, people }: { country: CountryCode; people: Person[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((p) => (
        <li
          key={p.slug}
          className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card transition-colors hover:border-brand-600"
        >
          <span className="relative block aspect-[4/5] bg-surface">
            <Image
              src={p.photo}
              alt={`${p.name}, ${p.role} at Scalric`}
              fill
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </span>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-semibold leading-snug text-ink-950">
              <Link
                href={localHref(country, personPath(p))}
                className="after:absolute after:inset-0 group-hover:text-brand-700"
              >
                {p.name}
              </Link>
            </h3>
            <p className="text-base text-ink-500">{p.role}</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700">{p.summary}</p>
            <div className="mt-auto pt-4">
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} on LinkedIn`}
                className="relative z-10 grid size-11 place-items-center rounded-full bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white"
              >
                <LinkedInIcon className="size-5" />
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
