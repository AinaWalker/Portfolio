// Renders the Open Graph images (1200 × 630, FR and EN) with the site's own fonts and tokens. Run: npm run og
import { chromium } from '@playwright/test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const fonts = pathToFileURL(join(process.cwd(), 'public/fonts/')).href;
const work = mkdtempSync(join(tmpdir(), 'og-'));
const texts = {
  fr: { title: 'Des sites Odoo accessibles et rapides, de la maquette au module Python.', who: 'Aina Raharison · Développeur Odoo full-stack' },
  en: { title: 'Accessible, fast Odoo websites, from the mock-up to the Python module.', who: 'Aina Raharison · Full-stack Odoo developer' },
};
const page = (t) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:T;src:url(${fonts}archivo-semicondensed-700.woff2)}
@font-face{font-family:M;src:url(${fonts}jetbrains-mono-400.woff2)}
body{margin:0;width:1200px;height:630px;background:#F2F1EC;color:#15171C;display:grid;grid-template-columns:660px 1fr;gap:56px;align-items:center;padding:72px 80px;box-sizing:border-box}
p{font:400 22px/1.4 M;color:#5A5D66;margin:0 0 28px}
h1{font:700 64px/1.05 T;letter-spacing:-1.3px;margin:0}
svg{width:100%;align-self:center}
</style></head><body><div><p>${t.who}</p><h1>${t.title}</h1></div>
<svg viewBox="0 0 500 470" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M180 220V470M232 220V470M284 220V470M336 220V470M388 220V470M440 220V470M492 220V470" stroke="#C9C7BE"/>
<path d="M8 52C54 22 96 80 140 62S210 18 236 84S250 168 282 196" stroke="#15171C" opacity=".3"/>
<path d="M6 56C54 28 98 76 141 66S212 24 238 88S252 169 284 198V240" stroke="#15171C" stroke-width="3"/>
<rect x="180" y="240" width="312" height="212" fill="#DADDF2" stroke="#15171C" stroke-width="3"/>
<rect x="181.5" y="241.5" width="309" height="32" fill="#2F3A8F"/>
<path d="M206 312H388" stroke="#15171C" stroke-width="7"/><path d="M206 346H336M206 372H362M206 398H310" stroke="#15171C" stroke-width="1.5" opacity=".6"/>
<rect x="402" y="306" width="72" height="110" fill="#F1CF8E" stroke="#15171C" stroke-width="1.5"/>
<circle cx="284" cy="198" r="9" stroke="#2F3A8F" stroke-width="3"/>
</svg></body></html>`;

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
mkdirSync('public/og', { recursive: true });
for (const lang of ['fr', 'en']) {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  // A file page can load the local fonts; a page set from a string (about:blank) cannot.
  const file = join(work, `og-${lang}.html`);
  writeFileSync(file, page(texts[lang]));
  await tab.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: `public/og/og-${lang}.png` });
  await tab.close();
  console.log(`public/og/og-${lang}.png`);
}
await browser.close();
rmSync(work, { recursive: true, force: true });
