<div align="center">

<img src="public/brand/scalric-wordmark-blue.png" alt="Scalric" width="220" />

### Scalric website

SaaS and AI-native software for clinics, studios, gyms, hotels, trades and restaurants.
Served in the **United States**, **United Kingdom**, **Australia** and **India**.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522-5FA04E?logo=nodedotjs&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/code_style-Prettier-F7B93E?logo=prettier&logoColor=black)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)
![Status](https://img.shields.io/badge/status-in_development-orange)
![License](https://img.shields.io/badge/license-proprietary-red)

`nextjs` · `react` · `typescript` · `tailwindcss` · `seo` · `multi-region` · `saas` · `ai` · `accessibility` · `consent-mode`

</div>

---

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Branches and releases](#branches-and-releases)
- [Deployment](#deployment)
- [Quality checklist](#quality-checklist)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## About

`scalric-web` is the public, read-only website for Scalric. It presents six industries, 18 business types and 48 products (SaaS and AI-native), with services, insights and company pages to follow.

The site is **server-rendered** for speed and search visibility. It never stores content itself: published content comes from `scalric-api`, which is backed by Supabase. Menus, cards and hubs are built from typed data, so adding a product or an industry is a data entry, not a redesign.

| Country        | URL        | Language | Currency |
| -------------- | ---------- | -------- | -------- |
| United States  | `/` (root) | en-US    | USD      |
| United Kingdom | `/uk/`     | en-GB    | GBP      |
| Australia      | `/au/`     | en-AU    | AUD      |
| India          | `/in/`     | en-IN    | INR      |

## Features

- **Home page** with a video hero, product showcase, AI Scribe feature, featured products, platform overview, sourced benchmarks, services and insights.
- **Seven mega-menus** (Products, Industries, Services, Partners, Insights, Events, Company) with hover intent, full keyboard support and a mobile accordion.
- **Four country versions** with their own canonical URL and `hreflang` tags. Visitors are never redirected by IP: the footer detects the country from the host's IP header and offers a one-click switch, remembering the choice.
- **Privacy first.** A cookie notice with preferences, Consent Mode v2 defaults set to denied, and country-specific wording.
- **SEO built in.** One `h1` per page, metadata builder for canonical, hreflang and Open Graph, JSON-LD for Organization and WebSite, real `<a href>` links everywhere.
- **Accessible.** Keyboard navigation, visible focus, reduced-motion support, pause controls on moving content, WCAG 2.2 AA as the target.
- **Fast.** Poster-first hero video, optimised images (AVIF and WebP), self-hosted fonts, minimal client JavaScript.

## Tech stack

| Area        | Choice                                                     |
| ----------- | ---------------------------------------------------------- |
| Framework   | Next.js 16 (App Router), React 19, React Server Components |
| Language    | TypeScript 6, strict mode                                  |
| Styling     | Tailwind CSS 4, design tokens in `app/globals.css`         |
| Icons       | lucide-react                                               |
| Quality     | ESLint 9, Prettier 3, `tsc --noEmit`                       |
| Hosting     | Vercel, with Cloudflare in front                           |
| Data source | `scalric-api` (REST, versioned `/v1`), Supabase PostgreSQL |

## Getting started

### Prerequisites

- **Node.js 22** or newer (the version is pinned in `.nvmrc`)
- **npm 10** or newer
- **Git**

### Install and run

```bash
# 1. Clone and enter the project
git clone https://github.com/SCALRIC-ENGINEERING/scalric-web.git
cd scalric-web

# 2. Use the pinned Node version
nvm use

# 3. Install exact locked dependencies
npm ci

# 4. Create your local environment file (never commit it)
cp .env.example .env.local

# 5. Start the dev server on http://localhost:3000
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` for step 4.

Open <http://localhost:3000> for the US site, <http://localhost:3000/uk/>, `/au/` or `/in/` for the others.

## Environment variables

All variables are documented in [`.env.example`](.env.example). Only that file is committed. Staging and production values are set in the hosting provider's dashboard.

| Variable                         | Required | Purpose                                                             |
| -------------------------------- | -------- | ------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Yes      | Canonical site origin for canonical URLs, hreflang and JSON-LD      |
| `NEXT_PUBLIC_SCALRIC_API_URL`    | Later    | Base URL of `scalric-api`. Empty keeps forms in "not open yet" mode |
| `SCALRIC_API_PUBLIC_KEY`         | Later    | Read-only key for public API endpoints (server only)                |
| `REVALIDATE_WEBHOOK_SECRET`      | Later    | Verifies signed revalidation webhooks (server only)                 |
| `NEXT_PUBLIC_GTM_ID`             | Later    | Tag manager container. Tags wait for consent                        |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Later    | Spam protection on public forms                                     |
| `SENTRY_DSN`                     | Later    | Error monitoring                                                    |

## Scripts

| Command                | Description                                                    |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Start the development server                                   |
| `npm run build`        | Create a production build                                      |
| `npm start`            | Serve the production build                                     |
| `npm run lint`         | Run ESLint. Must report zero problems                          |
| `npm run lint:fix`     | Run ESLint and fix what it can                                 |
| `npm run typecheck`    | Type-check without emitting files                              |
| `npm run format`       | Format all files with Prettier                                 |
| `npm run format:check` | Check formatting without changing files                        |
| `npm run validate`     | Lint, typecheck, format check and build. Run before every push |

## Project structure

```text
scalric-web/
├── app/
│   ├── [country]/             us (root), uk, au, in
│   │   ├── layout.tsx         html lang, header, footer, cookie notice, consent defaults
│   │   └── page.tsx           home page
│   └── globals.css            design tokens: colour, type, spacing
├── components/
│   ├── blocks/home/           one file per home page block
│   ├── layout/                header, mega-menus, mobile drawer, footer, banners, cookie notice
│   ├── seo/                   JSON-LD helper
│   └── ui/                    buttons, badges, headings, icons, container
├── lib/
│   ├── analytics/             data-layer events (nav_click)
│   ├── api-client/            typed calls to scalric-api
│   ├── consent/               cookie consent and Consent Mode v2
│   ├── countries/             country config and path helpers
│   ├── hooks/                 small shared React hooks
│   ├── metadata/              canonical, hreflang and Open Graph builder
│   ├── schema/                JSON-LD builders
│   └── site/                  catalogue, navigation and page content data
├── public/                    brand logos, photography, hero video
├── docs/                      architecture and branching guides
├── next.config.ts             country rewrites, redirects, security headers
└── eslint.config.mjs          lint rules
```

## How it works

- **Data-driven content.** `lib/site/catalog.ts` holds the industries, business types and 48 products. `lib/site/navigation.ts` holds menus and footer links. Components read from these files, so names and URLs never drift.
- **Countries.** Every page lives under `app/[country]/`. `next.config.ts` rewrites root URLs to `/us/…` internally and redirects `/us/…` back to the clean root URL, so each page has exactly one address.
- **SEO.** Metadata for every page comes from `lib/metadata/build-metadata.ts`, which sets the canonical URL, the `hreflang` set (`en-us`, `en-gb`, `en-au`, `en-in`, `x-default`) and Open Graph tags.
- **Consent.** An inline script sets Consent Mode v2 to denied before any tag can load. The visitor's choice is stored in a first-party cookie.
- **Design tokens.** One file, `app/globals.css`, controls colour, type and spacing. One container width (1280px) keeps the header, hero, sections and footer aligned.

More detail in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Branches and releases

| Branch        | Purpose                                | Environment     |
| ------------- | -------------------------------------- | --------------- |
| `main`        | Production. Always releasable          | Production      |
| `staging`     | Pre-production testing and sign-off    | Staging         |
| `development` | Integration of finished work           | Development     |
| `kaif-dev`    | Personal working branch                | Preview         |
| `version/3`   | Long-lived line for version 3 releases | None by default |

Work flows one way: `kaif-dev → development → staging → main`. See [docs/BRANCHING.md](docs/BRANCHING.md).

## Deployment

The site deploys to **Vercel**. Recommended mapping:

| Branch        | Vercel environment | Notes                           |
| ------------- | ------------------ | ------------------------------- |
| `main`        | Production         | Public domain, indexing allowed |
| `staging`     | Preview (staging)  | Password protected, `noindex`   |
| `development` | Preview (dev)      | Password protected, `noindex`   |

Before the first production deploy: set the environment variables above, load the redirect map from the old site, confirm `robots.txt` allows crawling on production only, and submit one sitemap per country folder.

## Quality checklist

Before every push, run:

```bash
npm run validate
```

A change is ready when:

- [ ] Lint, type check and formatting are clean, and the build succeeds
- [ ] It works on mobile and desktop, with keyboard only, and with reduced motion
- [ ] There is one `h1`, metadata comes from `build-metadata`, images have alt text, links are real `<a href>`
- [ ] No secrets or real `.env` values are committed
- [ ] Any number shown on the page has a source, or is labelled illustrative

## Roadmap

- [x] Header with seven mega-menus, footer, cookie notice, home page
- [x] Four country versions (US, UK, Australia, India)
- [ ] Product, industry and business-type pages (48 + 6 + 18)
- [ ] Services, pricing, insights, company, partners, events and careers pages
- [ ] Ad landing pages (`/lp/`) with server-side tracking
- [ ] Connect to `scalric-api` for content, forms and revalidation
- [ ] Sitemaps and `robots` per country, redirect map, structured data for every page type

## Documentation

| Document                                     | What it covers                           |
| -------------------------------------------- | ---------------------------------------- |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Rendering, data flow, countries, consent |
| [docs/BRANCHING.md](docs/BRANCHING.md)       | Branch model, promotion and hotfixes     |
| [CONTRIBUTING.md](CONTRIBUTING.md)           | How to work on this repository           |
| [SECURITY.md](SECURITY.md)                   | How to report a vulnerability            |

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short: work on your personal branch, follow Conventional Commits, run `npm run validate`, and open a pull request into `development`.

## Security

Do not open public issues for vulnerabilities. See [SECURITY.md](SECURITY.md) for private reporting.

## License

Copyright © 2026 Scalric. All rights reserved. This is proprietary software: no part may be copied, modified or distributed without written permission. See [LICENSE](LICENSE).
