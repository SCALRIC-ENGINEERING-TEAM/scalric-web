import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BENCHMARKS } from '@/lib/site/home-content';

/**
 * Block 9. Sourced industry benchmarks shown in place of customer results until we have
 * real, named case studies. Every number carries its source (Segment 4, rule 9).
 */
export function Benchmarks() {
  return (
    <section aria-labelledby="bench-h2" className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading id="bench-h2" title={BENCHMARKS.heading} intro={BENCHMARKS.note} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {BENCHMARKS.items.map((b) => (
            <li key={b.label} className="rounded-2xl border border-line bg-surface p-7">
              <p className="text-5xl font-extrabold tracking-tight text-brand-600">{b.value}</p>
              <p className="mt-3 text-lg font-semibold leading-snug text-ink-950">{b.label}</p>
              <p className="mt-4 text-sm text-ink-500">
                {b.industry} · Source: {b.source}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
