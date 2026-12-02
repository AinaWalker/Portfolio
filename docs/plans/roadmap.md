# Plan — Roadmap

> Status: phases 1–3 done and merged into `staging` (CI green). **Phase 4 done locally** on `feature/phase-4-pages`
> (all pages FR / EN, contact function, CV PDFs, security headers, share images), waiting for the owner's approval to
> push. Phase 5 (deployment) needs the owner's Cloudflare account. (2026-12-01)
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
