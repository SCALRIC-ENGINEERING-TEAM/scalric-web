# Architecture

## Overview

`scalric-web` is the public, read-only website. It never writes content. All content, products, posts, jobs and leads live in `scalric-api` (backed by Supabase), which is also the only thing the admin app and the internal management tool talk to.

```text
Visitor ──▶ scalric-web (Vercel, edge cache) ──read──▶ scalric-api ──▶ Supabase (PostgreSQL)
                         ▲                                  │
                         └──── signed revalidation webhook ─┘
```

## Rendering

- Server-rendered pages with static generation and on-demand revalidation.
- The full text of every page is in the first HTML response.
- Client components are small and used only for interaction: menus, cookie notice, newsletter form, video controls, product marquee.

## Countries

| Country        | Path prefix | Locale | Currency |
| -------------- | ----------- | ------ | -------- |
| United States  | `/` (root)  | en-US  | USD      |
| United Kingdom | `/uk/`      | en-GB  | GBP      |
| Australia      | `/au/`      | en-AU  | AUD      |
| India          | `/in/`      | en-IN  | INR      |

All pages live under `app/[country]/`. `next.config.ts` rewrites root URLs to `/us/…` internally and redirects `/us/…` to the clean root URL, so every page has one canonical address. Visitors are never redirected by IP.

## Data

- `lib/site/catalog.ts`: industries, business types and the 48 products.
- `lib/site/navigation.ts`: header menus, footer columns and legal links.
- `lib/site/home-content.ts`: home page copy.

These files mirror the database shape and are replaced by `scalric-api` calls (`lib/api-client`) as endpoints go live.

## Privacy and consent

`lib/consent` sets Consent Mode v2 defaults to denied in an inline script before any tag loads, stores the visitor's choice in a first-party cookie, and updates the tag manager when it changes.

## Design system

Colour, type and spacing tokens are defined once in `app/globals.css`. The shared container width (1280px) is used by the header, hero, sections and footer so edges always align.
