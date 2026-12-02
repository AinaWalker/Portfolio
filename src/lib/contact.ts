// Contact form logic — specs/contact.md. Runs in a Cloudflare Pages Function; pure enough to unit-test in Node.
// Nothing from the form is stored or logged (R-CONTACT-07).

export type Lang = 'fr' | 'en';

export interface ContactEnv {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  FORM_SECRET: string;
  /** Verified sender, e.g. `Portfolio <contact@your-domain>`. Without it, Resend's test sender is used. */
  CONTACT_FROM?: string;
}

interface Options {
  now: number;
  fetchImpl: typeof fetch;
  /** Returns the static contact page HTML of a language (from the deployed assets). */
  loadPage: (lang: Lang) => Promise<string>;
}

type Field = 'name' | 'email' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

export const FALLBACK_EMAIL = 'af.raharison@gmail.com';
const MIN_AGE_MS = 3_000;
const MAX_AGE_MS = 24 * 60 * 60 * 1_000;
const thanks: Record<Lang, string> = { fr: '/contact/merci/', en: '/en/contact/thanks/' };

const labels: Record<Lang, Record<Field, string>> = {
  fr: { name: 'Nom', email: 'Email', message: 'Message' },
  en: { name: 'Name', email: 'Email', message: 'Message' },
};

const text = {
  fr: {
    required: (f: string) => `Le champ ${f} est obligatoire.`,
    tooLong: (f: string, n: number) => `Le champ ${f} doit faire au plus ${n} caractères.`,
    tooShort: (f: string, n: number) => `Le champ ${f} doit faire au moins ${n} caractères.`,
    email: "L'adresse email n'est pas valide (exemple : nom@domaine.fr).",
    summary: (n: number) => (n > 1 ? `${n} erreurs empêchent l'envoi :` : "Une erreur empêche l'envoi :"),
    failed: `Le message n'a pas pu partir. Réessayez dans un moment, ou écrivez directement à ${FALLBACK_EMAIL}.`,
    unavailable: `Le formulaire est indisponible pour le moment. Écrivez directement à ${FALLBACK_EMAIL}.`,
    subject: (name: string) => `Portfolio — message de ${name}`,
  },
  en: {
    required: (f: string) => `The ${f} field is required.`,
    tooLong: (f: string, n: number) => `The ${f} field must be at most ${n} characters.`,
    tooShort: (f: string, n: number) => `The ${f} field must be at least ${n} characters.`,
    email: 'The email address is not valid (example: name@domain.com).',
    summary: (n: number) => (n > 1 ? `${n} errors prevent sending:` : 'One error prevents sending:'),
    failed: `The message could not be sent. Try again in a moment, or write directly to ${FALLBACK_EMAIL}.`,
    unavailable: `The form is unavailable for now. Write directly to ${FALLBACK_EMAIL}.`,
    subject: (name: string) => `Portfolio — message from ${name}`,
  },
} as const;

export function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

