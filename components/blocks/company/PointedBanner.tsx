import Link from 'next/link';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import { underlineLink } from '@/components/blocks/company/ProgressColumns';
import { SectionHeading } from '@/components/ui/SectionHeading';

/** Words on the left, a pointed grid with one large symbol on the right. */
export function PointedBanner({
  id,
  eyebrow,
  title,
  highlight,
  intro,
  Icon,
  link,
}: {
  /** Id for the heading. The grid pattern borrows it too. */
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  Icon: LucideIcon;
  /** Already localised. */
  link?: { label: string; href: string };
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
      <div className="p-6 sm:p-10">
        <SectionHeading
          id={id}
          align="stack"
          size="md"
          eyebrow={eyebrow}
          title={title}
          highlight={highlight}
          intro={intro}
        />
        {link && (
          <Link href={link.href} className={`${underlineLink} mt-4`}>
            {link.label}
            <ChevronRight aria-hidden className="size-4 text-brand-600" />
          </Link>
        )}
      </div>

      <div
        aria-hidden
        className="flex items-center justify-center border-t border-line bg-surface p-8 lg:border-l lg:border-t-0"
      >
        <div className="grid size-28 place-items-center rounded-2xl border border-line bg-white text-brand-600 lg:size-32">
          <Icon className="size-12 lg:size-14" strokeWidth={1.25} />
        </div>
      </div>
    </div>
  );
}
