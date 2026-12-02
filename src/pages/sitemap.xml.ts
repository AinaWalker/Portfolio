import type { APIRoute } from 'astro';
import routes from '../i18n/routes.json';

// R-SEO-03: every indexable page, FR and EN, with its alternates.
export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const entries = Object.values(routes).flatMap((urls) =>
    (['fr', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${abs(urls[lang])}</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${abs(urls.fr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(urls.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(urls.fr)}"/>
  </url>`,
    ),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
