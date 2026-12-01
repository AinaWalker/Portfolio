// Build-level checks over dist/ (specs/README.md, level `build`). No dependency: Node only.
// Each check cites the requirement it covers. Exit code 1 if any check fails.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../../', import.meta.url).pathname;
const dist = join(root, 'dist');
const failures = [];
let passed = 0;

function check(id, description, fn) {
  try {
    const problems = fn() ?? [];
    if (problems.length) failures.push(`✗ ${id}: ${description}\n    ${problems.join('\n    ')}`);
    else passed++;
  } catch (error) {
    failures.push(`✗ ${id}: ${description}\n    ${error.message}`);
  }
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(dist);
const html = files.filter((f) => f.endsWith('.html'));
const css = files.filter((f) => f.endsWith('.css'));
const read = (f) => readFileSync(f, 'utf8');
const rel = (f) => relative(dist, f);
const routes = JSON.parse(read(join(root, 'src/i18n/routes.json')));
const pageFile = (url) => join(dist, url, 'index.html');

check('R-I18N-01 / EX-I18N-01a', 'every route exists in French and in English', () =>
  Object.entries(routes).flatMap(([name, urls]) =>
    ['fr', 'en'].filter((lang) => !existsSync(pageFile(urls[lang]))).map((lang) => `${name}: missing ${lang} page ${urls[lang]}`),
  ),
);

check('R-I18N-02', 'every routed page declares hreflang fr, en and x-default', () =>
  Object.values(routes).flatMap((urls) =>
    ['fr', 'en'].flatMap((lang) => {
      const file = pageFile(urls[lang]);
      if (!existsSync(file)) return [];
      const page = read(file);
      return ['fr', 'en', 'x-default']
        .filter((h) => !new RegExp(`<link[^>]+hreflang="${h}"`).test(page))
        .map((h) => `${urls[lang]}: no hreflang="${h}"`);
    }),
  ),
);

check('R-PERF-02 / EX-PERF-02a', 'no <script> except application/ld+json', () =>
  html.flatMap((f) =>
    [...read(f).matchAll(/<script\b([^>]*)>/g)]
      .filter(([, attrs]) => !/type="application\/ld\+json"/.test(attrs))
      .map(() => `${rel(f)}: script found`),
  ),
);

check('R-A11Y-06 / EX-A11Y-06a', 'one h1, no skipped heading level, lang set', () =>
  html.flatMap((f) => {
    const page = read(f);
    const levels = [...page.matchAll(/<h([1-6])\b/g)].map(([, l]) => Number(l));
    const problems = [];
    if (levels.filter((l) => l === 1).length !== 1) problems.push(`${rel(f)}: ${levels.filter((l) => l === 1).length} h1`);
    levels.forEach((l, i) => i > 0 && l > levels[i - 1] + 1 && problems.push(`${rel(f)}: h${levels[i - 1]} then h${l}`));
    if (!/<html[^>]+lang="(fr|en)"/.test(page)) problems.push(`${rel(f)}: no lang on <html>`);
    return problems;
  }),
);

check('R-SEO-01 / EX-SEO-01a', 'unique titles and descriptions', () => {
  const seen = new Map();
  return html.flatMap((f) => {
    const page = read(f);
    const title = page.match(/<title>([^<]*)<\/title>/)?.[1];
    const description = page.match(/<meta name="description" content="([^"]*)"/)?.[1];
    const problems = [];
    if (!title) problems.push(`${rel(f)}: no title`);
    if (!description) problems.push(`${rel(f)}: no description`);
    for (const value of [title, description].filter(Boolean)) {
      if (seen.has(value)) problems.push(`${rel(f)}: same as ${seen.get(value)}: "${value}"`);
      seen.set(value, rel(f));
    }
    return problems;
  });
});

check('R-SEC-04 / EX-SEC-04a', 'no phone number anywhere', () =>
  files
    .filter((f) => /\.(html|js|xml|json|txt|pdf|css)$/.test(f))
    .filter((f) => /\+261|tel:|\b03[2348][\s.]?\d{2}[\s.]?\d{3}[\s.]?\d{2}\b/.test(read(f)))
    .map((f) => `${rel(f)}: phone pattern`),
);

check('R-CONTENT-01', 'no placeholder from the spec is published', () =>
  html.filter((f) => /\[À CONFIRMER|\[CHIFFRE À CONFIRMER|\[TO CONFIRM|\bTODO\b|lorem ipsum/i.test(read(f))).map((f) => `${rel(f)}: placeholder`),
);

check('R-DESIGN-02 / EX-DESIGN-02a', 'no gradient, backdrop-filter or blur', () =>
  [...css, ...html]
    .filter((f) => /(linear|radial|conic)-gradient|backdrop-filter|filter:\s*blur/.test(read(f)))
    .map((f) => `${rel(f)}: forbidden function`),
);

check('R-SEC-02', 'no inline <style> or style="" (CSP without unsafe-inline)', () =>
  html.filter((f) => /<style\b|\sstyle="/.test(read(f))).map((f) => `${rel(f)}: inline style`),
);

if (!html.length) failures.unshift('✗ dist/ has no HTML page: run `npm run build` first');
console.log(`build checks: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
