export interface SearchItem {
  id: string;
  type: 'guide' | 'article' | 'report' | 'term';
  title: string;
  excerpt: string;
  href: string;
  tag: string;
  keywords: string;
}

export const MAX_QUERY = 80;
export const MAX_RESULTS = 30;
const MAX_TOKENS = 6;

/** Lower case, accents removed, anything but letters and digits turned into a space. */
export const normalise = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

export const tokens = (query: string) =>
  normalise(query.slice(0, MAX_QUERY)).split(' ').filter(Boolean).slice(0, MAX_TOKENS);

const startsAWord = (haystack: string, token: string) =>
  haystack.startsWith(token) || haystack.includes(` ${token}`);

interface Prepared {
  item: SearchItem;
  title: string;
  keywords: string;
  excerpt: string;
}

export const prepare = (items: readonly SearchItem[]): Prepared[] =>
  items.map((item) => ({
    item,
    title: normalise(item.title),
    keywords: normalise(item.keywords),
    excerpt: normalise(item.excerpt),
  }));

/**
 * Every word typed must match the start of a word somewhere in the item. Title matches count most,
 * then keywords, then the description. Runs in the visitor's browser over a small file, so a search
 * costs the server nothing however many people use it.
 */
export function search(prepared: readonly Prepared[], query: string): SearchItem[] {
  const words = tokens(query);
  if (words.length === 0) return [];
  const phrase = words.join(' ');
  const scored: { item: SearchItem; score: number }[] = [];
  for (const p of prepared) {
    let score = 0;
    let ok = true;
    for (const w of words) {
      const inTitle = startsAWord(p.title, w);
      const inKeywords = startsAWord(p.keywords, w);
      const inExcerpt = startsAWord(p.excerpt, w);
      if (!inTitle && !inKeywords && !inExcerpt) {
        ok = false;
        break;
      }
      score += (inTitle ? 20 : 0) + (inKeywords ? 8 : 0) + (inExcerpt ? 3 : 0);
    }
    if (!ok) continue;
    if (p.title === phrase) score += 60;
    else if (p.title.startsWith(phrase)) score += 30;
    scored.push({ item: p.item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, MAX_RESULTS)
    .map((s) => s.item);
}
