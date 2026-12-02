# scalric-web

Public website for **Scalric**: SaaS and AI-native software for clinics, studios, gyms, hotels, trades and restaurants. Served in the **United States** (root), **United Kingdom** (`/uk/`), **Australia** (`/au/`) and **India** (`/in/`).

> Private repository. All rights reserved. See [LICENSE](LICENSE).

## Stack

| Area      | Choice                                                       |
| --------- | ------------------------------------------------------------ |
| Framework | Next.js 16 (App Router), React 19, React Server Components   |
| Language  | TypeScript 6 (strict)                                        |
| Styling   | Tailwind CSS 4 with design tokens in `app/globals.css`       |
| Icons     | lucide-react                                                 |
| Quality   | ESLint 9, Prettier 3, `tsc --noEmit`, GitHub Actions CI      |
| Hosting   | Vercel (frontend), Cloudflare in front                       |
| Data      | Reads published content from `scalric-api` (Supabase-backed) |

## Requirements

- Node.js **22** or newer (see `.nvmrc`)
- npm 10 or newer

## Getting started

```bash
nvm use                      # picks Node 22 from .nvmrc
npm ci                       # install exact locked dependencies
cp .env.example .env.local   # then fill in values (never commit .env.local)
npm run dev                  # http://localhost:3000
```

## Scripts

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                     |
| `npm run build`        | Production build                                         |
| `npm start`            | Serve the production build                               |
| `npm run lint`         | ESLint (must be clean)                                   |
| `npm run lint:fix`     | ESLint with automatic fixes                              |
| `npm run typecheck`    | TypeScript check, no output                              |
| `npm run format`       | Format everything with Prettier                          |
| `npm run format:check` | Verify formatting (used by CI)                           |
| `npm run validate`     | Lint, typecheck, format check and build: run before a PR |

## Environment variables

All variables are documented in [`.env.example`](.env.example). Only `.env.example` is committed. Staging and production values live in Vercel project settings, never in the repository.

## Project structure

```text
app/
  [country]/                 us (served at the root), uk, au, in
    layout.tsx               html lang, header, footer, cookie notice, consent defaults
    page.tsx                 home page (12 blocks)
  globals.css                design tokens (colour, type, spacing) in one place
components/
  blocks/home/               one file per home page block
  layout/                    header, mega-menus, mobile drawer, footer, banners, cookie notice
  seo/                       JSON-LD helper
  ui/                        buttons, badges, headings, icons, container
lib/
  analytics/                 data-layer events (nav_click)
  api-client/                typed calls to scalric-api
  consent/                   cookie consent and Consent Mode v2
  countries/                 country config and path helpers
  hooks/                     small shared React hooks
  metadata/                  canonical, hreflang, Open Graph builder
  schema/                    JSON-LD builders
  site/                      catalogue, navigation and page content data
public/
  brand/  images/  video/    logos, photography and hero video
docs/                        architecture and branching guides
.github/                     CI, templates, code owners, Dependabot
```

## How the site is organised

- **Data-driven.** Menus, cards and hubs read from `lib/site/catalog.ts` and `lib/site/navigation.ts`. Adding a product or industry is a data entry, not a new page design.
- **Countries.** `next.config.ts` rewrites root URLs to `/us/…` internally and redirects `/us/…` back to the clean root URL. Each country has its own canonical URL and `hreflang` set, with `x-default` pointing at the US page. There is no automatic redirect by IP.
- **SEO.** One `<h1>` per page, titles 50 to 60 characters, meta descriptions 120 to 158, JSON-LD generated per page type, all links are real `<a href>` elements.
- **Privacy.** Non-essential cookies stay off until the visitor chooses. Consent Mode v2 defaults to denied before any tag loads.
- **Accessibility.** WCAG 2.2 AA target: keyboard navigation, visible focus, reduced-motion support, pause control on moving content.

## Branches and releases

| Branch        | Purpose                                          |
| ------------- | ------------------------------------------------ |
| `main`        | Production. Protected. Deploys to production     |
| `staging`     | Pre-production testing. Password protected       |
| `development` | Integration of finished work                     |
| `kaif-dev`    | Personal working branch                          |
| `version/3`   | Long-lived line for version 3 releases and fixes |

Work flows `kaif-dev → development → staging → main`. Full rules are in [docs/BRANCHING.md](docs/BRANCHING.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Branching and release flow](docs/BRANCHING.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)
