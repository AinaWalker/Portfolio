# Specifications — Portfolio of Aina Raharison

This folder is the project's **source of truth** (Spec-Driven Development).

## Method: SDD + TDD

1. **Spec**: every requirement is written here with a stable id (`R-A11Y-02`, `R-SEC-04`…). No code is written for
   a requirement that is not in the spec.
2. **Examples**: every important requirement has concrete examples (`EX-…`) in *Given / When / Then* form,
   validated by the site owner.
3. **Tests (red)**: every example becomes an automated test whose name cites the ids
   (`R-A11Y-02 / EX-A11Y-02a: …`) and which fails first. The failing test is committed before the code.
4. **Code (green)**: the minimum code to make the test pass, then refactor with the tests still green.
5. **Never around the audit**: when a check fails (a Lighthouse score under 100, an axe violation), the cause is
   fixed. A test is never skipped, weakened or disabled to get green.

## Test levels

Each requirement says which level tests it (the `Test:` line).

| Level | Tool | Runs on |
|---|---|---|
| `unit` | Vitest | Pure logic: form validation, Pages Function, i18n helpers, `_headers` parser |
| `build` | Node script over `dist/` (no dependency) | Every built file: pairs FR/EN, hreflang, sitemap, JSON-LD, forbidden strings, page weight |
| `browser` | Playwright + `@axe-core/playwright` | Every page in Chromium, mobile viewport: axe, keyboard, focus, reduced motion, no-JS |
| `lighthouse` | Lighthouse CI, mobile preset | Every URL: 100 in the 4 categories |
| `deploy` | Header check script (`fetch`) | The `staging` preview and production |
| `manual` | Checklist in the PR | What tools cannot prove (screen reader pass, text review) |

All automated levels run in GitHub Actions and block the PR.

## Files

| File | Role |
|---|---|
| [`requirements.md`](requirements.md) | Cross-cutting requirements: performance, accessibility, motion, SEO, i18n, security |
| [`content.md`](content.md) | Site map, pages and texts (FR / EN) with their requirements |
| [`contact.md`](contact.md) | Contact form and its Pages Function |
| [`decisions.md`](decisions.md) | Decisions taken, with their reasons; open questions |
| [`design.md`](design.md) | Art direction D′: tokens, contrast pairs, type, layout, the signature line, motion |

## Status

| Version | Status |
|---|---|
| v0.1 | First draft from the owner's brief and CV (phase 1) |
| **v0.2** | Owner's answers included (Q-02 to Q-11). Case studies limited to CV facts. Only Q-01 (domain) still open |
