import {
  EVENTS,
  type EventFormat,
  type EventKind,
  type ScalricEvent,
} from '@/lib/site/events-facts';
import type { CountryCode } from '@/lib/countries';

const API_URL = process.env.NEXT_PUBLIC_SCALRIC_API_URL?.replace(/\/$/, '');

interface ApiEvent {
  slug: string;
  title: string;
  type: EventKind;
  topic: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  mode: EventFormat;
  location?: string;
  summary: string;
  host?: string;
  registrationOpens?: string;
  recordingUrl?: string;
  learn?: string[];
  audience?: string[];
  agenda?: string[];
  faq?: string[];
  speakers?: string[];
  countries: CountryCode[];
  status: string;
}

const parts = (line: string) => line.split('|').map((p) => p.trim());

const toEvent = (e: ApiEvent): ScalricEvent => ({
  slug: e.slug,
  title: e.title,
  kind: e.type,
  topic: e.topic,
  start: e.startsAt,
  end: e.endsAt,
  timeZone: e.timeZone,
  format: e.mode,
  location: e.location ? { name: e.location, address: e.location, city: e.location } : undefined,
  summary: e.summary,
  host: e.host ?? 'Scalric',
  learn: e.learn ?? [],
  agenda: (e.agenda ?? []).map((line) => {
    const [time = '', title = '', speaker] = parts(line);
    return { time, title, ...(speaker ? { speaker } : {}) };
  }),
  speakers: (e.speakers ?? []).map((line) => {
    const [name = '', role = '', organisation = '', bio = ''] = parts(line);
    return { name, role, organisation, bio };
  }),
  audience: e.audience ?? [],
  faq: (e.faq ?? []).map((line) => {
    const [q = '', a = ''] = parts(line);
    return { q, a };
  }),
  registrationOpens: e.registrationOpens,
  status: e.status === 'cancelled' ? 'cancelled' : 'scheduled',
  countries: e.countries,
  recordingUrl: e.recordingUrl,
});

/**
 * Events published in the admin, through scalric-api. Refreshed every ten minutes.
 * With no API set, the built-in list is used; if the API cannot be reached, none are shown.
 */
export async function getEvents(): Promise<ScalricEvent[]> {
  if (!API_URL) return EVENTS;
  try {
    const res = await fetch(`${API_URL}/public/events`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: ApiEvent[] };
    return (data.items ?? []).map(toEvent);
  } catch {
    return [];
  }
}
