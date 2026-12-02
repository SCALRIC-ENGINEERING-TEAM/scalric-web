# scalric-web

Public website frontend for Scalric: pages, templates, SEO and ad landing pages.

- **Stack:** Next.js (App Router), TypeScript, React Server Components, Tailwind CSS with design tokens, Radix UI, Storybook
- **Rendering:** static generation with on-demand revalidation (webhook from `scalric-api`)
- **Deploys to:** Vercel, behind Cloudflare
- **Talks to:** reads published data only from `scalric-api` (`/v1/public/*`) via `@scalric/api-client`

## Structure

```
app/
  [country]/                    us (rewritten to root), uk, au, in  (/ae/ later)
    layout.tsx                  nav, footer, country config, consent banner
    page.tsx                    home
    products/[industry]/[product]/
    industries/[industry]/[vertical]/
    services/[service]/
    pricing/
    insights/[type]/[slug]/
    careers/[role]/
    lp/[campaign]/              ad landing pages (noindex)
    [...slug]/                  generic pages from the database
  api/revalidate/route.ts       signed webhook receiver from scalric-api
  sitemap.ts  robots.ts  not-found.tsx
components/  blocks/ ui/ seo/ tracking/
lib/         api-client/ metadata/ schema/ countries/
middleware.ts                   redirects, canonical host, country rewrite
```

## Rules

- URLs come from database records: lowercase, hyphens, trailing slash, max 4 levels.
- One H1 per page; title 50–60 chars; meta description 120–158 chars; self-canonical + hreflang (en-us, en-gb, en-au, en-in, x-default).
- No IP redirects — dismissible country banner + cookie only.
- Links are real `<a href>` (`next/link`).
- Release gates: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, ~150 KB JS/page, Lighthouse mobile ≥ 95, WCAG 2.2 AA.

See `../Scalric_Website_Technical_Specification.pdf` and the Segment 4 blueprint.
