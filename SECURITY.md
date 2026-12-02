# Security policy

Protecting our customers, visitors and data is a priority. Thank you for helping keep Scalric secure.

## Reporting a vulnerability

**Please do not open a public issue, pull request or discussion for security problems.**

Report privately through GitHub:

1. Go to the **Security** tab of this repository.
2. Choose **Report a vulnerability**.
3. Describe the issue.

A useful report includes:

- What the vulnerability is and where it is (URL, page or file)
- Step-by-step instructions to reproduce it
- The impact: what an attacker could do
- Any proof of concept, screenshots or logs
- Your name or handle if you would like credit

## What to expect

| Step                            | Target time                                  |
| ------------------------------- | -------------------------------------------- |
| Acknowledge your report         | Within 3 working days                        |
| Initial assessment              | Within 7 working days                        |
| Fix for confirmed high severity | As soon as possible, with updates every week |
| Public disclosure               | After a fix is released, agreed with you     |

We will keep you informed, tell you when the issue is fixed, and credit you if you wish.

## Scope

**In scope**

- The public website served from this repository, in every country version
- Cross-site scripting, injection, broken access, unsafe redirects, exposed secrets, insecure headers
- Consent and privacy bypasses (tags or cookies loading before consent)

**Out of scope**

- The API, database and admin tools (they have their own repositories and policies)
- Third-party services we use (report those to the vendor)
- Social engineering, physical attacks, denial of service, automated scanner output without a working exploit
- Missing best-practice headers with no demonstrated impact

## Good-faith research

If you act in good faith, avoid privacy violations and service disruption, do not access or change data that is not yours, and give us reasonable time to fix the issue before telling anyone else, we will not take legal action against you.

## Our practices

- **Secrets** are never committed. Real values live in the hosting provider's secret store, and only `.env.example` (names, no values) is in the repository.
- **Dependencies** are kept current and checked for known vulnerabilities (`npm audit`).
- **Headers.** HSTS, content-type, frame and referrer policies are set in `next.config.ts`.
- **Consent.** Non-essential cookies and tags load only after the visitor agrees. Defaults are denied.
- **Forms** are validated on the server and protected against spam and abuse.
- **Least privilege.** The site only reads published data. It has no write access to content.

## Accidentally committed a secret?

Tell the repository owner straight away. The key must be **rotated**; deleting it from a later commit does not remove it from history.
