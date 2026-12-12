'use client';

import { useState } from 'react';
import { ProductPreview } from '@/components/ui/ProductPreview';
import { INDUSTRIES } from '@/lib/site/catalog';

/** "See it first": a look at the screens a walkthrough covers, by industry. */
export function ProductPeek({ initial = INDUSTRIES[0]!.slug }: { initial?: string }) {
  const [slug, setSlug] = useState(initial);
  const industry = INDUSTRIES.find((i) => i.slug === slug) ?? INDUSTRIES[0]!;
  const shown = [
    ...industry.products.filter((p) => p.kind === 'saas').slice(0, 2),
    ...industry.products.filter((p) => p.kind === 'ai_native').slice(0, 2),
  ];

  return (
    <div>
      <div role="group" aria-label="Choose an industry to preview" className="flex flex-wrap gap-2">
        {INDUSTRIES.map((i) => {
          const on = i.slug === industry.slug;
          return (
            <button
              key={i.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setSlug(i.slug)}
              className={`min-h-11 rounded-lg border px-3.5 text-sm font-bold transition-colors ${
                on
                  ? 'border-brand-600 bg-brand-50 text-brand-700'
                  : 'border-line bg-white text-ink-700 hover:border-brand-600'
              }`}
            >
              {i.shortName}
            </button>
          );
        })}
      </div>
      <ul aria-live="polite" className="mt-4 grid gap-4 sm:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="aspect-[16/10] overflow-hidden border-b border-line">
              <ProductPreview slug={p.slug} industry={industry.icon} />
            </div>
            <div className="p-4">
              <p className="font-extrabold text-ink-950">{p.name}</p>
              <p className="mt-1 text-sm leading-snug text-ink-700">{p.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-700">
        Product screens shown with illustrative names and figures.
      </p>
    </div>
  );
}
