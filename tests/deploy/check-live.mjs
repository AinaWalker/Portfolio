// Checks over the deployed site (test level `deploy`, specs/README.md). Usage: npm run test:deploy
// BASE_URL defaults to production; set it to a preview URL to check a preview instead.
const base = (process.env.BASE_URL ?? 'https://aina-raharison.dev').replace(/\/$/, '');
const failures = [];
let passed = 0;

async function check(id, description, fn) {
  const problems = await fn();
  if (problems.length) failures.push(`✗ ${id} — ${description}\n    ${problems.join('\n    ')}`);
  else passed += 1;
}

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => base + new URL(loc).pathname);

await check('R-PERF-02 / EX-PERF-02b', 'served pages carry no script, /cdn-cgi/ URL or hidden email added at the edge', async () => {
  if (!pages.length) return ['sitemap.xml lists no page'];
  const problems = [];
  for (const page of pages) {
    const html = await (await fetch(page)).text();
    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]*)"/g)].map(([, src]) => src).filter((src) => src !== '/theme.js');
    if (scripts.length) problems.push(`${page}: script ${scripts.join(', ')}`);
    if (html.includes('/cdn-cgi/')) problems.push(`${page}: /cdn-cgi/ URL`);
    if (!/href="mailto:[^"@]+@[^"]+"/.test(html)) problems.push(`${page}: no mailto: link in clear`);
  }
  return problems;
});

console.log(`deploy checks on ${base}: ${passed} passed, ${failures.length} failed (${pages.length} pages)`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
