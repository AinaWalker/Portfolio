import { describe, expect, it, vi } from 'vitest';
import { handleContact, renderForm, signTimestamp, type ContactEnv } from '../../src/lib/contact';

const env: ContactEnv = { RESEND_API_KEY: 'test-key', CONTACT_TO: 'owner@example.com', FORM_SECRET: 'secret' };
const NOW = 1_800_000_000_000;
const formPage = (lang: 'fr' | 'en') =>
  `<html lang="${lang}"><main><div id="form-errors" hidden></div><form method="post" action="/api/contact">` +
  `<input type="hidden" name="lang" value="${lang}"><input type="hidden" name="ts" value="">` +
  `<input id="name" name="name" value=""><input id="email" name="email" value="" aria-describedby="email-hint">` +
  `<textarea id="message" name="message"></textarea><input name="website" value=""></form></main></html>`;

async function post(fields: Record<string, string>, options: { fetchImpl?: typeof fetch; ageMs?: number; badSignature?: boolean } = {}) {
  const ts = await signTimestamp(NOW - (options.ageMs ?? 10_000), options.badSignature ? 'other-secret' : env.FORM_SECRET);
  const body = new URLSearchParams({ lang: 'fr', ts, name: 'Ada', email: 'ada@example.com', message: 'Bonjour, un projet Odoo ?', website: '', ...fields });
  const request = new Request('https://site.test/api/contact', { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } });
  const fetchImpl = options.fetchImpl ?? vi.fn(async () => new Response('{"id":"1"}', { status: 200 }));
  const response = await handleContact(request, env, { now: NOW, fetchImpl, loadPage: async (lang) => formPage(lang) });
  return { response, fetchImpl };
}

describe('R-CONTACT-01 / EX-CONTACT-01a: a valid form redirects to the thank-you page', () => {
  it('French form goes to /contact/merci/', async () => {
    const { response } = await post({});
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/contact/merci/');
  });
  it('English form goes to /en/contact/thanks/', async () => {
    const { response } = await post({ lang: 'en' });
    expect(response.headers.get('location')).toBe('/en/contact/thanks/');
  });
});

describe('R-CONTACT-02 / EX-CONTACT-02a: validation errors come back with the values kept', () => {
  it('an empty email gives a linked summary and keeps the message', async () => {
    const { response, fetchImpl } = await post({ email: '', message: 'Mon message gardé' });
    expect(response.status).toBe(400);
    const html = await response.text();
    expect(html).toContain('Le champ Email est obligatoire');
    expect(html).toContain('href="#email"');
    expect(html).toContain('Mon message gardé</textarea>');
    expect(html).toMatch(/id="email"[^>]*aria-invalid="true"/);
    expect(html).toMatch(/id="email"[^>]*aria-describedby="email-hint email-error"/);
    expect(html.match(/aria-describedby=/g)?.length).toBe(1);
    expect(fetchImpl).not.toHaveBeenCalled();
  });
  it('rejects an invalid email, a too short message and a too long name', async () => {
    const html = await (await post({ email: 'nope', message: 'court', name: 'x'.repeat(101) })).response.text();
    expect(html).toContain('href="#email"');
    expect(html).toContain('href="#message"');
    expect(html).toContain('href="#name"');
  });
  it('escapes what the visitor typed (no HTML injection)', async () => {
    const html = await (await post({ email: '', name: '"><script>alert(1)</script>' })).response.text();
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&quot;&gt;&lt;script&gt;');
  });
  it('EX-CONTACT-02b: the summary is focusable and announced', async () => {
    const html = await (await post({ email: '' })).response.text();
    expect(html).toMatch(/id="form-errors"[^>]*tabindex="-1"/);
    expect(html).toMatch(/id="form-errors"[^>]*role="alert"/);
    expect(html).not.toMatch(/id="form-errors"[^>]*hidden/);
  });
});

