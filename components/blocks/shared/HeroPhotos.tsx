import Image from 'next/image';

export interface HeroPhoto {
  src: string;
  alt: string;
}

/** Three real photographs and a strip of short facts, shown beside a page's heading. */
export function HeroPhotos({
  photos,
  facts,
}: {
  photos: readonly [HeroPhoto, HeroPhoto, HeroPhoto];
  facts: readonly [string, string, string];
}) {
  const [main, top, bottom] = photos;
  return (
    <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] grid-rows-[repeat(2,minmax(0,1fr))_auto] gap-3 sm:gap-4">
      <div className="relative row-span-2 h-56 overflow-hidden rounded-2xl border border-line bg-brand-50 lg:h-64">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          priority
          sizes="(min-width: 1024px) 320px, 60vw"
          className="object-cover"
        />
      </div>
      {[top, bottom].map((photo) => (
        <div
          key={photo.src}
          className="relative overflow-hidden rounded-2xl border border-line bg-brand-50"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 220px, 40vw"
            className="object-cover"
          />
        </div>
      ))}
      <ul className="col-span-2 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white text-center text-sm font-bold text-ink-950">
        {facts.map((fact) => (
          <li key={fact} className="px-2 py-3">
            {fact}
          </li>
        ))}
      </ul>
    </div>
  );
}
