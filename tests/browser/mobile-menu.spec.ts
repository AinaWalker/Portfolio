import { expect, test } from '@playwright/test';

const links = 'header nav ul a';
const menu = 'header nav summary';

test('R-PAGE-09 / EX-PAGE-09a: on a phone the links fold into a Menu button and the header takes one line', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator(menu)).toBeVisible();
  await expect(page.locator(menu)).toHaveAccessibleName('Menu');
  for (const link of await page.locator(links).all()) await expect(link).toBeHidden();
  const header = await page.locator('header.header').boundingBox();
  expect(header!.height).toBeLessThanOrEqual(80);
});

test('R-PAGE-09 / EX-PAGE-09b: the Menu button opens with the keyboard and Tab reaches the first link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/');
  await page.locator(menu).focus();
  await page.keyboard.press('Enter');
  const all = page.locator(links);
  await expect(all).toHaveCount(5);
  for (const link of await all.all()) await expect(link).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(all.first()).toBeFocused();
});

test('R-PAGE-09 / EX-PAGE-09c: on a desktop the links are shown and there is no Menu button', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator(menu)).toBeHidden();
  const all = page.locator(links);
  await expect(all).toHaveCount(5);
  for (const link of await all.all()) await expect(link).toBeVisible();
});
