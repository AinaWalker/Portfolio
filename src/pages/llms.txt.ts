import type { APIRoute } from 'astro';
import routes from '../i18n/routes.json';
import type { Lang, RouteKey } from '../i18n/ui';
import { home } from '../content/home';
import { about, colophon, contact, legal } from '../content/pages';
import { projects, projectsUi } from '../content/projects';

// R-SEO-06: the site for AI assistants (llmstxt.org), built from each page's own title and meta description.
const meta = (key: RouteKey, lang: Lang): { title: string; description: string } => {
  if (key.startsWith('project-')) {
    const item = projects[lang].find((p) => `project-${p.slug}` === key);
    if (!item) throw new Error(`llms.txt: no project for ${key}`);
    return { title: item.name, description: item.description };
  }
  const pages = { home, projects: projectsUi, about, colophon, contact, legal } as const;
  const page = pages[key as keyof typeof pages][lang];
  return { title: page.title.replace(/ — Aina Raharison$/, ''), description: page.description };
};

const section = (lang: Lang, site: URL) =>
  (Object.keys(routes) as RouteKey[])
    .map((key) => {
      const { title, description } = meta(key, lang);
      return `- [${title}](${new URL(routes[key][lang], site).href}): ${description}`;
    })
    .join('\n');

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('llms.txt needs the site URL');
  const body = `# Aina Raharison

> ${home.en.description}

Portfolio of Aina Raharison, full-stack Odoo developer based in Antananarivo, Madagascar (UTC+3). The site is in French (default) and English. Client projects are anonymised.

## Français

${section('fr', site)}

## English

${section('en', site)}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
