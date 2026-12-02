// POST /api/contact — specs/contact.md. Validation, anti-spam and email sending live in src/lib/contact.ts.
import { handleContact } from '../../src/lib/contact';
import { contactPath, type PagesContext } from '../../src/lib/pages';

export const onRequestPost = ({ request, env }: PagesContext) =>
  handleContact(request, env, {
    now: Date.now(),
    // Called through a wrapper: Workers throw "Illegal invocation" when fetch runs with another `this`.
    fetchImpl: (input, init) => fetch(input, init),
    loadPage: async (lang) => (await env.ASSETS.fetch(new URL(contactPath[lang], request.url).href)).text(),
  });
