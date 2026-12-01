import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/en/'];

for (const path of pages) {
  test(`R-A11Y-01 / EX-A11Y-01a: ${path} has no axe violation`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test(`R-A11Y-02 / EX-A11Y-02a and 02b: ${path} skip link reaches main`, async ({ page }) => {
    await page.goto(path);
    await page.keyboard.press('Tab');
    const skip = page.locator(':focus');
    await expect(skip).toHaveAttribute('href', '#content');
    await expect(skip).toBeVisible();
    await expect(skip).toHaveText(path.startsWith('/en/') ? 'Skip to content' : 'Aller au contenu');
    await page.keyboard.press('Enter');
    await expect(page.locator('main#content')).toBeFocused();
  });

  test(`R-SEO-04 / EX-SEO-04a: ${path} shows its title and email without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const noJs = await context.newPage();
    await noJs.goto(path);
    await expect(noJs.locator('h1')).toBeVisible();
    await expect(noJs.locator('a[href="mailto:af.raharison@gmail.com"]').first()).toBeVisible();
    await context.close();
  });
}
