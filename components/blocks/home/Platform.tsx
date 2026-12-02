import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PLATFORM } from '@/lib/site/home-content';

/** Block 8. Scalric Core: three stacked layers that show why adding a product is easy. */
export function Platform() {
  return (
    <section aria-labelledby="platform-h2" className="bg-surface py-20 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <SectionHeading
          id="platform-h2"
          eyebrow="One platform"
          title={PLATFORM.heading}
          intro={PLATFORM.intro}
        />
        <ol className="space-y-3" aria-label="How the layers stack">
          {PLATFORM.layers.map((l, i) => (
            <li
              key={l.title}
              className={`rounded-xl border p-5 ${
                i === PLATFORM.layers.length - 1
                  ? 'border-ink-900 bg-ink-900 text-white'
                  : i === 0
                    ? 'border-brand-600/30 bg-white'
                    : 'border-line bg-white'
              }`}
            >
              <h3 className={`text-lg ${i === PLATFORM.layers.length - 1 ? '!text-white' : ''}`}>
                {l.title}
              </h3>
              <p
                className={`mt-1 text-[0.95rem] ${i === PLATFORM.layers.length - 1 ? 'text-white/75' : 'text-ink-500'}`}
              >
                {l.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
