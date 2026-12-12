'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { trackEmptySearch, trackNavClick } from '@/lib/analytics/track';
import { countryPath, type CountryCode } from '@/lib/countries';
import { localHref } from '@/lib/countries/href';
import { loadIndex } from '@/lib/search/load-index';
import { MAX_QUERY, prepare, search, tokens, type SearchItem } from '@/lib/search/match';
import { useDebounced } from '@/lib/search/use-debounced';

const GROUPS: { label: string; types: SearchItem['type'][] }[] = [
  { label: 'Products', types: ['product'] },
  { label: 'Industries', types: ['industry'] },
  { label: 'Services', types: ['service'] },
  { label: 'Pages', types: ['page'] },
  { label: 'Insights', types: ['guide', 'article', 'report', 'term'] },
];
const PER_GROUP = 5;
const DEBOUNCE_MS = 120;
/** Long enough that a half-typed word is not mistaken for a search that failed. */
const EMPTY_AFTER_MS = 1500;
/** Shown before anything is typed. */
const SUGGESTED = [
  '/products/',
  '/pricing/',
  '/services/',
  '/products/healthcare-medical/voice-receptionist/',
  '/products/healthcare-medical/ai-scribe/',
  '/contact/',
];
const EXAMPLES = ['Booking', 'AI', 'Dental', 'Restaurant', 'Integration'];

