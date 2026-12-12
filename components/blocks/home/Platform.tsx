import { SectionHeading } from '@/components/ui/SectionHeading';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { PLATFORM } from '@/lib/site/home-content';

/** Block 8. Scalric Core: three stacked layers that show why adding a product is easy. */
export function Platform() {
  const last = PLATFORM.layers.length - 1;
  return (
    <section
      aria-labelledby="platform-h2"
      className="relative isolate overflow-hidden py-8 lg:py-10"
    >
      <Image
        src="/images/platform-core.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a3a9c]/95 via-[#0f56d6]/80 to-[#1b6ff0]/45"
      />

      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="platform-h2"
            align="stack"
            size="md"
            tone="dark"
            eyebrow="One platform"
            title="One platform"
            highlight="underneath everything"
            intro={PLATFORM.intro}
          />
        </div>

        <ol className="relative space-y-2.5" aria-label="How the layers stack">
          <span aria-hidden className="absolute bottom-8 left-[2.125rem] top-8 w-px bg-white/40" />
          {PLATFORM.layers.map((l, i) => (
            <li
              key={l.title}
              className={`relative flex items-center gap-4 rounded-xl px-4 py-3.5 shadow-[0_18px_40px_-20px_rgb(5_20_60/0.7)] ${
                i === last ? 'bg-white ring-2 ring-white' : 'bg-white/95'
              }`}
            >
              <span
                aria-hidden
                className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                  i === last ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'
                }`}
              >
                {PLATFORM.layers.length - i}
              </span>
              <div>
                <h3 className="text-base sm:text-lg">{l.title}</h3>
                <p className="mt-0.5 text-sm leading-snug text-ink-700 sm:text-[0.95rem]">
                  {l.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
