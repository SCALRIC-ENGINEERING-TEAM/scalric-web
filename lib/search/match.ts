export interface SearchItem {
  id: string;
  type: 'product' | 'industry' | 'service' | 'page' | 'guide' | 'article' | 'report' | 'term';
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

const MIN_TYPO_LENGTH = 4;
/** Longer words may carry two mistakes. */
const TWO_TYPO_LENGTH = 8;

/** Added, missing, wrong or swapped letters needed to turn one string into the other. */
function editDistance(a: string, b: string) {
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = Math.min(last[j]! + 1, row[j - 1]! + 1, last[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, beforeLast[j - 2]! + 1);
      }
      row.push(best);
    }
    beforeLast = last;
    last = row;
  }
  return last[b.length]!;
}

/** A word in the text begins with something a typo or two away from what was typed. */
function startsNearly(haystack: string, token: string) {
  if (token.length < MIN_TYPO_LENGTH) return false;
  const allowed = token.length >= TWO_TYPO_LENGTH ? 2 : 1;
  return haystack.split(' ').some((word) => {
    if (word.length < token.length - allowed) return false;
    for (let d = -allowed; d <= allowed; d++) {
      if (editDistance(word.slice(0, token.length + d), token) <= allowed) return true;
    }
    return false;
  });
}

function rank(prepared: readonly Prepared[], words: string[], matches: typeof startsAWord) {
  const phrase = words.join(' ');
  const scored: { item: SearchItem; score: number }[] = [];
  for (const p of prepared) {
    let score = 0;
    let ok = true;
    for (const w of words) {
      const inTitle = matches(p.title, w);
      const inKeywords = matches(p.keywords, w);
      const inExcerpt = matches(p.excerpt, w);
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

/**
 * Every word typed must match the start of a word somewhere in the item. Title matches count most,
 * then keywords, then the description. Only when nothing matches is one typo per word forgiven.
 * Runs in the visitor's browser, so a search costs the server nothing however many people use it.
 */
export function search(prepared: readonly Prepared[], query: string): SearchItem[] {
  const words = tokens(query);
  if (words.length === 0) return [];
  const exact = rank(prepared, words, startsAWord);
  return exact.length ? exact : rank(prepared, words, startsNearly);
}
