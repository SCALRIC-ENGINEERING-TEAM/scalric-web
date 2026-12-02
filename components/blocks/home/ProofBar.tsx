import { Globe, Layers, LayoutGrid, Store } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { INDUSTRIES, PRODUCT_COUNT, VERTICAL_COUNT } from '@/lib/site/catalog';

/**
 * Block 2. Only numbers that are true today (catalogue counts). Customer logos and
 * customer numbers stay hidden until we have real ones (Segment 4: "only real numbers").
 */
export function ProofBar() {
  const stats = [
    { icon: Layers, value: INDUSTRIES.length, label: 'Industries' },
    { icon: LayoutGrid, value: PRODUCT_COUNT, label: 'Products' },
    { icon: Store, value: VERTICAL_COUNT, label: 'Business types' },
    { icon: Globe, value: 3, label: 'Countries (US, UK, AU)' },
  ];
  return (
    <section aria-label="Scalric at a glance" className="border-b border-line bg-white">
      <Container>
        <dl className="grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4 lg:justify-center">
              <Icon aria-hidden strokeWidth={1.5} className="size-9 shrink-0 text-brand-600" />
              <div>
                <dd className="text-3xl font-extrabold leading-none text-ink-950">{value}</dd>
                <dt className="mt-1 text-sm font-medium text-ink-500">{label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
