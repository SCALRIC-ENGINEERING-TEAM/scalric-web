'use client';

import { useEffect } from 'react';
import { trackService } from '@/lib/analytics/track';

/** Records one view of a service page, and clicks on its "talk" and "proposal" buttons. */
export function ServiceTracker({ service }: { service: string }) {
  useEffect(() => {
    trackService('service_view', { service });
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-service-cta]');
      if (target) trackService('service_cta_click', { service, intent: target.dataset.serviceCta });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [service]);
  return null;
}
