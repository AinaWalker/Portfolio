# Design

Art direction **D′ — Trait exact** (chosen by the owner on 2026-12-01, with indigo as the accent). The canvas with the
explorations (A, B, C, moodboard, D, D′) is the visual reference; this file is the source of truth.

## Idea

One signature: a hand-drawn line that straightens, snaps to the grid and becomes the delivered screen — "where art
and technique meet". Everything else stays quiet.

- The line appears **once per page**: in the page header (home) and at the top of each case study.
- The grid is visible **only where the line snaps**, never across the whole page.
- The accent colour marks **one thing at a time**: the snap point, the current link, the focus.
- Colour lives in the **content layer**: flat tints behind reconstructed screens and on the hovered project row.

Not used, on purpose: big numerals as decoration, `01 / 02` markers on non-sequential content, gradients, glass or
blur, emoji, custom cursor, bento grid, identical project cards.

---

## Tokens

Custom properties on `:root`. Dark values apply under `@media (prefers-color-scheme: dark)` unless the visitor chose
light, and always when the visitor chose dark (`R-THEME-01`).

### Colour

| Token | Role | Light | Dark |
|---|---|---|---|
| `--surface` | Page background | `#F2F1EC` tracing paper | `#15171C` ink |
| `--content` | Text, the line | `#15171C` | `#ECEAE3` |
| `--muted` | Notes, metadata | `#5A5D66` | `#A3A5AD` |
| `--accent` | Snap point, links on hover, focus ring, arrows | `#2F3A8F` indigo ink | `#9AA5F2` |
| `--tint` | Flat fill: reconstructed screens, hovered row | `#DADDF2` | `#262B52` |
| `--warm` | Secondary flat fill (screen details) | `#F1CF8E` vanilla | `#4A3B1E` |
| `--rule` | Grid lines, row separators (decor only) | `#C9C7BE` | `#2C2F38` |

### R-DESIGN-01 — Contrast of every pair

Every text/background pair used on the site meets WCAG AA. The pairs below are the only ones allowed for text.
Test: `unit` (computes each ratio from the tokens file), `browser` (axe)

| Pair | Light | Dark | Minimum |
|---|---|---|---|
| `--content` on `--surface` | 15.9:1 | 14.9:1 | 4.5 |
| `--muted` on `--surface` | 5.8:1 | 7.3:1 | 4.5 |
| `--accent` on `--surface` | 8.8:1 | 7.7:1 | 4.5 |
| `--content` on `--tint` | 13.3:1 | 11.3:1 | 4.5 |
| `--accent` on `--tint` | 7.4:1 | 5.8:1 | 4.5 |
| `--content` on `--warm` | 12.0:1 | 9.0:1 | 4.5 |
| `--surface` on `--accent` (inverted button) | 8.8:1 | 7.7:1 | 4.5 |

`--rule` is decoration only and never carries meaning (1.5:1 light, 1.3:1 dark).

- **EX-DESIGN-01a** — Given the tokens file, when the unit test computes each pair of the table in light and dark,
  then every ratio is at least its minimum.
- **EX-DESIGN-01b** — Given the focus ring in `--accent`, when it is drawn on `--surface` or `--tint`, then its
  contrast is at least 3:1 (`R-A11Y-03`).

### R-DESIGN-02 — No gradient, no glass

No `linear-gradient`, `radial-gradient`, `conic-gradient`, `backdrop-filter` or `filter: blur` in the built CSS.
Test: `build`

- **EX-DESIGN-02a** — Given `dist/`, when every CSS file and `style` attribute is scanned, then none of those
  functions appears.

### R-DESIGN-03 — Colours come from tokens

Components use only the custom properties above; no raw hex value outside the tokens file.
Test: `build` (lint of `src/`)

---

## Type

