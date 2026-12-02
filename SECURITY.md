# Security policy

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report privately through GitHub: **Security → Report a vulnerability** on this repository. Include what you found, how to reproduce it and the impact. We acknowledge reports promptly and keep you updated until it is fixed.

## Scope

This repository contains the public website frontend. The API, database and admin tools live in their own repositories and have their own policies.

## Practices

- Secrets are never committed. Production values live in the hosting provider's secret store.
- Dependencies are monitored by Dependabot and GitHub security alerts.
- Secret scanning and push protection are enabled on the repository.
- Security headers (HSTS, content type, frame and referrer policy) are set in `next.config.ts`.
- Non-essential cookies and tags load only after consent.
