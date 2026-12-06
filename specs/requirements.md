# Requirements

Cross-cutting requirements for every page, FR and EN. "Every page" means every URL listed in
[content.md](content.md#site-map), including the 404 pages.

---

## Performance

### R-PERF-01 — Lighthouse 100, mobile

Every page scores 100 in the four Lighthouse categories (Performance, Accessibility, Best Practices, SEO) with the
mobile preset.
Test: `lighthouse`

- **EX-PERF-01a** — Given the production build served locally, when Lighthouse CI runs the mobile preset 5 times on
  every URL, then each category of the median run of each URL is 100 (assertion `minScore: 1`,
  `aggregationMethod: "median"`).

Measurement (decided by the owner on 2026-12-01): the median of 5 runs, the aggregation Lighthouse CI documents for
runner variance. On PR #3 a cold first run measured `benchmarkIndex` 959 (about half the usual) and a TBT of 2,480 ms
on a page with no JavaScript, while the other runs of the same job scored 100. Every run's metrics are printed in the
CI log, so a real regression stays visible.

### R-PERF-02 — Zero JavaScript by default

A page ships no JavaScript unless a requirement needs it. Allowed scripts are listed here: `/theme.js` only
(`R-THEME-01`, decided by the owner on 2026-12-03), under 1 kB, same origin, no inline script.
Test: `build`

- **EX-PERF-02a** — Given `dist/`, when every HTML file is scanned, then it contains no `<script>` element except
  `application/ld+json` and the scripts this requirement allows.
- **EX-PERF-02b** — Given the production site, when every page of `sitemap.xml` is fetched, then the served HTML
  contains no `<script src>` other than `/theme.js`, no `/cdn-cgi/` URL and every `mailto:` link in clear. Guards against
  Cloudflare features that rewrite pages at the edge (Email Address Obfuscation was found by a Semrush audit on
  2026-12-06 and turned off by the owner). Test: `deploy` (`npm run test:deploy`).

### R-PERF-03 — Page weight budget

Each page's HTML + CSS + fonts + images above the fold weighs at most **150 kB** compressed (a budget, to revise in
phase 2 if a direction needs more).
Test: `build`, `lighthouse` (resource budgets)

### R-PERF-04 — Self-hosted assets

Fonts are self-hosted WOFF2, subset to the characters used (Latin, French and Malagasy diacritics). Images are
served as AVIF with a WebP fallback, with explicit `width` and `height`. No request leaves the site's origin.
Test: `build`, `browser`

- **EX-PERF-04a** — Given any page loaded in the browser, when its network requests are listed, then every request
  goes to the site's own origin.

---

## Accessibility (WCAG 2.2 AA)

### R-A11Y-01 — No axe violation

Every page has zero axe violations (rule sets `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`,
`best-practice`).
Test: `browser`

- **EX-A11Y-01a** — Given any page, FR or EN, at 390 px and at 1280 px, when axe runs, then it reports 0 violations.

### R-A11Y-02 — Skip link

The first focusable element of every page is a "Skip to content" link that moves focus to `<main>`.
Test: `browser`

- **EX-A11Y-02a** — Given any page, FR or EN, when the user presses Tab once, then a visible link
  « Aller au contenu » / "Skip to content" has focus.
- **EX-A11Y-02b** — Given the skip link has focus, when the user presses Enter, then focus is on
  `<main id="content">`.

### R-A11Y-03 — Visible focus (2.4.7, 2.4.11, 2.4.13)

Every focusable element shows a focus indicator at least 2 px thick with a contrast of at least 3:1 against its
background, and is never fully hidden by sticky content.
Test: `browser`

- **EX-A11Y-03a** — Given any page, when the user tabs through every focusable element, then each one has a
  computed `outline` (or equivalent) of at least 2 px, and its bounding box is not covered by another element.

### R-A11Y-04 — Full keyboard use (2.1.1, 2.1.2)

Everything a mouse can do, the keyboard can do: navigation, language switch, form, links. No keyboard trap.
Test: `browser`, `manual`

- **EX-A11Y-04a** — Given the contact page, when the user fills and sends the form with the keyboard only, then
  the confirmation page is reached.
- **EX-A11Y-04b** — Given any page, when the user tabs forward through all elements, then focus comes back to the
  browser chrome (no trap) and the visual order follows the DOM order.

### R-A11Y-05 — Contrast (1.4.3, 1.4.11)

Text has a contrast of at least 4.5:1 (3:1 at 24 px, or 18.66 px bold, and above). Borders of inputs, icons and
other meaningful non-text elements have at least 3:1. Checked for each palette pair in `design.md`.
Test: `unit` (palette pairs), `browser` (axe)

### R-A11Y-06 — Semantic structure

