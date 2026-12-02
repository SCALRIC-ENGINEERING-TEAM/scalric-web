# Branching and release flow

## Branches

| Branch        | Role                                             | Deploys to            | Protected |
| ------------- | ------------------------------------------------ | --------------------- | --------- |
| `main`        | **Production.** Always releasable                | Production            | Yes       |
| `staging`     | Pre-production testing and sign-off              | Staging (password)    | Yes       |
| `development` | Integration of finished work                     | Development / preview | Yes       |
| `kaif-dev`    | Personal working branch                          | Preview per PR        | No        |
| `version/3`   | Long-lived line for version 3 releases and fixes | None by default       | Yes       |

## Promotion path

```text
kaif-dev ──PR──▶ development ──PR──▶ staging ──PR──▶ main
```

- Work is done on `kaif-dev` (or a short-lived topic branch from `development`).
- Each arrow is a pull request with CI passing and at least one approval.
- Never commit directly to `development`, `staging` or `main`.
- Merge `development` into `staging` only when the work is ready to be tested as a release.
- Merge `staging` into `main` only after sign-off. Tag the release (`v3.1.0`).

## Version branch

`version/3` is cut from `main` when version 3 is released. It receives fixes that must ship against version 3 only. When a fix also applies to current work, cherry-pick it into `development`.

## Hotfixes

Branch from `main` as `hotfix/<short-name>`, open a pull request into `main`, then merge `main` back into `staging` and `development` so they do not drift.

## Naming

- Personal branches: `<name>-dev`.
- Topic branches: `feat/<name>`, `fix/<name>`, `docs/<name>`.
- Tags: `v<major>.<minor>.<patch>`.

## Recommended GitHub settings

For `main`, `staging` and `development` (Settings → Rules → Rulesets):

- Require a pull request with at least 1 approval.
- Require review from code owners.
- Require status checks to pass: `validate`.
- Block force pushes and branch deletion.
- Require linear history; allow squash merges only.
