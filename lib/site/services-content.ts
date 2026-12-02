/**
 * Copy for the Services zone page (/services/), ready for when that page is built.
 * This is where the older "research, consultancy and AI solutions" message lives, so the
 * home page keeps one clear message (software and AI products) and Services keeps the other.
 *
 * Before launch: confirm "research" is a real service line. If it is not, remove it from the
 * eyebrow here and in SERVICES_STRIP (home-content.ts), because every claim must be provable.
 */
export const SERVICES_HERO = {
  eyebrow: 'Research, consultancy and AI solutions',
  h1: 'AI consultancy and custom software for growing businesses',
  sub: 'Strategy, build and support from one team, so your plan becomes working software.',
  primaryCta: { label: 'Talk to an expert', href: '/contact/' },
  secondaryCta: { label: 'See customer results', href: '/insights/case-studies/' },
} as const;
