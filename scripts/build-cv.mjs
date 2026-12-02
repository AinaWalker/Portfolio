// Prints the CV sources (cv/cv-fr.html, cv/cv-en.html) to A4 PDFs in public/. Run after editing a source:
//   npm run cv
// The sources are the phone-free "web" version of the CV canvas (R-SEC-04); the build checks scan them.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const jobs = [
  ['cv/cv-fr.html', 'public/cv-aina-raharison.pdf'],
  ['cv/cv-en.html', 'public/en/cv-aina-raharison.pdf'],
];
mkdirSync('public/en', { recursive: true });
for (const [source, target] of jobs) {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: target, format: 'A4', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await page.close();
  console.log(`${source} → ${target}`);
}
await browser.close();