| Use | Family | Weight / axes | Size (mobile → desktop) |
|---|---|---|---|
| Page title (h1) | Archivo | 700, `wdth` 87 | `clamp(2.5rem, 1.6rem + 4vw, 4.125rem)` (40 → 66 px), line-height 1.04 |
| Section title (h2) | Archivo | 700, `wdth` 87 | `clamp(1.75rem, 1.3rem + 2vw, 2.5rem)` (28 → 40 px) |
| Project name | Big Shoulders Display | 800, uppercase | `clamp(1.625rem, 1.3rem + 1.2vw, 2rem)` (26 → 32 px) |
| Body | Atkinson Hyperlegible Next | 400 / 600 | `1.125rem` (18 px), line-height 1.6, max 68 characters |
| Notes, metadata | JetBrains Mono | 400 | `0.875rem` (14 px) |

### R-DESIGN-04 — Minimum sizes

Body text is at least 18 px and notes at least 14 px at every width. Big Shoulders is used only for short labels
(project names, ≤ 4 words), never for a sentence.
Test: `browser` (computed sizes of `p`, `li`, `dd` and `.note`)

### R-DESIGN-05 — Fonts

Four families, self-hosted WOFF2, subset to Latin with French diacritics, `font-display: swap`. Only the body and
title fonts are preloaded. Total font weight is part of the page budget (`R-PERF-03`).
Test: `build`

---

## Layout

- Grid: 12 columns, 24 px gutter, 96 px margins from 1280 px; 4 columns, 16 px gutter, 20 px margins on mobile.
- Content width: body text at most 68 characters; the page title over at most 8 columns.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 — tokens `--space-1` to `--space-10`.
- Corners: square (0) everywhere, except focus rings (2 px outline offset).
- Projects: a list of rows (name, stack note, arrow), not cards. The hovered or focused row takes `--tint`.

### R-DESIGN-06 — The line

The signature line is an inline SVG with `aria-hidden="true"`, drawn with `--content`, its snap point in `--accent`.
It appears at most once per page.
Test: `build` (06a), `browser` (06b)

- **EX-DESIGN-06a** — Given any built page, when its SVGs with the class `trait` are counted, then there are at most
  one, and it has `aria-hidden="true"`.
- **EX-DESIGN-06b** — Given a case study with a reconstructed screen, on a page 1,280 px wide, when the line is drawn,
  then the end of its main stroke touches the left edge of the screen (within 2 px): the line becomes the screen, with
  no gap between them.

---

## Motion

### R-DESIGN-07 — The line draws once

When the line enters the viewport, its sketch strokes draw (`stroke-dashoffset`, 900 ms, ease-out), then the
straight part and the screen appear (300 ms). Page changes use View Transitions (200 ms cross-fade). Nothing else
moves. With `prefers-reduced-motion: reduce`, the line is shown already drawn and transitions are instant
(`R-MOTION-01`).
Test: `browser`

- **EX-DESIGN-07a** — Given reduced motion, when the home page loads, then the line's `stroke-dashoffset` is 0
  and no animation is running on it.

---

## Polish (asked by the owner on 2026-12-14)

### R-DESIGN-08 — Line breaks

Titles break into lines of balanced length (`text-wrap: balance`) and paragraphs avoid a lone last word
(`text-wrap: pretty`). A short label that names one thing, such as the job title in the home page eyebrow, never breaks
inside itself.
Test: `browser`

- **EX-DESIGN-08a** — Given any page, when the computed style of its `h1` and `h2` is read, then `text-wrap-style` is
  `balance`; for its paragraphs it is `pretty`.
- **EX-DESIGN-08b** — Given the home page on a phone, when the eyebrow is laid out, then the job title
  ("Développeur Odoo full-stack" / "Full-stack Odoo developer") sits on one line.

### R-DESIGN-09 — One left edge per section

Inside a section, the blocks start on the section's left edge, the same as its title and the rules: no block is
indented on its own.
Test: `browser`

- **EX-DESIGN-09a** — Given the home page, when the first heading of "Au-delà d'Odoo" / "Beyond Odoo" and the first
  heading of the Odoo list are measured, then their left edges are the same (within 1 px), on a phone and on a desktop.