/** Marks the typed words where they start a word in the title. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return text;
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${words.join('|')})`, 'giu');
  return text.split(pattern).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="bg-transparent text-brand-600">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function SiteSearch({ country, onOpen }: { country: CountryCode; onOpen?: () => void }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [cursor, setCursor] = useState(0);
  const term = useDebounced(q, DEBOUNCE_MS);

  const fetchIndex = () => {
    setFailed(false);
    loadIndex(countryPath(country, '/search/index.json')).then(
      (data) => setItems(data),
      () => setFailed(true),
    );
  };

  const open = () => {
    onOpen?.();
    fetchIndex();
    setQ('');
    setCursor(0);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!dialog.current?.open) openRef.current();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const prepared = useMemo(() => prepare(items ?? []), [items]);
  const words = tokens(term);
  const groups = useMemo(() => {
    if (tokens(term).length === 0) {
      const found = SUGGESTED.map((path) =>
        items?.find((i) => i.href === localHref(country, path)),
      ).filter((i): i is SearchItem => Boolean(i));
      return found.length ? [{ label: 'Suggested', items: found }] : [];
    }
    const results = search(prepared, term);
    return GROUPS.map((g) => ({
      label: g.label,
      items: results.filter((r) => g.types.includes(r.type)).slice(0, PER_GROUP),
    }))
      .filter((g) => g.items.length > 0)
      .sort((a, b) => results.indexOf(a.items[0]!) - results.indexOf(b.items[0]!));
  }, [term, items, prepared, country]);

  const flat = groups.flatMap((g) => g.items);
  const active = flat[Math.min(cursor, flat.length - 1)];

  const reported = useRef(new Set<string>());
  const empty = Boolean(items) && words.length > 0 && flat.length === 0 && q === term;
  useEffect(() => {
    if (!empty) return;
    const timer = window.setTimeout(() => {
      if (reported.current.has(term) || !dialog.current?.open) return;
      reported.current.add(term);
      trackEmptySearch(term);
    }, EMPTY_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [empty, term]);

  const select = (item: SearchItem) => {
    trackNavClick({ menu: 'search', label: item.title, href: item.href });
    close();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!flat.length) return;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = (Math.min(cursor, flat.length - 1) + step + flat.length) % flat.length;
      setCursor(next);
      document.getElementById(`search-option-${next}`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      // Enter can arrive before the debounce has settled, so search what is typed right now.
      const target = q === term ? active : (search(prepared, q)[0] ?? active);
      if (!target) return;
      select(target);
      router.push(target.href);
    }
  };

  const status = failed
    ? 'Search is unavailable right now.'
    : !items
      ? 'Loading…'
      : words.length && !flat.length
        ? `No results for “${term.trim()}”. Try a product, industry or service.`
        : '';

  return (
    <>
      {/* A real link, so search still works before the script loads. */}
      <Link
        href={localHref(country, '/insights/search/')}
        aria-label="Search Scalric"
        aria-haspopup="dialog"
        onClick={(e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          open();
        }}
        onPointerEnter={fetchIndex}
        onFocus={fetchIndex}
        className="grid size-9 place-items-center rounded-lg text-ink-700 transition-colors hover:bg-surface hover:text-ink-950 sm:size-10"
      >
        <Search aria-hidden strokeWidth={1.9} className="size-[1.15rem]" />
      </Link>

      <dialog
        ref={dialog}
        aria-label="Search Scalric"
        onClick={(e) => e.target === dialog.current && close()}
        className="mx-auto mb-auto mt-[8vh] w-[min(40rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-line bg-white p-0 text-left shadow-[0_24px_64px_-16px_rgb(16_24_40/0.4)] backdrop:bg-[rgb(10_20_40/0.45)]"
      >
        <div className="flex max-h-[76vh] flex-col">
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Search aria-hidden className="size-5 shrink-0 text-ink-500" />
            <input
              autoFocus
              type="search"
              role="combobox"
              aria-label="Search products, industries, services and articles"
              aria-expanded={flat.length > 0}
              aria-controls="search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                active ? `search-option-${Math.min(cursor, flat.length - 1)}` : undefined
              }
              placeholder="Search products, industries, services…"
              value={q}
              maxLength={MAX_QUERY}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => {
                setQ(e.target.value);
                setCursor(0);
              }}
              onKeyDown={onKeyDown}
              className="h-14 min-w-0 flex-1 bg-transparent text-base text-ink-950 outline-none placeholder:text-ink-500 [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close search"
              className="grid size-9 shrink-0 place-items-center rounded-lg text-ink-500 hover:bg-surface hover:text-ink-950"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-2">
            <p role="status" aria-live="polite" className="px-3 text-sm text-ink-700">
              {status && <span className="block py-3">{status}</span>}
              {failed && (
                <button
                  type="button"
                  onClick={fetchIndex}
                  className="pb-3 font-semibold text-brand-700 hover:underline"
                >
                  Try again
                </button>
              )}
            </p>

            <div id="search-results" role="listbox" aria-label="Search results">
              {groups.map((group) => (
                <div key={group.label} role="group" aria-label={group.label} className="pb-1">
                  <p
                    aria-hidden
                    className="px-3 pb-1 pt-3 text-xs font-medium uppercase tracking-[0.12em] text-ink-500"
                  >
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const index = flat.indexOf(item);
                    const selected = item === active;
                    return (
                      <Link
                        key={item.id}
                        id={`search-option-${index}`}
                        href={item.href}
                        role="option"
                        aria-selected={selected}
                        tabIndex={-1}
                        onMouseMove={() => setCursor(index)}
                        onClick={() => select(item)}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${selected ? 'bg-surface' : ''}`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.95rem] font-semibold text-ink-950">
                            <Highlight text={item.title} words={words} />
                          </span>
                          <span className="block truncate text-sm text-ink-700">
                            {item.excerpt}
                          </span>
                        </span>
                        <span className="hidden shrink-0 text-xs text-ink-500 sm:block">
                          {item.tag}
                        </span>
                        <ArrowRight
                          aria-hidden
                          className={`size-4 shrink-0 text-brand-600 ${selected ? '' : 'opacity-0'}`}
                        />
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            {items && (!words.length || !flat.length) && (
              <div className="px-3 pb-2 pt-3">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-500">
                  Try searching for
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  {EXAMPLES.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => {
                        setQ(example);
                        setCursor(0);
                        dialog.current?.querySelector('input')?.focus();
                      }}
                      className="min-h-8 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="hidden border-t border-line bg-surface px-5 py-2.5 text-xs text-ink-500 sm:block">
            ↑ ↓ to move · Enter to open · Esc to close · Ctrl K to search
          </p>
        </div>
      </dialog>
    </>
  );
}
