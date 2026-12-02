// Minimal Cloudflare Pages Function types (no extra dependency, ADR 0001).
import { renderForm, signTimestamp, type ContactEnv, type Lang } from './contact';

export interface PagesEnv extends ContactEnv {
  ASSETS: { fetch: (input: Request | string) => Promise<Response> };
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
}

export const contactPath = { fr: '/contact/', en: '/en/contact/' } as const;
// Serves the static contact page with a signed timestamp in its form (R-CONTACT-04), without client JavaScript.

export async function serveForm({ request, env }: PagesContext, lang: Lang): Promise<Response> {
  const asset = await env.ASSETS.fetch(request);
  if (!asset.ok || !env.FORM_SECRET) return asset;
  const ts = await signTimestamp(Date.now(), env.FORM_SECRET);
  const headers = new Headers(asset.headers);
  headers.set('cache-control', 'no-store');
  return new Response(renderForm(await asset.text(), { lang, ts }), { status: asset.status, headers });
}
