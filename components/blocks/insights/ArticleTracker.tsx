'use client';

import { useEffect } from 'react';
import { trackInsight } from '@/lib/analytics/track';

/** Records the view, 75% scroll depth, contents clicks and CTA clicks for one article. */
export function ArticleTracker({ article, topic }: { article: string; topic: string }) {
  useEffect(() => {
    trackInsight('article_view', { article, topic });
    let fired = false;
    const onScroll = () => {
      if (fired) return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0 && window.scrollY / total >= 0.75) {
        fired = true;
        trackInsight('scroll_75', { article, topic });
      }
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-insight]');
      if (!el) return;
      if (el.dataset.insight === 'toc') trackInsight('toc_click', { article, topic });
      else
        trackInsight('cta_click', {
          article,
          topic,
          type: el.dataset.insight,
          destination: el.getAttribute('href') ?? undefined,
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
    };
  }, [article, topic]);
  return null;
}
