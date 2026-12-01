# Decisions

## Product decisions (2026-12-01)

| Question | Decision |
|---|---|
| Goal | A permanent full-remote position first, freelance missions second |
| Tone about the job search | Neutral: "open to conversations". The owner works at Captivea |
| Audience | Odoo partners and IT services companies in France, European start-ups, SMEs as direct clients |
| Languages | French (default, `/`) and English (`/en/`), with hreflang and `x-default` → French |
| Contact details shown | The CV email and LinkedIn only. Never the phone number |
| Case studies | 3 long (Odoo e-commerce, veterinary points of sale, RGAA WordPress), 3 short (real estate, members app, BIM) |
| Client visuals | Reconstructions with a fictional brand, no screenshots |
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
| Analytics | None by default | No cookie banner, no third party (Q-10) |
| Scores on the site | Read at build time from the last CI reports | `R-CONTENT-03`: never typed by hand |

## Open questions

Answers replace the `[À CONFIRMER]` placeholders in [content.md](content.md).

| Id | Question | Status |
|---|---|---|
| Q-01 | Domain name: existing one, or preference (`ainaraharison.dev`, `aina-raharison.com`…)? | open |
| Q-02 | Time difference and usual working hours to state | open |
| Q-03 | Freelance: show a day rate or availability, or only "get in touch"? | open |
| Q-04 | Per project: employer, year, sector that can be named, real figures, key technical choices | open |
| Q-05 | Is the split "3 long + 3 short" right? | open |
| Q-06 | Personal sentence for "Away from the keyboard" | open |
| Q-07 | Portrait: CV photo, drawn self-portrait, or none? | open |
| Q-08 | Sketches or notebooks to scan? | open |
| Q-09 | Will this repository become public, so the colophon page links to the code? | open |
| Q-10 | Analytics: none, or Cloudflare Web Analytics (no cookie)? | open |
| Q-11 | Usual reply time, shown on the contact page | open |
