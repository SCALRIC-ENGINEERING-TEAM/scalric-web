import Image from 'next/image';
import { INDUSTRIES, type Industry } from '@/lib/site/catalog';

/**
 * The app screen for a product, rendered by scripts/product-screens. Decorative: the product
 * name sits beside it as text. The people and figures shown are illustrative.
 */
export function ProductPreview({ slug, industry }: { slug: string; industry: Industry['icon'] }) {
  const folder = INDUSTRIES.find((i) => i.icon === industry)!.slug;

  return (
    <Image
      src={`/images/products/${folder}/${slug}.webp`}
      alt=""
      width={768}
      height={480}
      sizes="256px"
      className="h-full w-full object-cover object-top"
    />
  );
}
