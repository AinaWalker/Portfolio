import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestPost } from '../../functions/api/contact';
import { signTimestamp } from '../../src/lib/contact';

// Cloudflare Workers throw "Illegal invocation" when `fetch` is called with a `this` other than the global object.
// Reproduce that rule so the Pages Function is tested the way it runs in production.
function workersLikeFetch(this: unknown, ..._args: unknown[]): Promise<Response> {
  if (this !== undefined && this !== globalThis) throw new TypeError('Illegal invocation');
  return Promise.resolve(new Response('{"id":"1"}', { status: 200 }));
}

afterEach(() => vi.unstubAllGlobals());

describe('functions/api/contact.ts (R-CONTACT-06, as deployed)', () => {
  it('calls fetch in a way Cloudflare Workers accept and redirects to the thank-you page', async () => {
    const spy = vi.fn(workersLikeFetch);
    vi.stubGlobal('fetch', spy);
    const ts = await signTimestamp(Date.now() - 10_000, 'secret');
    const body = new URLSearchParams({ lang: 'fr', ts, name: 'Ada', email: 'ada@example.com', message: 'Bonjour, un projet Odoo ?', website: '' });
    const request = new Request('https://site.test/api/contact', { method: 'POST', body });
    const env = {
      RESEND_API_KEY: 'k',
      CONTACT_TO: 'owner@example.com',
      FORM_SECRET: 'secret',
      ASSETS: { fetch: async () => new Response('<form></form>') },
    };
    const response = await onRequestPost({ request, env });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/contact/merci/');
  });
});
