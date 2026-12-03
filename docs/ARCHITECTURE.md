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

### Country detection

The footer badge shows which country site you are on and its currency. If the visitor appears to be in another country we serve, it offers a one-click switch.

- **Where the country comes from:** `app/api/geo/route.ts` reads the IP country the host already adds at the edge (`x-vercel-ip-country` on Vercel, `cf-ipcountry` on Cloudflare). We never look the IP up ourselves, never send it to a third party and never store it. The answer is `private, no-store`.
- **Local development:** there are no IP headers, so the browser language region is used (for example `en-IN`). Outside production, `?geo=IN` forces any country for testing.
- **Suggest, never redirect:** a redirect by IP would stop search engines and visitors reaching other countries, so the notice only suggests. "Switch" and "Stay here" both save the choice in a first-party `scalric_country` cookie, and the notice never asks again.
- **Countries we do not serve** (for example Germany) get no suggestion.

## Data

- `lib/site/catalog.ts`: industries, business types and the 48 products.
- `lib/site/navigation.ts`: header menus, footer columns and legal links.
- `lib/site/home-content.ts`: home page copy.

These files mirror the database shape and are replaced by `scalric-api` calls (`lib/api-client`) as endpoints go live.

## Privacy and consent

`lib/consent` and the cookie notice follow the usual industry pattern:

- **Denied by default.** An inline script in `<head>` sets Google Consent Mode v2 to denied for analytics and marketing before any tag can load. Nothing non-essential runs until the visitor agrees.
- **Equal choices.** The notice always offers Accept all, Reject non-essential and Manage preferences, with Accept and Reject styled identically. US visitors also get "Do not sell or share my personal information".
- **A provable record.** The choice is saved in a first-party cookie as `v2.a{0|1}.m{0|1}.t{timestamp}`: analytics, marketing, and when. The record is attached to every lead as `cookieConsent`.
- **Versioned and expiring.** Choices last six months. Raising `CONSENT_VERSION` asks everyone again, for example after adding a new kind of tag.
- **Withdrawable.** The footer's "Cookie settings" reopens the panel with the saved choices. Turning something off deletes the tracking cookies already set for it.
- **Tag manager.** `TagManager` loads Google Tag Manager only when `NEXT_PUBLIC_GTM_ID` is a valid `GTM-…` id. Tags react to the `consent_update` event in the data layer.
- **Accessible.** Labelled dialog, keyboard operable, the result is announced to screen readers, and focus returns to where the visitor was.

## Forms and leads

The footer newsletter form posts to `POST /v1/public/leads` on `scalric-api` (set `NEXT_PUBLIC_SCALRIC_API_URL`). The API validates the body with zod, limits it to 5 requests a minute per address, ignores repeat sign-ups without revealing whether an address was already subscribed, and stores the row in the Supabase `leads` table together with the cookie-consent record. The form also carries a hidden honeypot field. Without `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` the API keeps leads in memory for local work only, and refuses to start that way in production. The same endpoint will take demo, trial, contact and partner requests.

## Legal pages

`/legal/privacy/`, `/legal/terms/`, `/legal/cookies/` and `/legal/accessibility/` are one template (`app/[country]/legal/[slug]`) fed by `lib/site/legal-content.ts`. The privacy policy changes its law and rights per country. The HTML sitemap is at `/sitemap/`. Replace the placeholder mailboxes in `lib/site/config.ts` (`CONTACT`) and have the wording reviewed by counsel before launch.

## Design system

Colour, type and spacing tokens are defined once in `app/globals.css`. The shared container width (1280px) is used by the header, hero, sections and footer so edges always align.