Each page has one `<h1>`, headings in order without skipped levels, landmarks `header`, `nav`, `main`, `footer`,
and a `lang` attribute (`fr` or `en`). Text in the other language is marked with its own `lang`.
Test: `build`, `browser`

- **EX-A11Y-06a** — Given any built page, when its headings are listed, then there is exactly one `h1` and no level
  is skipped.

### R-A11Y-07 — Target size (2.5.8)

Every clickable target is at least 24 × 24 CSS px, or has enough spacing as defined by WCAG 2.5.8.
Test: `browser`

### R-A11Y-08 — Reflow and zoom (1.4.4, 1.4.10, 1.4.12)

Content is readable at 320 px wide and at 200 % zoom with no horizontal scroll, and survives the text spacing
overrides of 1.4.12.
Test: `browser`

- **EX-A11Y-08a** — Given any page at 320 px wide, when it is loaded, then `document.documentElement.scrollWidth`
  is not greater than 320.

### R-A11Y-09 — Images and visuals

Informative images have an `alt` text that says what they show; decorative images and drawings have `alt=""` or
`aria-hidden="true"`. Reconstructed project visuals say they are reconstructions.
Test: `build`, `manual`

---

## Motion

### R-MOTION-01 — Reduced motion

With `prefers-reduced-motion: reduce`, no element moves: no transition of position or scale, no View Transition
animation, no scroll-driven animation. Opacity fades of at most 150 ms are allowed.
Test: `browser`

- **EX-MOTION-01a** — Given a browser with reduced motion, when any page is loaded and navigated, then every
  running animation from `document.getAnimations()` changes only `opacity` and lasts 150 ms or less.

### R-MOTION-02 — Motion is light and optional

Animations use CSS and the View Transitions API only. No animation library. Content never waits for an animation
to be readable, and nothing flashes more than 3 times per second (2.3.1).
Test: `build` (no library in the bundle), `manual`

---

## SEO

### R-SEO-01 — Metadata

Every page has a unique `<title>` (≤ 60 characters), a unique meta description (≤ 160 characters), a canonical URL,
and Open Graph + Twitter tags with a 1200 × 630 share image in the page's language.
Test: `build`

- **EX-SEO-01a** — Given `dist/`, when all titles are collected, then no two pages share a title or a description.

### R-SEO-02 — Structured data

The home page has JSON-LD `ProfilePage` whose `mainEntity` is a `Person` (name, jobTitle, address locality and
country, `sameAs` LinkedIn, `knowsLanguage`, `knowsAbout`). The JSON-LD contains no phone number.
Test: `build`

### R-SEO-03 — Sitemap and robots

`sitemap.xml` lists every indexable page in both languages with their `xhtml:link` alternates. `robots.txt` allows
everything and points to the sitemap. The 404 pages are not in the sitemap and have `noindex`.
Test: `build`

### R-SEO-05 — One canonical domain

The site's canonical domain is `https://aina-raharison.dev` (bought by the owner on 2026-12-05, Q-01). Every absolute
URL the site publishes (canonical, hreflang, Open Graph image, JSON-LD, sitemap, robots) uses it. `www.` and
`aina-raharison.pages.dev` redirect to it with a 301 (set in the Cloudflare dashboard, test `deploy`).
Test: `build`, `deploy`

- **EX-SEO-05a** — Given `dist/`, when every HTML, XML and text file is scanned, then every absolute URL to the site
  starts with `https://aina-raharison.dev/` and none contains `pages.dev`.

### R-SEO-06 — llms.txt

`/llms.txt` presents the site to AI assistants in the llmstxt.org format: an `# Aina Raharison` title, a one-line
summary in a blockquote, then one Markdown section per language listing every indexable page (the routes of
`src/i18n/routes.json`) as `- [title](absolute URL): description`, taken from the pages' own titles and meta
descriptions so it never drifts. Served as `text/plain`, allowed by `robots.txt`. No phone number (`R-SEC-04`).
Test: `build`

- **EX-SEO-06a** — Given `dist/llms.txt`, when it is read, then it starts with `# Aina Raharison`, has a `> ` summary,
  and links every route of `routes.json` in both languages with an absolute `https://aina-raharison.dev/` URL.

### R-SEO-04 — Readable without JavaScript

Every text of the site is in the HTML served. With JavaScript disabled, every page shows its full content and
every link works.
Test: `browser`

- **EX-SEO-04a** — Given JavaScript disabled, when the home page is loaded, then the `h1` and the email link are
  visible.

---

## Languages

### R-I18N-01 — Two languages, paired pages

French is the default at `/`, English is under `/en/`. Every French page has an English twin and the reverse.
Test: `build`

- **EX-I18N-01a** — Given `dist/`, when the FR pages and the EN pages are paired by the routes table in
  `content.md`, then no page is left without its twin.

