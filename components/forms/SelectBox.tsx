'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
  /** An icon or flag shown beside the label. */
  visual: React.ReactNode;
}

/**
 * The site's dropdown: a select-only combobox, so each choice can carry a picture and a line of help.
 * Focus stays on the button; arrows, Home, End, Enter, Escape, Tab and first letters work.
 */
export function SelectBox({
  id,
  name,
  labelId,
  options,
  value,
  onChange,
  placeholder,
  placeholderVisual,
  invalid = false,
  describedBy,
  required = false,
}: {
  id: string;
  name: string;
  labelId: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  placeholderVisual: React.ReactNode;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const selected = options.findIndex((o) => o.value === value);
  const current = options[selected];
  const last = options.length - 1;

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = (index = Math.max(selected, 0)) => {
    setActive(index);
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const { key } = event;
    if (key === 'Tab') {
      if (open) choose(active);
      return;
    }
    if (key === 'Escape') {
      if (open) event.preventDefault();
      return setOpen(false);
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      return open ? choose(active) : show();
    }
    const moves: Record<string, number> = {
      ArrowDown: open ? Math.min(active + 1, last) : Math.max(selected, 0),
      ArrowUp: open ? Math.max(active - 1, 0) : Math.max(selected, 0),
      Home: 0,
      End: last,
    };
    let next = moves[key];
    if (next === undefined && key.length === 1) {
      const from = open ? active : selected;
      const matches = options
        .map((option, i) => ({ option, i }))
        .filter(({ option }) => option.label.toLowerCase().startsWith(key.toLowerCase()));
      next = (matches.find(({ i }) => i > from) ?? matches[0])?.i;
    }
    if (next === undefined) return;
    event.preventDefault();
    show(next);
  };

  const tile = (on: boolean) =>
    `grid size-9 shrink-0 place-items-center rounded-lg ${on ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'}`;

  return (
    <div className="relative">
      <button
        type="button"
        id={id}
        data-field={name}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`flex min-h-[3.25rem] w-full items-center gap-3 rounded-xl border bg-white py-1.5 pl-2 pr-3.5 text-left transition-colors hover:border-brand-600 focus-visible:border-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600/30 ${
          invalid ? 'border-red-600' : open ? 'border-brand-600' : 'border-line'
        }`}
      >
        <span aria-hidden className={tile(Boolean(current))}>
          {current ? current.visual : placeholderVisual}
        </span>
        <span
          className={`min-w-0 flex-1 truncate ${current ? 'font-bold text-ink-950' : 'text-ink-500'}`}
        >
          {current ? current.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 text-brand-700 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <input type="hidden" name={name} value={value} />

      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={labelId}
        hidden={!open}
        // Keeps focus on the button while the pointer is in the list.
        onMouseDown={(event) => event.preventDefault()}
        className="absolute inset-x-0 top-full z-30 mt-2 max-h-[min(26rem,55vh)] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-2 shadow-[0_30px_60px_-24px_rgb(10_19_38/0.35)]"
      >
        {options.map((option, i) => {
          const on = i === selected;
          return (
            <li
              key={option.value}
              id={`${id}-option-${i}`}
              role="option"
              aria-selected={on}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl p-2 ${i === active ? 'bg-brand-50' : ''}`}
            >
              <span
                aria-hidden
                className={on ? tile(true) : `${tile(false)} border border-line !bg-white`}
              >
                {option.visual}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-bold leading-snug text-ink-950">
                  {option.label}
                </span>
                {option.hint && (
                  <span className="block text-sm leading-snug text-ink-700">{option.hint}</span>
                )}
              </span>
              {on && <Check aria-hidden className="size-5 shrink-0 text-brand-600" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
