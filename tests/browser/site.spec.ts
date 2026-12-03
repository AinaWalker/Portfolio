import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import routes from '../../src/i18n/routes.json' with { type: 'json' };

// Every routed page, in both languages (R-I18N-01).
const pages = Object.values(routes).flatMap((r) => [r.fr, r.en]);
const twins = Object.values(routes).flatMap((r) => [[r.fr, r.en], [r.en, r.fr]] as const);
const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function standaloneLinks(page: Page) {
  // Links that are not inline in a sentence: WCAG 2.5.8 exempts inline links.
  return page.locator('a').evaluateAll((links) =>
    links
      .filter((a) => {
        const parent = a.parentElement;
        if (!parent || a.classList.contains('skip')) return false;
        const own = (a.textContent ?? '').trim().length;
        const siblingsText = [...parent.childNodes]
          .filter((n) => n.nodeType === Node.TEXT_NODE)
          .map((n) => (n.textContent ?? '').trim())
          .join('').length;
        return siblingsText === 0 || own === (parent.textContent ?? '').trim().length;
      })
      .map((a) => {
        const r = a.getBoundingClientRect();
        return { text: (a.textContent ?? '').trim(), width: r.width, height: r.height };
      }),
  );
}

for (const path of pages) {
  test.describe(path, () => {
    test(`R-A11Y-01 / EX-A11Y-01a: no axe violation in dark mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });

    test('R-A11Y-03 / EX-A11Y-03a: every focusable element shows a 2 px focus indicator', async ({ page }) => {
      await page.goto(path);
      // Tabbable elements only: hidden inputs, tabindex="-1" (the honeypot) and the links of a closed mobile menu
      // (R-PAGE-09) are not in the tab order; the menu's <summary> is.
      const count = await page
        .locator('a[href], button, summary, input:not([type="hidden"]):not([tabindex="-1"]), select, textarea, [tabindex="0"]')
        .filter({ visible: true })
        .count();
      for (let i = 0; i < count; i++) {
        await page.keyboard.press('Tab');
        const outline = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) return null;
          const s = getComputedStyle(el);
          return { tag: el.outerHTML.slice(0, 60), width: Number.parseFloat(s.outlineWidth), style: s.outlineStyle };
        });
        expect(outline, `focus lost after ${i + 1} Tab`).not.toBeNull();
        expect(outline!.style, outline!.tag).not.toBe('none');
        expect(outline!.width, outline!.tag).toBeGreaterThanOrEqual(2);
      }
    });

    test('R-A11Y-07: standalone links are at least 24 × 24 px', async ({ page }) => {
      await page.goto(path);
      for (const link of await standaloneLinks(page)) {
        expect(link.height, link.text).toBeGreaterThanOrEqual(24);
        expect(link.width, link.text).toBeGreaterThanOrEqual(24);
      }
    });

    test('R-A11Y-08 / EX-A11Y-08a: no horizontal scroll at 320 px', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });

    test('R-MOTION-01 / EX-MOTION-01a and EX-DESIGN-07a: nothing moves with reduced motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const running = await page.evaluate(() =>
        document.getAnimations().filter((a) => {
          const effect = a.effect as KeyframeEffect | null;
          const props = effect?.getKeyframes().flatMap((k) => Object.keys(k)) ?? [];
          const moving = props.some((p) => !['offset', 'easing', 'composite', 'computedOffset', 'opacity'].includes(p));
          const duration = Number(effect?.getComputedTiming().duration ?? 0);
          return moving || duration > 150;
        }).length,
      );
      expect(running).toBe(0);
    });

    test('R-DESIGN-04: body text at least 18 px, notes at least 14 px', async ({ page }) => {
      await page.goto(path);
      const sizes = await page.locator('main p, main li, main dd, main dt, footer a, footer p').evaluateAll((els) =>
        els
          .filter((el) => (el.textContent ?? '').trim())
          .map((el) => ({
            text: (el.textContent ?? '').trim().slice(0, 40),
            note: !!el.closest('.note') || el.classList.contains('note'),
            size: Number.parseFloat(getComputedStyle(el).fontSize),
          })),
      );
      for (const s of sizes) expect(s.size, s.text).toBeGreaterThanOrEqual(s.note ? 14 : 18);
    });
  });
}

for (const [from, to] of twins) {
  test(`R-I18N-03 / EX-I18N-03a: language link on ${from} leads to ${to}`, async ({ page }) => {
    await page.goto(from);
    const menu = page.locator('header nav summary');
    if (await menu.isVisible()) await menu.click(); // R-PAGE-09: on a phone the link is in the menu
    const lang = to.startsWith('/en/') ? 'en' : 'fr';
    await page.locator(`header a[hreflang="${lang}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${to.replace(/\//g, '\\/')}$`));
  });
}

test('R-PAGE-03 / EX-PAGE-03a: email and LinkedIn visible without scrolling on the home page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    await expect(page.locator('main a[href^="mailto:"]').first()).toBeInViewport();
    await expect(page.locator('main a[href*="linkedin.com"]').first()).toBeInViewport();
  }
});

for (const [path, home] of [['/page-qui-n-existe-pas/', '/'], ['/en/missing-page/', '/en/']] as const) {
  test(`P-404: ${path} answers 404 with a way back`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator(`main a[href="${home}"]`)).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}

for (const path of ['/contact/merci/', '/en/contact/thanks/']) {
  test(`P-THANKS: ${path} is reachable, not indexed and has no axe violation`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}
