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

Custom properties on `:root`, overridden under `@media (prefers-color-scheme: dark)`. No theme switch on the site.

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
Test: `build`

- **EX-DESIGN-06a** — Given any built page, when its SVGs with the class `trait` are counted, then there are at most
  one, and it has `aria-hidden="true"`.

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

## Status

| Version | Status |
|---|---|
| **v0.1** | D′ with indigo accent, from the phase 2 canvas. Prototypes (home, case study, desktop and mobile) validated by the owner |
