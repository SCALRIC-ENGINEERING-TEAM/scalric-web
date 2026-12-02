import type { ProductKind } from '@/lib/site/catalog';

/** SaaS (teal) or AI-native (amber). Same badge everywhere. */
export function KindBadge({ kind }: { kind: ProductKind }) {
  const saas = kind === 'saas';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
        saas ? 'bg-saas/12 text-[#116b60]' : 'bg-ai/15 text-[#8a5a00]'
      }`}
    >
      {saas ? 'SaaS' : 'AI-native'}
    </span>
  );
}
