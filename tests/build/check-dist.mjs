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

check('R-SEO-03', 'sitemap.xml lists every route with FR / EN alternates; robots.txt points to it', () => {
  const problems = [];
  const sitemap = existsSync(join(dist, 'sitemap.xml')) ? read(join(dist, 'sitemap.xml')) : '';
  if (!sitemap) problems.push('no sitemap.xml');
  for (const urls of Object.values(routes)) {
    for (const lang of ['fr', 'en']) {
      if (!new RegExp(`<loc>[^<]*${urls[lang].replace(/\//g, '\\/')}</loc>`).test(sitemap)) problems.push(`sitemap: no <loc> for ${urls[lang]}`);
    }
  }
  if (sitemap && !/xhtml:link[^>]+hreflang="en"/.test(sitemap)) problems.push('sitemap: no hreflang alternates');
  if (/404/.test(sitemap)) problems.push('sitemap lists a 404 page');
  const robots = existsSync(join(dist, 'robots.txt')) ? read(join(dist, 'robots.txt')) : '';
  if (!/^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m.test(robots)) problems.push('robots.txt has no Sitemap line');
  if (/^Disallow: \/$/m.test(robots)) problems.push('robots.txt blocks the site');
  return problems;
});

check('R-SEO-03', '404 pages exist in both languages and are not indexed', () =>
  ['404.html', 'en/404.html'].flatMap((f) => {
    const file = join(dist, f);
    if (!existsSync(file)) return [`missing ${f}`];
    return /<meta name="robots" content="noindex/.test(read(file)) ? [] : [`${f}: no noindex`];
  }),
);

check('R-SEO-02', 'home pages carry JSON-LD ProfilePage with a Person and no phone', () =>
  ['fr', 'en'].flatMap((lang) => {
    const file = pageFile(routes.home[lang]);
    const match = existsSync(file) && read(file).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!match) return [`${routes.home[lang]}: no JSON-LD`];
    const data = JSON.parse(match[1]);
    const problems = [];
    if (data['@type'] !== 'ProfilePage') problems.push(`${routes.home[lang]}: @type is ${data['@type']}`);
    const person = data.mainEntity ?? {};
    if (person['@type'] !== 'Person') problems.push(`${routes.home[lang]}: mainEntity is not a Person`);
    for (const key of ['name', 'jobTitle', 'address', 'sameAs', 'knowsLanguage', 'knowsAbout']) {
      if (!person[key]) problems.push(`${routes.home[lang]}: Person has no ${key}`);
    }
    if (/telephone|\+261/.test(match[1])) problems.push(`${routes.home[lang]}: phone in JSON-LD`);
    return problems;
  }),
);

check('R-DESIGN-06 / EX-DESIGN-06a', 'at most one signature line per page, hidden from assistive technology', () =>
  html.flatMap((f) => {
    const lines = [...read(f).matchAll(/<svg[^>]*class="[^"]*\btrait\b[^"]*"[^>]*>/g)].map(([tag]) => tag);
    const problems = lines.length > 1 ? [`${rel(f)}: ${lines.length} lines`] : [];
    return problems.concat(lines.filter((tag) => !/aria-hidden="true"/.test(tag)).map(() => `${rel(f)}: line not aria-hidden`));
  }),
);

check('R-PAGE-02', 'footer has email, LinkedIn, legal page and the no-tracker line', () =>
  html.flatMap((f) => {
    const footer = read(f).match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    const problems = [];
    if (!/href="mailto:af\.raharison@gmail\.com"/.test(footer)) problems.push(`${rel(f)}: no email`);
    if (!/linkedin\.com\/in\/aina-fanambinana-raharison/.test(footer)) problems.push(`${rel(f)}: no LinkedIn`);
    if (!/href="\/(en\/legal|mentions-legales)\/"/.test(footer)) problems.push(`${rel(f)}: no legal link`);
    if (!/(Site sans traceur ni cookie|No trackers, no cookies)/.test(footer)) problems.push(`${rel(f)}: no no-tracker line`);
    return problems;
  }),
);

check('R-A11Y-09', 'every image has an alt attribute', () =>
  html.flatMap((f) => [...read(f).matchAll(/<img\b[^>]*>/g)].filter(([tag]) => !/\salt="/.test(tag)).map(() => `${rel(f)}: img without alt`)),
);

const longCases = ['odoo-ecommerce', 'odoo-points-de-vente-veterinaires', 'wordpress-rgaa'];
check('R-PAGE-04', 'long case studies: sections in order, facts box, reconstructed visual, previous / next links', () =>
  longCases.flatMap((slug) =>
    ['fr', 'en'].flatMap((lang) => {
      const path = routes[`project-${slug}`]?.[lang];
      const file = path && pageFile(path);
      if (!file || !existsSync(file)) return [`${slug} (${lang}): page missing`];
      const page = read(file);
      const sections = lang === 'fr' ? ['Contexte', 'Mon rôle', 'Ce que le projet demandait'] : ['Context', 'My role', 'What it took'];
      const h2 = [...page.matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map(([, t]) => t.trim());
      const order = sections.map((s) => h2.indexOf(s));
      const problems = [];
      if (order.some((i) => i < 0) || order.some((i, n) => n > 0 && i < order[n - 1])) problems.push(`${path}: sections ${JSON.stringify(h2)}`);
      if (!/<dl\b/.test(page)) problems.push(`${path}: no facts box`);
      if (!/<figure[\s\S]*?<figcaption[^>]*>[^<]*(Reconstitution|Reconstruction)/.test(page)) problems.push(`${path}: no reconstructed visual with its caption`);
      if (!/<nav[^>]+aria-label="(Autres projets|Other projects)"/.test(page)) problems.push(`${path}: no previous / next navigation`);
      return problems;
    }),
  ),
);

check('R-PAGE-05', 'no client screenshot: case study images are reconstructions only', () =>
  html.filter((f) => /\/(projets|projects)\//.test(f)).flatMap((f) => [...read(f).matchAll(/<img\b[^>]*>/g)].map(() => `${rel(f)}: <img> on a case study (visuals must be drawn reconstructions)`)),
);

check('R-SEC-04 / EX-SEC-04a', 'CV PDFs exist and their HTML sources (cv/) have no phone number', () => {
  const problems = ['cv-aina-raharison.pdf', 'en/cv-aina-raharison.pdf']
    .filter((f) => !existsSync(join(dist, f)) || !read(join(dist, f)).startsWith('%PDF'))
    .map((f) => `missing or invalid ${f}`);
  for (const source of ['cv/cv-fr.html', 'cv/cv-en.html']) {
    const file = join(root, source);
    if (!existsSync(file)) problems.push(`missing ${source}`);
    else if (/\+261|tel:|\b03[2348][\s.]?\d{2}[\s.]?\d{3}[\s.]?\d{2}\b/.test(read(file))) problems.push(`${source}: phone pattern`);
    else if (/\[À CONFIRMER|\[Ajoute/.test(read(file))) problems.push(`${source}: placeholder`);
  }
  return problems;
});

check('R-PAGE-02', 'footer links to the CV in the page language', () =>
  html.flatMap((f) => {
    const footer = read(f).match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    const lang = read(f).match(/<html[^>]+lang="(fr|en)"/)?.[1];
    const href = lang === 'en' ? '/en/cv-aina-raharison.pdf' : '/cv-aina-raharison.pdf';
    return footer.includes(`href="${href}"`) ? [] : [`${rel(f)}: no CV link to ${href}`];
  }),
);

if (!html.length) failures.unshift('✗ dist/ has no HTML page: run `npm run build` first');
console.log(`build checks: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
