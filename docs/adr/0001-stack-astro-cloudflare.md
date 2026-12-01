# ADR 0001 — Stack: Astro (static) + Cloudflare Pages

- **Status**: proposed (waiting for the owner's approval of the dependencies)
- **Date**: 2026-12-01

## Context

- A bilingual (FR / EN) portfolio of about 20 pages, mostly text, with a few reconstructed visuals.
- Hard requirements (`specs/requirements.md`): Lighthouse mobile 100 in the 4 categories on every page, WCAG 2.2 AA,
  zero JavaScript by default (`R-PERF-02`), strict CSP without `unsafe-inline` (`R-SEC-02`), no third party
  (`R-SEC-06`), readable without JavaScript (`R-SEO-04`).
- A contact form that works without JavaScript and keeps its email key server-side (`specs/contact.md`).
- Method: SDD + TDD. Tests must be quick to run locally and in GitHub Actions.

## Options compared

| Criterion | Astro, static output | Eleventy | Next.js (static export) | Hand-written HTML |
|---|---|---|---|---|
| Zero JS by default | ✅ | ✅ | ❌ runtime shipped unless heavily trimmed | ✅ |
| Components and layouts | ✅ `.astro` components | ⚠️ templates only | ✅ React | ❌ copy and paste |
| FR / EN routing + hreflang | ✅ built-in i18n routing | ⚠️ by hand | ⚠️ no i18n in static export | ❌ by hand |
| Images to AVIF / WebP with sizes | ✅ `astro:assets` (sharp) | ⚠️ plugin | ⚠️ `next/image` needs a server or a loader | ❌ |
| Strict CSP (hashes) | ✅ inline styles can be turned off, scripts hashed | ✅ | ⚠️ inline runtime scripts | ✅ |
| Type checking | ✅ `astro check` | ⚠️ | ✅ | ❌ |
| Weight of the toolchain | medium | small | large | none |

## Decision

**Astro with static output**, CSS written by hand with custom properties (no Tailwind), hosted on **Cloudflare Pages**
with one **Pages Function** for the contact form.

- **CSS**: one global stylesheet for tokens (`src/styles/tokens.css`, the only place with hex values,
  `R-DESIGN-03`) and scoped styles per component. `build.inlineStylesheets: "never"` so no inline `<style>` blocks the
  CSP.
- **JavaScript**: none shipped. The signature line is animated with CSS only (`stroke-dashoffset` and a scroll-driven
  animation where supported, drawn statically elsewhere and under reduced motion). View Transitions use the CSS
  `@view-transition` rule, without Astro's client router.
- **Fonts**: WOFF2 files committed in `public/fonts/`, subset to Latin and French characters, with their OFL licences.
  Subsetting is a one-off step done with `fonttools` (Python), not a project dependency.
- **Contact**: `functions/api/contact.ts`, tested with Vitest by calling its handler with a standard `Request`. No
  Wrangler needed: Cloudflare builds and deploys from Git.
- **Sitemap and robots**: written as Astro endpoints (no plugin), so hreflang alternates are under our control.

## Dependencies (all `devDependencies`; nothing is shipped to the browser)

| Package | Version | Package size (unpacked) | Why | Alternative rejected |
|---|---|---|---|---|
| `astro` | 7.4.x | 3.0 MB (+ Vite, sharp for images) | Static site generator, i18n routing, image pipeline | Eleventy: no type checking, images and i18n by hand |
| `@astrojs/check` | 0.9.x | 16 kB | `astro check` in CI: types in `.astro` files | — |
| `typescript` | 7.0.x | 2.5 MB | Required by `astro check`; code written in TypeScript | — |
| `vitest` | 5.1.x | 2.9 MB | `unit` tests: contrast pairs, contact function, i18n helpers, report reader | Node's test runner: no TypeScript without a loader |
| `@playwright/test` | 1.65.x | 29 kB (browser installed separately) | `browser` tests: keyboard, focus, reduced motion, no-JS, sizes | — |
| `@axe-core/playwright` | 4.14.x | 49 kB | axe inside Playwright (`R-A11Y-01`) | pa11y: a second browser stack |
| `@lhci/cli` | 0.16.x | 99 kB (+ Lighthouse) | `lighthouse` level: assertions at 100 on every URL | PageSpeed API: needs a deployed URL and a key |

Not added, on purpose: Tailwind, a sitemap integration, Wrangler, an analytics script, an animation library, a font
package.

## Consequences

- `npm run build` produces only HTML, CSS, fonts, images and `_headers`. The `build` test level checks it.
- Local browser tests use the pre-installed Chromium through `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` when set; CI
  installs its own with `npx playwright install --with-deps chromium`.
- Dependabot keeps the dev tools current; versions are pinned by the lockfile.

## Layout

```
specs/                 # source of truth
docs/adr/, docs/plans/ # decisions and plans
src/
  content/             # FR / EN texts (from specs/content.md)
  components/          # .astro components
  layouts/
  pages/               # / and /en/ routes, sitemap.xml, robots.txt
  styles/tokens.css    # design tokens (only place with hex values)
functions/api/contact.ts
public/fonts/, public/_headers
tests/unit/, tests/build/, tests/browser/
lighthouserc.json
```