### R-DESIGN-10 — The arrow of a project row stays on the name's line

On a phone, in every list of project rows (home and projects page), the arrow sits on the right of the project name's
first line, never alone on a line below.
Test: `browser`

- **EX-DESIGN-10a** — Given the home page and the projects page on a phone, when each project row is laid out, then
  the top of its arrow is within the first line of its name, and the arrow is right of the name.

---

## Header and theme (decided by the owner on 2026-12-03)

### R-PAGE-08 — Header fixed after a short scroll

The header is sticky at the top of the page with the page background behind it. Where scroll-driven animations are
supported, it scrolls away during the first 128 px of scroll and slides back down from the top between 192 and 320 px,
then stays fixed; elsewhere it is simply sticky. With reduced motion it is sticky with no animation (`R-MOTION-01`).
`scroll-padding-top` keeps any focused element below it (WCAG 2.4.11). No JavaScript.
Test: `browser`

- **EX-PAGE-08a** — Given any page scrolled down by 1,200 px, when the header is measured, then its top is at 0 and it
  is visible.
- **EX-PAGE-08b** — Given the home page scrolled down, when the keyboard moves focus to a link far down the page, then
  the link is not under the header.

### R-PAGE-09 — Menu button on mobile

Below 900 px the navigation folds into a menu button so the sticky header takes one line: the name, the theme button
and a "Menu" button with a three-line icon. It is a native `<details>` / `<summary>` (no JavaScript, keyboard and
screen-reader support built in); opening it shows the five links in a column under the header. The location note is
not shown in the mobile header (the home page's practical line already gives it). From 900 px the links are always
shown and the menu button is hidden, where the browser supports `::details-content`; elsewhere the menu button stays.
Decided by the owner on 2026-12-03.
Test: `browser`

- **EX-PAGE-09a** — Given a page 390 px wide, when it loads, then the links are hidden, a "Menu" button is visible and
  the header is at most 80 px high.
- **EX-PAGE-09b** — Given that page, when the visitor focuses the menu button and presses Enter, then the five links
  are visible and the next Tab reaches the first one.
- **EX-PAGE-09c** — Given a page 1,280 px wide, when it loads, then the five links are visible and no menu button is
  visible.

### R-THEME-01 — Light / dark switch

A button in the header switches between the light and dark themes. On a first visit the theme follows the device
(`prefers-color-scheme`); once the visitor switches, the choice is kept in `localStorage` and applied before the first
paint on every page. The button is a real `<button>` with `aria-pressed`, at least 24 × 24 px. It shows a small line
icon that follows the theme: a moon in the light theme, a sun in the dark theme (changed by the owner on 2026-12-03).
Its accessible name stays "Thème sombre" / "Dark theme" (visually hidden text), so `aria-pressed` says whether the
dark theme is on. Without JavaScript the button is not shown and the theme follows the device. All contrast pairs of
`R-DESIGN-01` hold in both themes.
Test: `browser`

- **EX-THEME-01a** — Given a light device, when the visitor presses the button, then `<html>` gets `data-theme="dark"`,
  the button has `aria-pressed="true"`, and axe reports no violation.
- **EX-THEME-01b** — Given the visitor chose dark, when they open another page, then that page is dark from the first
  paint.
- **EX-THEME-01c** — Given JavaScript disabled, when a page loads, then no theme button is visible.
- **EX-THEME-01d** — Given a light page, when the visitor looks at the button, then it shows a moon and no text; when
  they press it, it shows a sun.

## Status

| Version | Status |
|---|---|
| **v0.1** | D′ with indigo accent, from the phase 2 canvas. Prototypes (home, case study, desktop and mobile) validated by the owner |
| **v0.2** | Polish after launch: the case-study line meets its screen (EX-DESIGN-06b), line breaks, one left edge, project-row arrows (R-DESIGN-08 to 10) |
