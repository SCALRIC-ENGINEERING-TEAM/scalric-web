import { Plug, Rocket, Settings2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { HOW_IT_WORKS } from '@/lib/site/home-content';

const ICONS = { plug: Plug, settings: Settings2, rocket: Rocket } as const;

/** Block 7. Three short steps with icons. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-h2" className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading id="how-h2" title={HOW_IT_WORKS.heading} align="center" />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {HOW_IT_WORKS.steps.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="relative text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon aria-hidden className="size-7" strokeWidth={1.75} />
                </span>
                <p className="mt-5 text-sm font-bold text-brand-600">Step {i + 1}</p>
                <h3 className="mt-1 text-xl">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-ink-500">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
