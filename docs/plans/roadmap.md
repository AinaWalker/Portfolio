# Plan — Roadmap

> Status (2026-12-06): phases 1 to 4 merged into `main`; post-launch changes below. **Phase 5 mostly done**: the site is live on
> https://aina-raharison.dev (Cloudflare Pages, production = `main`, previews on `*.aina-raharison.pages.dev`); the contact
> form delivers email through Resend from `contact@aina-raharison.dev`. Remaining: see "Phase 5 — open items" below.
> Method: **SDD + TDD** at every phase. Each phase ends with the owner's approval.

| Phase | Content | Done when |
|---|---|---|
| 1. Strategy and content | Message, site map, texts FR/EN, visuals list, requirements with examples | Owner validates `specs/` v0.1; open questions answered or kept as placeholders |
| 2. Art direction | 3 distinct directions on a Design canvas; then the home page and one case study as prototypes | Owner picks a direction; `specs/design.md` written with checked contrasts |
| 3. Setup | ADR 0001, Astro project, **test harness first** (Vitest, Playwright + axe, Lighthouse CI, build checks), tokens, base components | First failing test committed before any component; `npm run build` clean; CI green on `staging` |
| 4. Pages | Each page: spec examples → failing tests → page | All requirements of `content.md` and `requirements.md` green |
| 5. Verification and deployment | CI on PRs, `_headers`, Cloudflare Pages (`staging` preview, `main` production), domain | Lighthouse mobile 100 ×4 on every page, 0 axe violation, keyboard and reduced-motion checks, A or better on securityheaders.com and Mozilla Observatory |

## Dependencies to propose in phase 3 (none installed without approval)

| Package | Use | Ships to the browser? |
|---|---|---|
| `astro` | Static site generator | No (outputs HTML) |
| `vitest` | Unit tests | No |
| `@playwright/test` | Browser tests | No |
| `@axe-core/playwright` | Accessibility checks in Playwright | No |
| `@lhci/cli` | Lighthouse CI | No |

Weights and alternatives will be given in the ADR before installing.

## Tools per phase

| Phase | Tools |
|---|---|
| 1 | Design canvas (comments), LanguageTool (spelling FR/EN), DeepL (cross-check EN), LinkedIn (align title and summary) |
| 2 | Design canvas, Figma (optional), contrast checker (APCA / WCAG ratio), Squoosh (image tests) |
| 3 | Astro, Vitest, Playwright, axe, Lighthouse CI, Wrangler (local Pages Functions) |
| 4 | axe DevTools, keyboard-only pass, NVDA / VoiceOver pass, Playwright screenshots |
| 5 | GitHub Actions, Cloudflare Pages, securityheaders.com, Mozilla Observatory, Google Search Console |

## Phase 5 — results on the live site (2026-12-02)

| Check | Result |
|---|---|
| Security headers (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP) | all present |
| Mozilla Observatory | **A+** (130 / 100), 12 / 12 tests |
| securityheaders.com | **A+** (checked by the owner in a browser, 2026-12-03) |
| Lighthouse mobile, 24 pages, live site | 100 / 100 / 100 / 100 on every page |
| Contact form, real submission | 303 to the thank-you page, email received (in spam: Resend test sender); since 2026-12-06 sent from `contact@aina-raharison.dev`, in the inbox, DKIM and SPF aligned |

Fixed during deployment: Resend refused the original sender (#7); the Pages Function crashed with "Illegal invocation"
because `fetch` was called with another `this` on Workers (#9). Both have regression tests.

## After launch — changes asked by the owner (2026-12-03)

All merged into `main` and live, each with its spec, failing tests first, and CI green (unit, build checks,
Playwright + axe, Lighthouse 100 ×4 on every page).

| PR | Change | Specs |
|---|---|---|
| #15, #16 | Home page leads with Odoo (six areas: themes, QWeb, e-commerce, portal, custom modules, reports); no offer of outside work while under contract | R-PAGE-07, R-CONTENT-04 |
| #17 | Sticky header with a CSS scroll-driven reveal; light / dark switch as a moon / sun icon, choice kept by `/theme.js` (the only script, under 1 kB) | R-PAGE-08, R-THEME-01, R-PERF-02 |
| #18 | Belote Gasy (Android app, Flutter) added to the projects as a personal project; seven projects | R-CONTENT-05 |
| #25 | Belote Gasy links to its public repository (public since 2026-12-05) | R-CONTENT-05 / EX-CONTENT-05c |
| #27 | Links to other sites (LinkedIn, GitHub repositories) open in a new tab, with an arrow and an announced « (nouvel onglet) » | R-PAGE-10 |
| #20 | Mobile menu: native `<details>`, the sticky header takes one line (about 64 px instead of 190 px) | R-PAGE-09 |
| (pending) | Semrush audit (2026-12-06, health 94 %): Cloudflare Email Address Obfuscation turned off (it broke `mailto:` links without JavaScript and added a script); live check `npm run test:deploy`; `/llms.txt` | R-PERF-02 / EX-PERF-02b, R-SEO-06 |
| #24 | Canonical domain `https://aina-raharison.dev` in every absolute URL | R-SEO-05 |
| #19, #21, #23, #26, #29 | Releases `staging` → `main` | — |

Repository made public by the owner on 2026-12-05 (the colophon links to it); history checked: no secret, no phone number.

## Phase 5 — open items

| Item | Owner | Note |
|---|---|---|
| Domain name (Q-01) | done | `aina-raharison.dev` live since 2026-12-05 (Observatory A+ 135); `www` and `aina-raharison.pages.dev` redirect (301) to the apex |
| Email from the domain | done | 2026-12-06: domain verified in Resend (DKIM, SPF on its `send` subdomain), `CONTACT_FROM` = `Portfolio <contact@aina-raharison.dev>`, DMARC `p=quarantine`; real submission landed in the inbox, signed by `aina-raharison.dev` |
| Rate limit (R-CONTACT-05) | done | 2026-12-06: Cloudflare rule `contact-form`, 2 requests per 10 s per IP on `/api/contact`, block 10 s (Free plan limits); burst test answered `429` |
| Google Search Console | done | 2026-12-06: domain property `aina-raharison.dev` verified; sitemap read, 26 pages discovered |
| Secrets in the Preview environment | owner | Optional: lets the form work on `staging` |
| TypeScript 7 (Dependabot PR #6, closed 2026-12-06) | Claude | `astro check` refuses TypeScript 7.0; its experimental replacement `@astrojs/ts-content-mapper` needs 7.1 (not stable yet). Dependabot ignores `typescript` ≥ 7 (`.github/dependabot.yml`); revisit when 7.1 is stable and Astro's checker supports it |
