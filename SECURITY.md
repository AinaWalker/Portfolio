# Security

## Reporting a vulnerability

Do not open a public issue. Use the repository's **Security → Report a vulnerability** tab (private report), or
contact the maintainer by email.

## What the site does with data

- The site is static HTML served by Cloudflare Pages. **No tracker and no cookie.**
- The only personal data it handles is what a visitor types in the **contact form** (name, email, message). A
  Cloudflare Pages Function forwards it by email to the owner through an email API (Resend) and stores nothing.
- The site shows only an email address and a LinkedIn profile. **No phone number is published** (`R-SEC-04`).

## Project rules

### Secrets (keys, passwords, tokens)

- **No secrets in the code or in Git**, history included. `.gitignore` excludes `.env`, `.dev.vars`, `*.pem`, etc.
- Runtime secrets (the email API key) live in the Cloudflare Pages project settings, as encrypted variables. They
  are read only by the Pages Function, never sent to the browser.
- Secrets the CI needs live in **Settings → Secrets and variables → Actions** and are never printed in the logs.

### HTTP headers

Every response carries the headers listed in `R-SEC-01` to `R-SEC-03` (strict CSP, HSTS, `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`), set in `public/_headers` and tested on the preview deployment.

### CI

- Workflows run with `permissions: contents: read` unless a job needs more.
- Third-party actions are pinned by commit SHA; Dependabot proposes updates as PRs to `staging`.
