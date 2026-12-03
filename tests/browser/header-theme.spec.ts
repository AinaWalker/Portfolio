import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const path of ['/', '/en/', '/projets/odoo-ecommerce/']) {
  test(`R-PAGE-08 / EX-PAGE-08a: ${path} header is fixed at the top after scrolling`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(150);
    const box = await page.locator('header.header').boundingBox();
    expect(box, 'header rendered').not.toBeNull();
    expect(Math.round(box!.y)).toBe(0);
    await expect(page.locator('header.header')).toBeInViewport();
  });
}

test('R-PAGE-08 / EX-PAGE-08b: a focused link far down the page is not under the header', async ({ page }) => {
  await page.goto('/');
  const target = page.locator('footer a').first();
  await target.focus();
  await page.waitForTimeout(150);
  const header = await page.locator('header.header').boundingBox();
  const link = await target.boundingBox();
  expect(link!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});

test('R-THEME-01 / EX-THEME-01a: the switch turns a light page dark, with no axe violation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const button = page.locator('header button[aria-pressed]');
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await expect(button).toHaveText('Thème sombre');
  const size = await button.boundingBox();
  expect(size!.height).toBeGreaterThanOrEqual(24);
  await button.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe('rgb(21, 23, 28)');
  const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('R-THEME-01: on a dark device the switch turns the page light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/en/');
  const button = page.locator('header button[aria-pressed]');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(button).toHaveText('Dark theme');
  await button.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(242, 241, 236)');
});

test('R-THEME-01 / EX-THEME-01b: the choice is kept on the next page, from the first paint', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.locator('header button[aria-pressed]').click();
  await page.goto('/a-propos/');
  // Read before any later script could run: the attribute must already be set by the head script.
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(21, 23, 28)');
});

test('R-THEME-01 / EX-THEME-01c: without JavaScript no theme button is shown', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('header button[aria-pressed]')).toBeHidden();
  await context.close();
});
