// Prints the Lighthouse scores and the metrics behind Performance for every report in .lighthouseci/.
// Runs in CI even when the assertions fail, so the cause of a score under 100 is visible in the log.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const dir = '.lighthouseci';
const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^lhr-.*\.json$/.test(f)) : [];
const metrics = ['first-contentful-paint', 'largest-contentful-paint', 'speed-index', 'total-blocking-time', 'cumulative-layout-shift'];

for (const file of files) {
  const r = JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'));
  const scores = Object.entries(r.categories)
    .filter(([key]) => ['performance', 'accessibility', 'best-practices', 'seo'].includes(key))
    .map(([key, c]) => `${key} ${Math.round(c.score * 100)}`)
    .join(' · ');
  console.log(`\n${new URL(r.finalDisplayedUrl).pathname}  ${scores}  (benchmarkIndex ${r.environment.benchmarkIndex})`);
  for (const id of metrics) {
    const a = r.audits[id];
    console.log(`  ${id.padEnd(26)} ${String(a.displayValue).padEnd(10)} score ${a.score}`);
  }
  const lcp = r.audits['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet;
  if (lcp) console.log(`  LCP element: ${lcp}`);
}
if (!files.length) console.log('No Lighthouse report found.');
