# CLAUDE.md

Portfolio of Aina Raharison, full-stack Odoo developer. Built phase by phase; **each phase ends with the owner's
approval**. Current state: live on https://aina-raharison.dev (production = `main`; previews on `*.aina-raharison.pages.dev`); phase 5 open items
(domain, rate limit, public repo) in `docs/plans/roadmap.md`.

## Method: SDD + TDD (as in the owner's `belote-gasy` repository)

- `specs/` is the source of truth. No code for a requirement that is not in `specs/`.
- Cycle: spec with id (`R-…`) → examples (`EX-…`, Given / When / Then, validated by the owner) → failing test whose
  name cites the ids → minimum code → refactor.
- Commit the failing test before the code that makes it pass.
- Never skip, weaken or disable a test or an audit to get green: find and fix the cause.
- Test levels: `unit` (Vitest), `build` (Node script over `dist/`), `browser` (Playwright + axe), `lighthouse`
  (Lighthouse CI mobile), `deploy` (headers on the preview), `manual`. See `specs/README.md`.

## Workflow

- Branches: `main` (production), `staging` (preview). One branch per change (`feature/`, `fix/`, `content/`,
  `docs/`, `chore/`, `refactor/`, `test/`) and a PR to `staging`.
- **Never push, open a PR or deploy without the owner's explicit approval.**
- **Ask before installing any dependency**, stating its weight and use.
- Commits: English, imperative, short, one per logical step. No mention of assistant tools, no co-author line.
- Everything in the repo is in English, except the site's texts (FR / EN).

## Validated decisions

- Goal: permanent full-remote role. **No freelance or Odoo work offered while under contract at Captivea**
  (`R-CONTENT-04`). Neutral tone ("open to conversations").
- Audience: Odoo partners and IT services companies in France, European start-ups, SMEs.
- FR at `/`, EN at `/en/`, hreflang + `x-default`.
- Contact shown: email `af.raharison@gmail.com` and LinkedIn only. **Never the phone number** (`R-SEC-04`).
- No invented figure: placeholders `[À CONFIRMER]` until the owner answers (`R-CONTENT-01`, `R-CONTENT-02`).
- Stack (to be confirmed in ADR 0001, phase 3): Astro static, native CSS tokens, self-hosted WOFF2, AVIF/WebP,
  Cloudflare Pages + Pages Function for the form (honeypot + time check + rate limit, Resend). Analytics: Cloudflare
  server-side only (no script, no cookie).
- No portrait of the owner. Freelance: not offered for now. Repo made public at launch.
- Design must not look like a template or AI-generated: no purple/blue gradients, glassmorphism, default Inter or
  Poppins, centred hero with two buttons, bento grid, identical project cards, emoji icons, gadget cursor; not the
  CV's navy + Inter style.
- Art direction **D′ — Trait exact** (`specs/design.md`): one signature, a sketched line that snaps to the grid and
  becomes the delivered screen, once per page. Tracing paper `#F2F1EC` / ink `#15171C`, accent indigo `#2F3A8F`
  (dark: `#9AA5F2`), flat tints indigo `#DADDF2` and vanilla `#F1CF8E`. Archivo (titles), Atkinson Hyperlegible Next
  (body, 18 px min), JetBrains Mono (notes, 14 px min), Big Shoulders Display (project names only). Dark mode by
  `prefers-color-scheme` plus a light / dark switch (`R-THEME-01`, `/theme.js`, the only script). Header sticky after a
  short scroll, CSS only (`R-PAGE-08`); on mobile the links fold into a native `<details>` menu (`R-PAGE-09`). No gradient, glass, decorative numerals or `01/02` markers.
- Design canvas (private): https://claude.ai/artifact/6W6JSkEHzyw8qJyZvBnA5x

## Done means

- `npm run build` passes with no error or warning.
- Lighthouse CI mobile: 100 / 100 / 100 / 100 on every page.
- axe: 0 violations. Fully keyboard-usable, works with reduced motion.
- After deployment: A or better on securityheaders.com and Mozilla Observatory.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run test:unit` | Vitest (`tests/unit/`) |
| `npm run build` | `astro check` + `astro build` to `dist/` |
| `npm run test:build` | Build checks over `dist/` (`tests/build/check-dist.mjs`) |
| `npm run test:browser` | Playwright + axe (`tests/browser/`), serves `dist/` with `tests/browser/serve.mjs` |
| `npm run test:lighthouse` | Lighthouse CI, mobile, 100 required in the 4 categories |
| `npm test` | Unit, build, build checks and browser tests |
| `npm run cv` | Prints `cv/cv-fr.html` and `cv/cv-en.html` (phone-free) to `public/**/cv-aina-raharison.pdf` |
| `npm run og` | Renders the share images `public/og/og-{fr,en}.png` |

In this cloud container, run browser tests with
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` and Lighthouse with
`CHROME_PATH` set to the same path. CI (`.github/workflows/ci.yml`) runs every level on each PR.

## Code conventions

- Texts live in `src/content/*.ts` (FR and EN side by side), routes in `src/i18n/routes.json`, UI strings in
  `src/i18n/ui.ts`. Every new route gets both languages (`R-I18N-01`).
- Colours only through the custom properties of `src/styles/tokens.css` (`R-DESIGN-03`); no inline `style=""`
  (`R-SEC-02`); no client-side JavaScript except `public/theme.js` (`R-PERF-02`).
- The contact form posts to `functions/api/contact.ts` (Cloudflare Pages Function); its logic and tests live in
  `src/lib/contact.ts` and `tests/unit/contact.test.ts`. Secrets: `RESEND_API_KEY`, `CONTACT_TO`, `FORM_SECRET` in
  Cloudflare only. `functions/` holds route files only: helpers go in `src/lib/`.
- `public/_headers` sets the CSP and security headers; `tests/browser/serve.mjs` applies it so browser tests run
  under the real CSP.
- Fonts are subset WOFF2 files in `public/fonts/` (see its `LICENSE.md`); re-subset with `pyftsubset` if a page needs
  new characters.
