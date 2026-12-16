import { expect, test } from '@playwright/test';
import routes from '../../src/i18n/routes.json' with { type: 'json' };

// Polish of the art direction (specs/design.md, R-DESIGN-06 and R-DESIGN-08 to 10).
const pages = Object.values(routes).flatMap((r) => [r.fr, r.en]);
const caseStudies = ['odoo-ecommerce', 'odoo-points-de-vente-veterinaires', 'wordpress-rgaa'].flatMap((slug) => {
  const r = routes[`project-${slug}` as keyof typeof routes];
  return [r.fr, r.en];
});
const isMobile = () => test.info().project.name === 'mobile';

for (const path of caseStudies) {
  test(`R-DESIGN-06 / EX-DESIGN-06b: on ${path} the line ends on the left edge of the screen`, async ({ page }) => {
    test.skip(isMobile(), 'desktop layout: the line and the screen side by side');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    const { end, screen } = await page.evaluate(() => {
      const path = document.querySelector<SVGPathElement>('svg.trait path.main')!;
      const p = path.getPointAtLength(path.getTotalLength());
      const m = path.getScreenCTM()!;
      const r = document.querySelector('figure [role="img"]')!.getBoundingClientRect();
      return { end: { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f }, screen: { left: r.left, top: r.top, bottom: r.bottom } };
    });
    expect(Math.abs(end.x - screen.left)).toBeLessThanOrEqual(2);
    expect(end.y).toBeGreaterThan(screen.top);
    expect(end.y).toBeLessThan(screen.bottom);
  });
}

for (const path of pages) {
  test(`R-DESIGN-08 / EX-DESIGN-08a: ${path} balances its titles and keeps paragraphs pretty`, async ({ page }) => {
    await page.goto(path);
    const styles = await page.evaluate(() => ({
      titles: [...document.querySelectorAll('h1, h2')].map((el) => getComputedStyle(el).getPropertyValue('text-wrap-style')),
      paragraphs: [...document.querySelectorAll('main p')].map((el) => getComputedStyle(el).getPropertyValue('text-wrap-style')),
    }));
    expect(styles.titles.length).toBeGreaterThan(0);
    for (const s of styles.titles) expect(s).toBe('balance');
    for (const s of styles.paragraphs) expect(s).toBe('pretty');
  });
}

const eyebrows: [string, string][] = [[routes.home.fr, 'Développeur Odoo full-stack'], [routes.home.en, 'Full-stack Odoo developer']];
for (const [path, role] of eyebrows) {
  test(`R-DESIGN-08 / EX-DESIGN-08b: on ${path} the job title in the eyebrow sits on one line`, async ({ page }) => {
    test.skip(!isMobile(), 'the break happens on a phone');
    await page.goto(path);
    const lines = await page.evaluate((role) => {
      const eyebrow = document.querySelector('#h1')!.previousElementSibling!;
      const walker = document.createTreeWalker(eyebrow, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const at = (n.textContent ?? '').indexOf(role);
        if (at < 0) continue;
        const range = document.createRange();
        range.setStart(n, at);
        range.setEnd(n, at + role.length);
        return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
      }
      return -1;
    }, role);
    expect(lines).toBe(1);
  });
}

for (const path of [routes.home.fr, routes.home.en]) {
  test(`R-DESIGN-09 / EX-DESIGN-09a: on ${path} "beyond Odoo" starts on the same left edge as the Odoo list`, async ({ page }) => {
    await page.goto(path);
    const [odoo, beyond] = await page.evaluate(() => {
      const left = (id: string) => document.querySelector(id)!.closest('section')!.querySelector('h3')!.getBoundingClientRect().left;
      return [left('#odoo'), left('#beyond')] as const;
    });
    expect(Math.abs(odoo - beyond)).toBeLessThanOrEqual(1);
  });
}

for (const path of [routes.home.fr, routes.home.en, routes.projects.fr, routes.projects.en]) {
  test(`R-DESIGN-10 / EX-DESIGN-10a: on ${path} each project arrow sits on its name's first line`, async ({ page }) => {
    test.skip(!isMobile(), 'the wrap happens on a phone');
    await page.goto(path);
    const rows = await page.locator('main li a:has(.arrow)').evaluateAll((links) =>
      links.map((a) => {
        const range = document.createRange();
        range.selectNodeContents(a.querySelector('.label')!);
        const first = range.getClientRects()[0]!;
        const arrow = a.querySelector('.arrow')!.getBoundingClientRect();
        return { name: a.querySelector('.label')!.textContent, middle: (arrow.top + arrow.bottom) / 2, top: first.top, bottom: first.bottom, arrowLeft: arrow.left, nameRight: first.right };
      }),
    );
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) {
      expect(r.middle, `${r.name}: arrow on the first line`).toBeGreaterThan(r.top);
      expect(r.middle, `${r.name}: arrow on the first line`).toBeLessThan(r.bottom);
      expect(r.arrowLeft, `${r.name}: arrow right of the name`).toBeGreaterThan(r.nameRight);
    }
  });
}
