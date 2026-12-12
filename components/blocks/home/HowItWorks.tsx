import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { HOW_IT_WORKS } from '@/lib/site/home-content';
import { localHref } from '@/lib/countries/href';
import { CTA, demoHref } from '@/lib/site/navigation';
import type { CountryCode } from '@/lib/countries';

/** Where each step sits on the curve, as a share of the picture's width and height. */
const POSITIONS = [
  { x: '31.7%', y: '71.4%' },
  { x: '58.3%', y: '54.3%' },
  { x: '75%', y: '15.7%' },
] as const;

/**
 * Block 7. Three steps along a curved path that climbs from left to right.
 * On large screens the steps sit on the curve; on small screens the same list becomes a simple
 * vertical timeline. The text exists once in the HTML, so search engines read it once.
 */
export function HowItWorks({ country }: { country: CountryCode }) {
  return (
    <section
      aria-labelledby="how-h2"
      className="relative isolate overflow-hidden bg-white py-12 lg:py-16"
    >
      <SectionWash />
      <Container>
        <div className="relative lg:aspect-[1200/700]">
          {/* The path. Large screens only; its points match POSITIONS. */}
          <svg
            aria-hidden
            focusable="false"
            viewBox="0 0 1200 700"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <defs>
              <filter id="how-glow" x="-10%" y="-30%" width="120%" height="160%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>
            <path
              d="M0,400 C190,400 220,500 380,500 C540,500 540,380 700,380 C830,380 770,110 900,110"
              fill="none"
              stroke="#f5a524"
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.5"
              filter="url(#how-glow)"
            />
            <path
              d="M0,400 C190,400 220,500 380,500 C540,500 540,380 700,380 C830,380 770,110 900,110"
              fill="none"
              stroke="#f5a524"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Soft disc behind the last step, as on the older site. */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[70%] top-0 hidden aspect-square w-[30%] rounded-full bg-brand-50 lg:block"
          />

          <div className="relative max-w-xl lg:absolute lg:left-0 lg:top-0">
            <SectionHeading
              id="how-h2"
              align="stack"
              eyebrow={HOW_IT_WORKS.eyebrow}
              title="From first conversation"
              highlight="to your first booking"
              intro={HOW_IT_WORKS.intro}
            />
            <div className="mt-8">
              <LinkButton href={localHref(country, demoHref('how-it-works'))} size="lg" arrow>
                {CTA.demo.label}
              </LinkButton>
            </div>
          </div>

          <ol className="relative mt-14 space-y-10 border-l-2 border-amber-300 pl-8 lg:static lg:mt-0 lg:space-y-0 lg:border-0 lg:pl-0">
            {HOW_IT_WORKS.steps.map((step, i) => (
              <li
                key={step.title}
                style={{ '--x': POSITIONS[i]?.x, '--y': POSITIONS[i]?.y } as React.CSSProperties}
                className="relative lg:absolute lg:left-[var(--x)] lg:top-[var(--y)]"
              >
                <span
                  aria-hidden
                  className="absolute -left-[2.9rem] top-1 grid size-9 place-items-center rounded-full bg-white shadow-[0_4px_14px_rgb(20_33_61/0.18)] lg:-left-0 lg:top-0 lg:size-12 lg:-translate-x-1/2 lg:-translate-y-1/2"
                >
                  <span className="size-3.5 rounded-full bg-brand-600 lg:size-4" />
                </span>
                <div className="relative lg:-translate-x-5 lg:pt-8 lg:w-[20rem] lg:[li:last-child_&]:w-[16.5rem]">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-2 left-0 -z-0 select-none text-8xl font-extrabold leading-none text-brand-600/10 lg:-top-4 lg:text-9xl"
                  >
                    {i + 1}
                  </span>
                  <h3 className="relative text-xl leading-snug sm:text-2xl">{step.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-ink-700">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
