import type { ComponentPropsWithoutRef, ElementType } from 'react';

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** 1280px max width, 16px mobile gutter. Every section uses this, so alignment never drifts. */
export function Container<T extends ElementType = 'div'>({
  as,
  className = '',
  ...rest
}: Props<T>) {
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag className={`mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8 ${className}`} {...rest} />
  );
}
