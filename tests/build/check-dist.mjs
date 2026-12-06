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

check('R-PERF-02 / EX-PERF-02a', 'no <script> except application/ld+json and /theme.js (under 1 kB)', () => {
  const problems = html.flatMap((f) =>
    [...read(f).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attrs]) => !/type="application\/ld\+json"/.test(attrs))
      .filter(([, attrs, body]) => !(/\ssrc="\/theme\.js"/.test(attrs) && !body.trim()))
      .map(() => `${rel(f)}: script not allowed`),
  );
  const theme = join(dist, 'theme.js');
  if (!existsSync(theme)) problems.push('theme.js missing');
  else if (statSync(theme).size > 1024) problems.push(`theme.js is ${statSync(theme).size} bytes (max 1024)`);
  return problems;
});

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

const headersFile = join(dist, '_headers');
const globalHeaders = () => {
  if (!existsSync(headersFile)) return null;
  const block = read(headersFile).split(/\n(?=\S)/).find((b) => b.startsWith('/*\n'));
  return Object.fromEntries((block ?? '').split('\n').slice(1).filter((l) => l.includes(':')).map((l) => {
    const i = l.indexOf(':');
    return [l.slice(0, i).trim().toLowerCase(), l.slice(i + 1).trim()];
  }));
};

check('R-SEC-01', '_headers sets HSTS for two years with preload', () => {
  const h = globalHeaders();
  if (!h) return ['no _headers file'];
  return h['strict-transport-security'] === 'max-age=63072000; includeSubDomains; preload' ? [] : [`HSTS is "${h['strict-transport-security']}"`];
});

check('R-SEC-02 / EX-SEC-02a', '_headers sets a strict CSP', () => {
  const csp = globalHeaders()?.['content-security-policy'];
  if (!csp) return ['no Content-Security-Policy'];
  const directives = Object.fromEntries(csp.split(';').map((d) => d.trim().split(/\s+/)).filter((d) => d[0]).map(([k, ...v]) => [k, v]));
  const problems = [];
  if (directives['default-src']?.join(' ') !== "'self'") problems.push("default-src is not 'self'");
  for (const [k, v] of Object.entries(directives)) if (v.some((x) => /unsafe-(inline|eval)/.test(x))) problems.push(`${k} allows ${v.join(' ')}`);
  for (const [k, v] of [['object-src', "'none'"], ['base-uri', "'none'"], ['frame-ancestors', "'none'"], ['form-action', "'self'"]]) {
    if (directives[k]?.join(' ') !== v) problems.push(`${k} is not ${v}`);
  }
  return problems;
});

check('R-SEC-03', '_headers sets nosniff, referrer, permissions and COOP', () => {
  const h = globalHeaders() ?? {};
  const problems = [];
  if (h['x-content-type-options'] !== 'nosniff') problems.push('no X-Content-Type-Options: nosniff');
  if (h['referrer-policy'] !== 'strict-origin-when-cross-origin') problems.push('Referrer-Policy');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment']) {
    if (!new RegExp(`${feature}=\\(\\)`).test(h['permissions-policy'] ?? '')) problems.push(`Permissions-Policy does not turn off ${feature}`);
  }
  if (h['cross-origin-opener-policy'] !== 'same-origin') problems.push('Cross-Origin-Opener-Policy');
  return problems;
});

check('R-SEO-01', 'every page has an absolute og:image in its language, 1200 × 630 PNG', () =>
  html.flatMap((f) => {
    const page = read(f);
    const image = page.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    if (!image) return [`${rel(f)}: no og:image`];
    const lang = page.match(/<html[^>]+lang="(fr|en)"/)?.[1];
    const path = new URL(image).pathname;
    const file = join(dist, path);
    const problems = [];
    if (!path.endsWith(`-${lang}.png`)) problems.push(`${rel(f)}: og:image not in ${lang}`);
    if (!existsSync(file)) return [...problems, `${rel(f)}: ${path} missing`];
    const png = readFileSync(file);
    if (png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) problems.push(`${path}: not 1200 × 630`);
    if (!/<meta name="twitter:card" content="summary_large_image"/.test(page)) problems.push(`${rel(f)}: no twitter:card`);
    return problems;
  }),
);

