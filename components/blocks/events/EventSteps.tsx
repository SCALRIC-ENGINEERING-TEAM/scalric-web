import { BellRing, MessagesSquare, MonitorPlay, UserPlus, type LucideIcon } from 'lucide-react';
import type { Step } from '@/lib/site/company-content';

const ICONS: LucideIcon[] = [UserPlus, BellRing, MessagesSquare, MonitorPlay];

/** Four steps in one row, each under a rule that fills in as the steps go on. Stacks on phones. */
export function EventSteps({
  steps,
  icons = ICONS,
}: {
  steps: readonly Step[];
  icons?: readonly LucideIcon[];
}) {
  return (
    <ol
      className={`grid gap-x-8 gap-y-8 sm:grid-cols-2 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}
    >
      {steps.map((step, i) => {
        const Icon = icons[i % icons.length]!;
        return (
          <li key={step.title}>
            <div aria-hidden className="h-1 rounded-full bg-line">
              <div
                className="h-full rounded-full bg-brand-600"
                style={{ width: `${((i + 1) / steps.length) * 100}%` }}
              />
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700"
              >
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              <span aria-hidden className="text-4xl font-extrabold tabular-nums text-brand-600/20">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-ink-950">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-700">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
