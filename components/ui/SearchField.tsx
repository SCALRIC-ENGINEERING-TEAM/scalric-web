import { Search } from 'lucide-react';

interface Props {
  action: string;
  id: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
  /** Shows the word "Search" on the button instead of only the icon. */
  withText?: boolean;
  className?: string;
  /** Makes the field controlled, for live search. The form still works as a plain GET without scripts. */
  value?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

/**
 * One search box for the whole site: a single outline that follows the whole field when it has
 * focus, an input with no browser styling of its own, and a button of the same height.
 */
export function SearchField({
  action,
  id,
  label,
  placeholder = 'Search guides and terms',
  defaultValue,
  withText = false,
  className = '',
  value,
  onValueChange,
  onSubmit,
}: Props) {
  return (
    <form action={action} role="search" onSubmit={onSubmit} className={`max-w-md ${className}`}>
      <div className="flex h-12 overflow-hidden rounded-lg border border-line bg-white transition-shadow focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/25">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <input
          id={id}
          name="q"
          type="search"
          {...(value === undefined ? { defaultValue } : { value })}
          onChange={onValueChange ? (e) => onValueChange(e.target.value) : undefined}
          autoComplete="off"
          enterKeyHint="search"
          maxLength={80}
          placeholder={placeholder}
          className="min-w-0 flex-1 appearance-none bg-transparent px-4 text-ink-950 outline-none placeholder:text-ink-500 [&::-webkit-search-cancel-button]:appearance-none"
        />
        <button
          type="submit"
          aria-label={withText ? undefined : 'Search'}
          className={`flex shrink-0 items-center justify-center gap-2 bg-brand-600 font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${withText ? 'px-5' : 'w-12'}`}
        >
          <Search aria-hidden className="size-5" />
          {withText && 'Search'}
        </button>
      </div>
    </form>
  );
}