async function hmac(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** `<time>.<signature>`: proves when the form was served (R-CONTACT-04). */
export async function signTimestamp(time: number, secret: string): Promise<string> {
  return `${time}.${await hmac(String(time), secret)}`;
}

async function timestampAge(ts: string, secret: string, now: number): Promise<number | null> {
  const [time, signature] = ts.split('.');
  if (!time || !signature || !/^\d+$/.test(time)) return null;
  if ((await hmac(time, secret)) !== signature) return null;
  return now - Number(time);
}

export function validate(values: Values, lang: Lang): Errors {
  const t = text[lang];
  const l = labels[lang];
  const errors: Errors = {};
  if (!values.name) errors.name = t.required(l.name);
  else if (values.name.length > 100) errors.name = t.tooLong(l.name, 100);
  if (!values.email) errors.email = t.required(l.email);
  else if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = t.email;
  if (!values.message) errors.message = t.required(l.message);
  else if (values.message.length < 10) errors.message = t.tooShort(l.message, 10);
  else if (values.message.length > 5000) errors.message = t.tooLong(l.message, 5000);
  return errors;
}

interface FormState {
  lang: Lang;
  ts?: string;
  values?: Values;
  errors?: Errors;
  notice?: string;
}

/** Fills the static contact page: timestamp, kept values, error summary and field errors (R-CONTACT-02). */
export function renderForm(html: string, state: FormState): string {
  let out = html;
  if (state.ts !== undefined) out = out.replace(/(name="ts"[^>]*value=")[^"]*"/, `$1${escapeHtml(state.ts)}"`);
  const values = state.values;
  if (values) {
    for (const field of ['name', 'email'] as const) {
      out = out.replace(new RegExp(`(<input[^>]*id="${field}"[^>]*value=")[^"]*"`), `$1${escapeHtml(values[field])}"`);
    }
    out = out.replace(/(<textarea[^>]*id="message"[^>]*>)[\s\S]*?(<\/textarea>)/, `$1${escapeHtml(values.message)}$2`);
  }
  const errors = state.errors ?? {};
  const entries = Object.entries(errors) as Array<[Field, string]>;
  for (const [field, message] of entries) {
    const tag = field === 'message' ? 'textarea' : 'input';
    out = out.replace(new RegExp(`<${tag}[^>]*id="${field}"[^>]*>`), (element) => {
      const described = element.match(/aria-describedby="([^"]*)"/)?.[1];
      const ids = [described, `${field}-error`].filter(Boolean).join(' ');
      const withoutDescribed = element.replace(/\saria-describedby="[^"]*"/, '');
      return withoutDescribed.replace(`id="${field}"`, `id="${field}" aria-invalid="true" aria-describedby="${ids}"`);
    });
    out = out.replace(new RegExp(`(<${tag}[^>]*id="${field}"[^>]*>(?:[\\s\\S]*?</textarea>)?)`), `$1<p class="field-error" id="${field}-error">${escapeHtml(message)}</p>`);
  }
  if (entries.length || state.notice) {
    const t = text[state.lang];
    const list = entries.map(([field, message]) => `<li><a href="#${field}">${escapeHtml(message)}</a></li>`).join('');
    const body = state.notice ? `<p>${escapeHtml(state.notice)}</p>` : `<p>${t.summary(entries.length)}</p><ul>${list}</ul>`;
    out = out.replace(/<div id="form-errors"[^>]*>\s*<\/div>/, `<div id="form-errors" class="form-errors" role="alert" tabindex="-1">${body}</div>`);
  }
  return out;
}

function html(body: string, status: number): Response {
  return new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

const redirect = (location: string) => new Response(null, { status: 303, headers: { location } });

export async function handleContact(request: Request, env: ContactEnv, options: Options): Promise<Response> {
  const form = await request.formData();
  const get = (key: string) => String(form.get(key) ?? '').trim();
  const lang: Lang = get('lang') === 'en' ? 'en' : 'fr';
  const values: Values = { name: get('name'), email: get('email'), message: get('message') };
  const page = () => options.loadPage(lang);

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.FORM_SECRET) {
    return html(renderForm(await page(), { lang, values, notice: text[lang].unavailable }), 503);
  }

  // Spam signals answer like a success and send nothing (R-CONTACT-03, R-CONTACT-04).
  if (get('website')) return redirect(thanks[lang]);
  const age = await timestampAge(get('ts'), env.FORM_SECRET, options.now);
  if (age === null || age < MIN_AGE_MS || age > MAX_AGE_MS) return redirect(thanks[lang]);

  const errors = validate(values, lang);
  if (Object.keys(errors).length) {
    const ts = await signTimestamp(options.now - MIN_AGE_MS, env.FORM_SECRET);
    return html(renderForm(await page(), { lang, ts, values, errors }), 400);
  }

  // A network error is handled like an API error: the visitor gets the form back and the fallback address.
  const response = await options
    .fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [env.CONTACT_TO],
        reply_to: values.email,
        subject: text[lang].subject(values.name),
        text: `${values.name} <${values.email}>\n\n${values.message}\n`,
      }),
    })
    .catch(() => null);
  if (!response?.ok) {
    const ts = await signTimestamp(options.now - MIN_AGE_MS, env.FORM_SECRET);
    return html(renderForm(await page(), { lang, ts, values, notice: text[lang].failed }), 502);
  }
  return redirect(thanks[lang]);
}