check('R-PAGE-07 / EX-PAGE-07a and 07b', 'the home page leads with Odoo; the proof block comes after the projects', () =>
  [['fr', 'Sur Odoo, concrètement', 'Projets choisis'], ['en', 'Odoo, in practice', 'Selected projects']].flatMap(([lang, odoo, projects]) => {
    const file = pageFile(routes.home[lang]);
    if (!existsSync(file)) return [`${lang}: no home page`];
    const page = read(file);
    const problems = [];
    const h2 = [...page.matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map(([, t]) => t.trim());
    if (h2[0] !== odoo) problems.push(`${lang}: first h2 is "${h2[0]}", expected "${odoo}"`);
    const section = page.match(/<section[^>]*aria-labelledby="odoo"[\s\S]*?<\/section>/)?.[0] ?? '';
    const items = (section.match(/<li\b/g) ?? []).length;
    if (items !== 6) problems.push(`${lang}: the Odoo section lists ${items} items, expected 6`);
    const proof = page.indexOf('class="proof');
    const projectsAt = page.indexOf(`>${projects}</h2>`);
    if (proof < 0 || projectsAt < 0 || proof < projectsAt) problems.push(`${lang}: the proof block is not after "${projects}"`);
    return problems;
  }),
);

check('R-CONTENT-04 / EX-CONTENT-04a', 'no offer of outside work (missions, Odoo projects) while under contract', () =>
  html.flatMap((f) => {
    const text = read(f).replace(/<dl class="career"[\s\S]*?<\/dl>/g, '');
    return [...text.matchAll(/\bmissions?\b|projet Odoo|Odoo project/gi)].map(([m]) => `${rel(f)}: "${m}"`);
  }),
);

if (!html.length) failures.unshift('✗ dist/ has no HTML page: run `npm run build` first');
check('R-CONTENT-05 / EX-CONTENT-05a', 'personal projects say so in their facts box', () =>
  [
    ['projets/belote-gasy/index.html', 'Projet personnel'],
    ['en/projects/belote-gasy/index.html', 'Personal project'],
  ].flatMap(([path, label]) => {
    const file = join(dist, path);
    if (!existsSync(file)) return [`${path} missing`];
    const page = read(file);
    return [...(page.includes(label) ? [] : [`${path}: no "${label}"`]), ...(/anonymis/i.test(page) ? [`${path}: says anonymised`] : [])];
  }),
);

check('R-CONTENT-05 / EX-CONTENT-05b', 'the project count in texts matches the number of case studies', () => {
  const routes = JSON.parse(read(join(root, 'src/i18n/routes.json')));
  const count = Object.keys(routes).filter((key) => key.startsWith('project-')).length;
  const names = { 6: ['6', 'six'], 7: ['7', 'sept', 'seven'] }[count] ?? [String(count)];
  return ['index.html', 'en/index.html', 'projets/index.html', 'en/projects/index.html'].flatMap((path) =>
    [...read(join(dist, path)).matchAll(/\b(\d+|six|sept|seven) (?:projets|projects)\b/gi)]
      .filter(([, n]) => !names.includes(n.toLowerCase()))
      .map(([, n]) => `${path}: says ${n} projects, there are ${count}`),
  );
});

check('R-CONTENT-05 / EX-CONTENT-05c', 'a personal project with a public repository links to it', () =>
  [
    ['projets/belote-gasy/index.html', 'Code source'],
    ['en/projects/belote-gasy/index.html', 'Source code'],
  ].flatMap(([path, label]) => {
    const page = read(join(dist, path));
    const ok = page.includes(label) && /<a [^>]*href="https:\/\/github\.com\/AinaWalker\/Belote-gasy"/.test(page);
    return ok ? [] : [`${path}: no "${label}" link to the public repository`];
  }),
);

check('R-PAGE-10 / EX-PAGE-10a', 'links to other sites open in a new tab and say so', () =>
  walk(dist).filter((f) => f.endsWith('.html')).flatMap((f) => {
    const page = read(f);
    const note = /<html lang="en"/.test(page) ? '(opens in a new tab)' : '(nouvel onglet)';
    return [...page.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].flatMap(([, attrs, inner]) => {
      const href = attrs.match(/href="([^"]*)"/)?.[1] ?? '';
      const external = /^https?:\/\//.test(href);
      const blank = /target="_blank"/.test(attrs);
      if (!external) return blank ? [`${rel(f)}: internal link ${href} opens a new tab`] : [];
      const problems = [];
      if (!blank) problems.push('no target="_blank"');
      if (!/rel="noopener noreferrer"/.test(attrs)) problems.push('no rel="noopener noreferrer"');
      if (!inner.includes(note)) problems.push(`no "${note}"`);
      return problems.length ? [`${rel(f)}: ${href}: ${problems.join(', ')}`] : [];
    });
  }),
);

check('R-SEO-05 / EX-SEO-05a', 'every absolute URL to the site uses https://aina-raharison.dev', () => {
  const files = walk(dist).filter((f) => /\.(html|xml|txt)$/.test(f));
  return files.flatMap((f) => {
    const text = read(f);
    const bad = [...text.matchAll(/https?:\/\/[a-z0-9.-]*aina-raharison[a-z0-9.-]*/gi)].map(([u]) => u).filter((u) => u !== 'https://aina-raharison.dev');
    return [...new Set(bad)].map((u) => `${rel(f)}: ${u}`);
  });
});

check('R-SEO-06 / EX-SEO-06a', 'llms.txt presents the site and links every page in both languages', () => {
  const file = join(dist, 'llms.txt');
  if (!existsSync(file)) return ['dist/llms.txt is missing'];
  const text = read(file);
  const problems = [];
  if (!text.startsWith('# Aina Raharison\n')) problems.push('does not start with "# Aina Raharison"');
  if (!/^> \S/m.test(text)) problems.push('no "> " summary line');
  for (const urls of Object.values(routes)) {
    for (const lang of ['fr', 'en']) {
      const url = `https://aina-raharison.dev${urls[lang]}`;
      const listed = text.split('\n').some((line) => line.startsWith('- [') && line.includes(`](${url}): `));
      if (!listed) problems.push(`no entry for ${url}`);
    }
  }
  return problems;
});

console.log(`build checks: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
