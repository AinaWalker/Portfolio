// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Cloudflare Pages serves the closest `404.html` up the path. With `format: 'directory'` Astro writes the English
 * 404 to `en/404/index.html`; move it to `en/404.html` so `/en/<missing>` gets the English page.
 */
/** @type {import('astro').AstroIntegration} */
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const from = fileURLToPath(new URL('en/404/index.html', dir));
      if (!existsSync(from)) return;
      renameSync(from, fileURLToPath(new URL('en/404.html', dir)));
      rmSync(fileURLToPath(new URL('en/404/', dir)), { recursive: true });
    },
  },
};

// The production domain is not bought yet (specs/decisions.md, Q-01).
const site = process.env.SITE_URL ?? 'https://aina-raharison.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [localized404],
  build: {
    format: 'directory',
    // No inline <style>: the CSP has no 'unsafe-inline' (R-SEC-02).
    inlineStylesheets: 'never',
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
});
