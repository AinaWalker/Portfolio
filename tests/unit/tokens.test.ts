import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrastRatio } from '../../src/lib/contrast';

// R-DESIGN-01 — every text/background pair allowed by specs/design.md meets its minimum.
const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

function tokens(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [, name, value] of block.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)) {
    out[name!] = value!;
  }
  return out;
}

const light = tokens(css.split('@media')[0]!);
const dark = { ...light, ...tokens(css.slice(css.indexOf('prefers-color-scheme: dark'))) };

const pairs: Array<[text: string, background: string, minimum: number]> = [
  ['content', 'surface', 4.5],
  ['muted', 'surface', 4.5],
  ['accent', 'surface', 4.5],
  ['content', 'tint', 4.5],
  ['accent', 'tint', 4.5],
  ['content', 'warm', 4.5],
  ['surface', 'accent', 4.5],
];

describe('R-DESIGN-01 / EX-DESIGN-01a: contrast of every allowed pair', () => {
  for (const [scheme, palette] of [['light', light], ['dark', dark]] as const) {
    for (const [text, background, minimum] of pairs) {
      it(`${scheme}: --${text} on --${background} is at least ${minimum}:1`, () => {
        expect(palette[text], `--${text} missing`).toBeDefined();
        expect(palette[background], `--${background} missing`).toBeDefined();
        expect(contrastRatio(palette[text]!, palette[background]!)).toBeGreaterThanOrEqual(minimum);
      });
    }
  }
});

describe('R-DESIGN-01 / EX-DESIGN-01b: focus ring contrast', () => {
  for (const [scheme, palette] of [['light', light], ['dark', dark]] as const) {
    for (const background of ['surface', 'tint']) {
      it(`${scheme}: --accent ring on --${background} is at least 3:1`, () => {
        expect(contrastRatio(palette.accent!, palette[background]!)).toBeGreaterThanOrEqual(3);
      });
    }
  }
});

describe('contrastRatio', () => {
  it('gives 21:1 for black on white and 1:1 for a colour on itself', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#2F3A8F', '#2F3A8F')).toBeCloseTo(1, 5);
  });
});
