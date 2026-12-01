# CLAUDE.md

Portfolio of Aina Raharison, full-stack Odoo developer. Built phase by phase; **each phase ends with the owner's
approval**. Current state: phase 1 (strategy and content) done, under review. See `docs/plans/roadmap.md`.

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

- Goal: permanent full-remote role first, missions second. Neutral tone ("open to conversations").
- Audience: Odoo partners and IT services companies in France, European start-ups, SMEs.
- FR at `/`, EN at `/en/`, hreflang + `x-default`.
- Contact shown: email `af.raharison@gmail.com` and LinkedIn only. **Never the phone number** (`R-SEC-04`).
- No invented figure: placeholders `[À CONFIRMER]` until the owner answers (`R-CONTENT-01`, `R-CONTENT-02`).
- Stack (to be confirmed in ADR 0001, phase 3): Astro static, native CSS tokens, self-hosted WOFF2, AVIF/WebP,
  Cloudflare Pages + Pages Function for the form (honeypot + time check + rate limit, Resend). Analytics: Cloudflare
  server-side only (no script, no cookie).
- No portrait of the owner. Freelance: "get in touch", no rate. Repo made public at launch.
- Design must not look like a template or AI-generated: no purple/blue gradients, glassmorphism, default Inter or
  Poppins, centred hero with two buttons, bento grid, identical project cards, emoji icons, gadget cursor; not the
  CV's navy + Inter style. Art direction: phase 2, on a Design canvas.

## Done means

- `npm run build` passes with no error or warning.
- Lighthouse CI mobile: 100 / 100 / 100 / 100 on every page.
- axe: 0 violations. Fully keyboard-usable, works with reduced motion.
- After deployment: A or better on securityheaders.com and Mozilla Observatory.

## Commands

None yet (no code before phase 3).
