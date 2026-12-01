// @ts-check
import { defineConfig } from 'astro/config';

// The production domain is not bought yet (specs/decisions.md, Q-01).
const site = process.env.SITE_URL ?? 'https://aina-raharison.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },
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