### R-I18N-02 — hreflang

Every page declares `hreflang="fr"`, `hreflang="en"` and `hreflang="x-default"` (pointing to the French page).
Test: `build`

### R-I18N-03 — Language switch

A link in the header leads to the same page in the other language. Its text is in the target language and it
carries `hreflang` and `lang`.
Test: `browser`

- **EX-I18N-03a** — Given `/projets/wordpress-rgaa/`, when the user follows the language link, then they land on
  `/en/projects/wordpress-rgaa/`.

### R-I18N-04 — No automatic redirect

The site never redirects by browser language: the visitor chooses.
Test: `deploy`

---

## Security

### R-SEC-01 — HTTPS and HSTS

All traffic is HTTPS. Every response carries
`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
Test: `deploy`

### R-SEC-02 — Strict CSP

Every HTML response carries a Content-Security-Policy with `default-src 'self'`, no `'unsafe-inline'` and no
`'unsafe-eval'` in `script-src`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`,
`form-action 'self'`. Any inline script or style allowed is listed by hash.
Test: `build` (the `_headers` file), `deploy`

- **EX-SEC-02a** — Given the `staging` preview, when the home page is fetched, then its CSP contains none of
  `unsafe-inline` (in `script-src`) and `unsafe-eval`.
- **EX-SEC-02b** — Given any page in the browser, when it loads, then the console shows no CSP violation.

### R-SEC-03 — Other headers

Every response carries `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a
`Permissions-Policy` that turns off camera, microphone, geolocation and payment (`interest-cohort` is left out:
FLoC was abandoned and browsers warn about the unknown feature in the console), and
`Cross-Origin-Opener-Policy: same-origin`.
Test: `deploy`

- **EX-SEC-03a** — Given production, when it is scanned by securityheaders.com and Mozilla Observatory, then both
  grade it A or better. Test: `manual` (after each production deploy).

### R-SEC-04 — No phone number

No phone number is published anywhere on the site, including the CV PDFs.
Test: `build`

- **EX-SEC-04a** — Given `dist/`, when every HTML, JS, XML, JSON, TXT and PDF file is scanned, then no string
  matches a phone pattern (`+261`, `032`/`033`/`034`/`038` followed by digits, `tel:`).

### R-SEC-05 — No secret in the client

No API key or token is in the repository or in `dist/`. The email API key is read only by the Pages Function from
the Cloudflare environment.
Test: `build` (secret patterns in `dist/`), CI secret scanning

### R-SEC-06 — No third party

No tracker, no cookie, no third-party script, font or image.
Test: `browser` (see EX-PERF-04a; `document.cookie` is empty)

---

## Content quality

### R-CONTENT-01 — No placeholder published

No placeholder from the spec (`[À CONFIRMER]`, `[CHIFFRE À CONFIRMER]`, `[TO CONFIRM]`, `TODO`, `lorem`) reaches the
production build.
Test: `build`

### R-CONTENT-02 — No invented figure

Every figure on the site (years, versions, scores, counts) comes from the CV, from the owner, or from a measure.
Test: `manual` (owner review in each content PR)

### R-CONTENT-03 — Scores are measured, not written

The scores shown on the home page and the colophon page are read at build time from the last Lighthouse CI and axe
reports, with their date. They are never typed by hand.
Test: `unit` (report reader), `build`

### R-CONTENT-04 — No offer of outside work during the current contract

While the owner is employed (Captivea, since February 2026), the site offers no freelance work: no "mission", "Odoo
project" or "freelance available" wording as an offer. It invites conversations about future full-remote roles only.
Past freelance work (2025 – 2026) stays in the career history. Decided by the owner on 2026-12-03.
Test: `build`

- **EX-CONTENT-04a** — Given `dist/`, when every HTML page is scanned, then none contains "mission", "projet Odoo" or
  "Odoo project" outside the career history.

### R-CONTENT-05 — Personal projects are labelled as such

A personal project is listed with the client projects but its facts box says "Projet personnel" / "Personal
project", not "anonymised client project". Decided by the owner on 2026-12-03 (Belote Gasy).
Test: `build`

- **EX-CONTENT-05a** — Given `/projets/belote-gasy/` and `/en/projects/belote-gasy/`, when the facts box is read, then
  the client fact is "Projet personnel" / "Personal project" and the page does not say "anonymisé" / "anonymised".
- **EX-CONTENT-05b** — Given the home page and the projects index, when the project count is read, then it matches the
  number of case studies (7).
- **EX-CONTENT-05c** — Given a personal project with a public repository (Belote Gasy:
  `https://github.com/AinaWalker/Belote-gasy`, public since 2026-12-05), when its page is read, then the facts box has
  a "Code source" / "Source code" link to it.
