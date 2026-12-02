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
