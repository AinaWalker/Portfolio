// POST /api/contact — specs/contact.md. Validation, anti-spam and email sending live in src/lib/contact.ts.
import { handleContact } from '../../src/lib/contact';
import { contactPath, type PagesContext } from '../../src/lib/pages';

export const onRequestPost = ({ request, env }: PagesContext) =>
  handleContact(request, env, {
    now: Date.now(),
    fetchImpl: fetch,
    loadPage: async (lang) => (await env.ASSETS.fetch(new URL(contactPath[lang], request.url).href)).text(),
  });
