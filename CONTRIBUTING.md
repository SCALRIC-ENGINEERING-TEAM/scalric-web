# Contributing to scalric-web

## Workflow

1. Work on your personal branch (for example `kaif-dev`), or a short-lived topic branch off `development`.
2. Keep changes small and focused. One pull request, one purpose.
3. Run `npm run validate` before opening a pull request. CI runs the same checks.
4. Open a pull request into `development`. Fill in the template.
5. Promotion is one step at a time: `development` → `staging` → `main`. Never push straight to `staging` or `main`.

See [docs/BRANCHING.md](docs/BRANCHING.md) for the full branch model.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat(home): add flagship section
fix(header): keep menu inside the container
docs(readme): describe country folders
chore(deps): update next to 16.4.7
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

## Code standards

- TypeScript strict. No `any` without a comment explaining why.
- Lint and format must be clean (`npm run lint`, `npm run format:check`).
- Server components by default. Add `'use client'` only when state, effects or browser APIs are needed.
- Do not set state inside effects. Derive values, or subscribe to the outside source with `useSyncExternalStore`.
- Links are real `<a href>` (`next/link`), never click handlers.
- Colours, type and spacing come from the tokens in `app/globals.css`. No one-off hex values in components.
- Every image has a width, a height and meaningful alt text (empty alt for decoration).
- Every number on the site has a source, or it is clearly labelled illustrative.

## SEO checklist for any new page

- One `<h1>` containing the primary keyword; title 50 to 60 characters; meta description 120 to 158.
- Metadata comes from `lib/metadata/build-metadata.ts` (canonical and hreflang are automatic).
- JSON-LD matches the page type.
- At least three contextual internal links with descriptive anchors.
- Copy follows the country's spelling and currency.

## Secrets

Never commit secrets, keys or real `.env` files. Use `.env.example` for names only. Report an accidental leak to the repository owner immediately so the key can be rotated.
