export const SITE = {
  name: 'Scalric',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.scalric.com').replace(/\/$/, ''),
  /** Brand line. Used in the footer and the About page, never as an H1. */
  tagline: 'Engineering the difference',
  social: {
    linkedin: 'https://www.linkedin.com/company/scalric',
    x: 'https://x.com/scalric',
    youtube: 'https://www.youtube.com/@scalric',
    github: 'https://github.com/scalric',
  },
} as const;

/** Public contact points used on legal pages. Replace with the real mailboxes before launch. */
export const CONTACT = {
  general: 'contact@scalric.com',
  careers: 'recruiter@scalric.com',
  privacy: 'privacy@scalric.com',
  legal: 'legal@scalric.com',
  accessibility: 'accessibility@scalric.com',
} as const;

export const LEGAL_UPDATED = '3 December 2026';
