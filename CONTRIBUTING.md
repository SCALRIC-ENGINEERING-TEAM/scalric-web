# Contributing to scalric-web

Thank you for helping build the Scalric website. This guide explains how to set up, how we work, and what a good change looks like.

## Contents

- [Before you start](#before-you-start)
- [Local setup](#local-setup)
- [Branch workflow](#branch-workflow)
- [Commit messages](#commit-messages)
- [Pull requests](#pull-requests)
- [Code standards](#code-standards)
- [SEO checklist for new pages](#seo-checklist-for-new-pages)
- [Content and copy rules](#content-and-copy-rules)
- [Reporting bugs and requesting features](#reporting-bugs-and-requesting-features)
- [Secrets](#secrets)

## Before you start

- This is a **private, proprietary** repository. Only authorised team members may contribute.
- Read the [README](README.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- For anything large, agree the approach first so work is not wasted.

## Local setup

```bash
nvm use                       # Node 22, pinned in .nvmrc
npm ci                        # exact locked dependencies
cp .env.example .env.local    # then fill in values
npm run dev                   # http://localhost:3000
```

Check the other country versions too: `/uk/`, `/au/` and `/in/`.

## Branch workflow

```text
kaif-dev ──▶ development ──▶ staging ──▶ main
```

1. Work on your personal branch (for example `kaif-dev`), or on a short-lived `feat/…`, `fix/…` or `docs/…` branch cut from `development`.
2. Keep each pull request small and focused on one purpose.
3. Open the pull request into `development`. Promote to `staging` and then `main` one step at a time.
4. **Never push directly** to `development`, `staging` or `main`.

The full model, including hotfixes and the `version/3` branch, is in [docs/BRANCHING.md](docs/BRANCHING.md).

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): short summary`.

| Type       | Use for                                                 |
| ---------- | ------------------------------------------------------- |
| `feat`     | A new feature or page                                   |
| `fix`      | A bug fix                                               |
| `docs`     | Documentation only                                      |
| `style`    | Visual or formatting changes with no logic change       |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf`     | A performance improvement                               |
| `test`     | Adding or fixing tests                                  |
| `build`    | Build system or dependency changes                      |
| `chore`    | Maintenance and tooling                                 |

Examples:

```text
feat(home): add flagship section
fix(header): keep the mega-menu inside the container
docs(readme): describe country folders
```

Rules: use the imperative mood ("add", not "added"), keep the first line under 72 characters, and explain the reason in the body when it is not obvious.

## Pull requests

Describe **what changed and why**, how to test it (include the country if it matters), and add screenshots for any visual change on both mobile and desktop.

Before requesting a review, run:

```bash
npm run validate
```

Your pull request is ready when:

- [ ] Lint, type check, formatting and build all pass
- [ ] It works on mobile and desktop, with the keyboard only, and with reduced motion
- [ ] There is one `h1`, metadata uses `build-metadata`, images have alt text, links are real `<a href>`
- [ ] No secrets, keys or real `.env` values are included
- [ ] Any number on the page has a source, or is clearly labelled illustrative
- [ ] The README or docs are updated if behaviour or setup changed

Reviewers look at correctness, accessibility, SEO impact, performance (images, JavaScript size) and consistency with the design tokens.

## Code standards

- **TypeScript strict.** Avoid `any`. If it is unavoidable, add a comment saying why.
- **Lint and format must be clean:** `npm run lint` and `npm run format:check`.
- **Server components by default.** Add `'use client'` only for state, effects or browser APIs.
- **No setState inside effects.** Derive values during render, or subscribe to an outside source with `useSyncExternalStore`.
- **Links are real links.** Use `next/link` and `<a href>`, never click handlers, so crawlers can follow them.
- **Design tokens only.** Colour, type and spacing come from `app/globals.css`. No one-off hex values in components.
- **Images** need a width, a height and meaningful alt text (empty alt only for decoration).
- **Accessibility.** Keyboard operable, visible focus, 4.5:1 text contrast, motion that respects `prefers-reduced-motion` and can be paused.
- **Small files.** One component per file, named for what it does.

## SEO checklist for new pages

- One `<h1>` containing the page's primary keyword
- Title of 50 to 60 characters, meta description of 120 to 158 characters
- Metadata built with `lib/metadata/build-metadata.ts` (canonical and hreflang are automatic)
- JSON-LD that matches the page type
- At least three contextual internal links with descriptive anchor text
- Copy follows the country's spelling and currency
- No two pages target the same primary keyword in the same country

## Content and copy rules

- Lead with the outcome the visitor gets, not the feature.
- Be specific. Avoid "best", "leading" or "revolutionary" unless you can prove it.
- Every statistic needs a source and a year. No source, no number.
- Healthcare wording must not promise outcomes. Use reviewed text only.
- Keep language plain and short.

## Reporting bugs and requesting features

Open a GitHub issue and include:

- **Bugs:** what you expected, what happened, steps to reproduce, the country version, browser and device, and a screenshot or recording.
- **Features:** the problem it solves, the proposed solution, and any SEO notes (primary keyword, target countries).

**Security problems must not be filed as public issues.** See [SECURITY.md](SECURITY.md).

## Secrets

Never commit secrets, keys, tokens or real `.env` files. Use `.env.example` to document variable names only. If a secret is committed by mistake, tell the repository owner immediately so it can be rotated. Removing it in a later commit is not enough.
