import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'outline' | 'outline-brand' | 'light' | 'outline-light' | 'text';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white shadow-[0_1px_2px_rgb(17_85_217/0.35)] hover:bg-brand-700 active:bg-brand-700/90',
  'outline-brand':
    'border border-brand-600/40 bg-white text-brand-700 hover:border-brand-600 hover:bg-brand-50',
  outline: 'border border-ink-900 text-ink-950 bg-white hover:bg-surface',
  light: 'bg-white text-ink-950 hover:bg-brand-50',
  'outline-light': 'border border-white/60 text-white hover:bg-white/10',
  text: 'text-brand-600 hover:text-brand-700 px-0',
};
const SIZES: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-12 px-6 text-base',
};

interface Props extends Omit<ComponentProps<typeof Link>, 'className'> {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
}

/** Real <a href> via next/link: crawlers can follow every CTA. */
export function LinkButton({
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  children,
  ...rest
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors duration-150';
  const sizing = variant === 'text' ? '' : SIZES[size];
  return (
    <Link className={`${base} ${VARIANTS[variant]} ${sizing} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4" />}
    </Link>
  );
}
