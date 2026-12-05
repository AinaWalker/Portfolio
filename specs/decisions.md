# Decisions

## Product decisions (2026-12-01)

| Question | Decision |
|---|---|
| Goal | A permanent full-remote position. Freelance missions paused while under contract at Captivea (2026-12-03, `R-CONTENT-04`) |
| Tone about the job search | Neutral: "open to conversations". The owner works at Captivea |
| Audience | Odoo partners and IT services companies in France, European start-ups, SMEs as direct clients |
| Languages | French (default, `/`) and English (`/en/`), with hreflang and `x-default` → French |
| Contact details shown | The CV email and LinkedIn only. Never the phone number |
| Case studies | 3 long (Odoo e-commerce, veterinary points of sale, RGAA WordPress), 3 short (real estate, members app, BIM) |
| Client visuals | Reconstructions with a fictional brand, no screenshots |
| Portrait | None: no photo or drawing of the owner on the site (Q-07) |
| Time zone | Stated as "Madagascar time (UTC+3), 1 to 2 hours ahead of Paris" (Q-02) |
| Freelance | Not offered while under contract (`R-CONTENT-04`); past freelance work stays in the career history |
| Source code | Repository private during development, made public at launch; the colophon links to it (Q-09) |
| Git workflow | As in `belote-gasy`: `main`, `staging`, one branch per change, PR to `staging` |
| Method | SDD + TDD (see [README.md](README.md)) |

## Technical decisions (to be detailed in `docs/adr/0001`, phase 3)

| Topic | Decision | Reason |
|---|---|---|
| Framework | Astro, static output | HTML with zero JavaScript by default, built-in i18n routing, `astro:assets` for AVIF/WebP |
| Hosting | Cloudflare Pages | Free, `_headers` file, preview per branch (`staging`), Functions for the form, custom domain |
| CSS | Native CSS with custom properties as tokens, no Tailwind | No dependency; readable tokens shown on the colophon page |
| Contact spam | Honeypot + minimum time + Cloudflare rate limit; **no Turnstile at first** | Turnstile is a third-party script: harder strict CSP, risk on Lighthouse Best Practices. Kept in reserve if spam gets through |
| Email | Resend API from the Pages Function | Free up to 3,000 emails a month; key stays server-side |
| Analytics | Cloudflare's server-side traffic analytics only (no script, no cookie). Needs the custom domain on Cloudflare | Keeps zero JS, strict CSP and Lighthouse 100; no consent banner. Google Analytics rejected: cookies, consent banner, third-party script, lower scores (Q-10) |
| Domain | `aina-raharison.com`, bought by the owner on 2026-12-05, DNS on Cloudflare, Pages custom domain (apex and `www.`). `*.pages.dev` stays as the preview host and redirects to the domain in production (`R-SEO-05`) | Q-01 |
| Scores on the site | Read at build time from the last CI reports | `R-CONTENT-03`: never typed by hand |

## Open questions

Answers replace the `[À CONFIRMER]` placeholders in [content.md](content.md).

| Id | Question | Status |
|---|---|---|
| Q-01 | Domain name: which one to buy before phase 5? | answered: `aina-raharison.com` (2026-12-05) |
| Q-02 | Time difference to state | answered: Madagascar time |
| Q-03 | Freelance: day rate or "get in touch"? | answered: get in touch |
| Q-04 | Per project: employer, year, sector, figures, technical choices | answered: not known. Case studies use CV facts only (`R-PAGE-04`) |
| Q-05 | Is the split "3 long + 3 short" right? | answered: yes |
| Q-06 | Personal sentence | answered: "where art and technique meet" |
| Q-07 | Portrait? | answered: none |
| Q-08 | Sketches to scan? | answered: none (drew as a child, no longer draws). Hand-drawn style is built |
| Q-09 | Repository public? | answered: public at launch |
| Q-10 | Analytics? | answered: Cloudflare server-side, no script |
| Q-11 | Reply time | answered: within 48 hours |
