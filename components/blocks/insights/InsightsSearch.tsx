'use client';

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SearchField } from '@/components/ui/SearchField';
import { MAX_QUERY, prepare, search, tokens, type SearchItem } from '@/lib/search/match';

const TYPE_LABEL: Record<SearchItem['type'], string> = {
  guide: 'Guide',
  article: 'Article',
  report: 'Report',
  term: 'Glossary',
};

type Load = { state: 'loading' } | { state: 'error' } | { state: 'ready'; items: SearchItem[] };

const noop = () => () => {};
const urlQuery = () =>
  (new URLSearchParams(window.location.search).get('q') ?? '').slice(0, MAX_QUERY);

const cache = new Map<string, Promise<SearchItem[]>>();

/** One request per visit and per country, shared by every search on the page. */
function loadIndex(url: string) {
  let pending = cache.get(url);
  if (!pending) {
    pending = fetch(url, { credentials: 'omit' }).then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.json() as Promise<SearchItem[]>;
    });
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return pending;
}

interface Props {
  indexUrl: string;
  action: string;
  browse: { label: string; href: string }[];
}

/**
 * Live search over a prebuilt index. The index is a static, cacheable file and matching happens in
 * the browser, so the server does no work per search and the page holds up under any amount of traffic.
 */
export function InsightsSearch({ indexUrl, action, browse }: Props) {
  const fromUrl = useSyncExternalStore(noop, urlQuery, () => '');
  const [typed, setQ] = useState<string | null>(null);
  const q = typed ?? fromUrl;
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const deferred = useDeferredValue(q);
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let alive = true;
    loadIndex(indexUrl).then(
      (items) => alive && setLoad({ state: 'ready', items }),
      () => alive && setLoad({ state: 'error' }),
    );
    return () => {
      alive = false;
    };
  }, [indexUrl]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const url = new URL(window.location.href);
      if (q.trim()) url.searchParams.set('q', q.trim().slice(0, MAX_QUERY));
      else url.searchParams.delete('q');
      window.history.replaceState(null, '', url);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [q]);

  const prepared = useMemo(() => (load.state === 'ready' ? prepare(load.items) : []), [load]);
  const results = useMemo(() => search(prepared, deferred), [prepared, deferred]);
  const hasQuery = tokens(deferred).length > 0;

  const message =
    load.state === 'error'
      ? 'Search is unavailable right now.'
      : !hasQuery
        ? ''
        : load.state === 'loading'
          ? 'Searching…'
          : results.length === 0
            ? `No results for “${deferred.trim()}”.`
            : `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${deferred.trim()}”.`;

  return (
    <div>
      <SearchField
        action={action}
        id="insights-search"
        label="Search insights"
        value={q}
        onValueChange={(value) => setQ(value.slice(0, MAX_QUERY))}
        onSubmit={(e) => {
          e.preventDefault();
          status.current?.focus();
        }}
        withText
        className="mt-6"
      />
      <p
        ref={status}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="mt-6 min-h-6 font-bold text-ink-950 outline-none"
      >
        {message}
      </p>

      {results.length > 0 && (
        <ul className="mt-2 border-t border-line">
          {results.map((r) => (
            <li key={r.id} className="border-b border-line">
              <Link href={r.href} className="group flex items-start justify-between gap-4 py-4">
                <span className="min-w-0">
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
                    {TYPE_LABEL[r.type]}
                    {r.tag && <span className="font-semibold text-ink-500"> · {r.tag}</span>}
                  </span>
                  <span className="mt-1 block text-lg font-extrabold text-ink-950 group-hover:text-brand-700">
                    {r.title}
                  </span>
                  <span className="mt-0.5 block leading-snug text-ink-700">{r.excerpt}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="mt-7 size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {(!hasQuery ||
        load.state === 'error' ||
        (load.state === 'ready' && results.length === 0)) && (
        <div className="mt-4">
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-700">
            {hasQuery ? 'Try browsing instead' : 'Or browse'}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {browse.map((b) => (
              <li key={b.href}>
                <Link
                  href={b.href}
                  className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:underline"
                >
                  {b.label} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <noscript>
        <p className="mt-4 text-ink-700">
          Search needs JavaScript. Use the links to browse instead.
        </p>
      </noscript>
    </div>
  );
}