describe('R-CONTACT-03 / EX-CONTACT-03a: honeypot', () => {
  it('a filled honeypot redirects like a success and sends nothing', async () => {
    const { response, fetchImpl } = await post({ website: 'https://spam.example' });
    expect(response.status).toBe(303);
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe('R-CONTACT-04: minimum time and signed timestamp', () => {
  it('a form sent in less than 3 seconds is ignored', async () => {
    const { response, fetchImpl } = await post({}, { ageMs: 1_000 });
    expect(response.status).toBe(303);
    expect(fetchImpl).not.toHaveBeenCalled();
  });
  it('a timestamp with a wrong signature is ignored', async () => {
    const { fetchImpl } = await post({}, { badSignature: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
  it('a missing timestamp is ignored', async () => {
    const { fetchImpl } = await post({ ts: '' });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe('R-CONTACT-06 / EX-CONTACT-06a: the email', () => {
  it('sends one plain-text email to the owner with the visitor as Reply-To', async () => {
    const { fetchImpl } = await post({ name: 'Ada <b>', message: 'Bonjour <i>Aina</i>, un projet Odoo ?' });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = (fetchImpl as ReturnType<typeof vi.fn>).mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    expect((init as RequestInit).headers).toMatchObject({ Authorization: 'Bearer test-key' });
    const payload = JSON.parse(String((init as RequestInit).body));
    expect(payload.to).toEqual(['owner@example.com']);
    expect(payload.reply_to).toBe('ada@example.com');
    expect(payload.subject).toBe('Portfolio — message de Ada <b>');
    expect(payload.text).toContain('Bonjour <i>Aina</i>, un projet Odoo ?');
    expect(payload.html).toBeUndefined();
  });
});

describe('R-CONTACT-06 / EX-CONTACT-06b: the email API fails', () => {
  it('answers with the form, the values kept and the email address as a fallback', async () => {
    const failing = vi.fn(async () => new Response('down', { status: 500 }));
    const { response } = await post({ message: 'Message à garder' }, { fetchImpl: failing });
    expect(response.status).toBe(502);
    const html = await response.text();
    expect(html).toContain('Message à garder</textarea>');
    expect(html).toContain('af.raharison@gmail.com');
  });
});

describe('R-CONTACT-07: secrets come from the environment only', () => {
  it('without a key the function fails closed and shows the fallback address', async () => {
    const request = new Request('https://site.test/api/contact', { method: 'POST', body: new URLSearchParams({ lang: 'fr' }) });
    const response = await handleContact(request, { ...env, RESEND_API_KEY: '' }, { now: NOW, fetchImpl: vi.fn(), loadPage: async () => formPage('fr') });
    expect(response.status).toBe(503);
    expect(await response.text()).toContain('af.raharison@gmail.com');
  });
});

describe('renderForm', () => {
  it('injects a signed timestamp into the static page', async () => {
    const html = renderForm(formPage('fr'), { lang: 'fr', ts: 'abc.def' });
    expect(html).toContain('name="ts" value="abc.def"');
  });
});

describe('R-CONTACT-06: sender address', () => {
  it("defaults to Resend's test sender, the only one allowed without a verified domain", async () => {
    const { fetchImpl } = await post({});
    const payload = JSON.parse(String(((fetchImpl as ReturnType<typeof vi.fn>).mock.calls[0]![1] as RequestInit).body));
    expect(payload.from).toBe('Portfolio <onboarding@resend.dev>');
  });
  it('uses CONTACT_FROM when the domain is verified', async () => {
    const fetchImpl = vi.fn(async () => new Response('{}', { status: 200 }));
    const ts = await signTimestamp(NOW - 10_000, env.FORM_SECRET);
    const body = new URLSearchParams({ lang: 'fr', ts, name: 'Ada', email: 'ada@example.com', message: 'Bonjour, un projet Odoo ?', website: '' });
    const request = new Request('https://site.test/api/contact', { method: 'POST', body });
    await handleContact(request, { ...env, CONTACT_FROM: 'Portfolio <contact@example.com>' }, { now: NOW, fetchImpl, loadPage: async () => formPage('fr') });
    expect(JSON.parse(String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body)).from).toBe('Portfolio <contact@example.com>');
  });
});

describe('R-CONTACT-06 / EX-CONTACT-06b: the email API cannot be reached', () => {
  it('a network error answers with the form and the fallback address instead of crashing', async () => {
    const throwing = vi.fn(async () => {
      throw new TypeError('network down');
    });
    const { response } = await post({ message: 'Message à garder' }, { fetchImpl: throwing as unknown as typeof fetch });
    expect(response.status).toBe(502);
    const html = await response.text();
    expect(html).toContain('Message à garder</textarea>');
    expect(html).toContain('af.raharison@gmail.com');
  });
});
