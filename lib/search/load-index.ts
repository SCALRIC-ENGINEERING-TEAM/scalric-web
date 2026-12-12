import type { SearchItem } from './match';

const TIMEOUT_MS = 8000;
const RETRY_DELAY_MS = 600;
const cache = new Map<string, Promise<SearchItem[]>>();

/** Only well-formed entries that point inside this site are ever shown. */
const isItem = (v: unknown): v is SearchItem => {
  const item = v as Partial<SearchItem> | null;
  return (
    !!item &&
    [item.id, item.type, item.title, item.excerpt, item.href, item.tag, item.keywords].every(
      (field) => typeof field === 'string',
    ) &&
    /^\/(?!\/)/.test(item.href!)
  );
};

async function request(url: string): Promise<SearchItem[]> {
  const res = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(String(res.status));
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error('Bad index');
  return data.filter(isItem);
}

/**
 * One request per visit and per index, shared by every search on the page. A failed request is
 * retried once after a short, randomised wait, then dropped so the next attempt starts fresh.
 */
export function loadIndex(url: string) {
  let pending = cache.get(url);
  if (!pending) {
    pending = request(url).catch(
      () =>
        new Promise<SearchItem[]>((resolve, reject) => {
          const wait = RETRY_DELAY_MS * (1 + Math.random());
          setTimeout(() => request(url).then(resolve, reject), wait);
        }),
    );
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return pending;
}
