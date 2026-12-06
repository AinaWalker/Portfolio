# Contact form

The form on P-CONTACT posts to a Cloudflare Pages Function at `/api/contact`, which forwards the message by email
through the Resend API. It works without JavaScript.

## Fields

| Name | Label FR / EN | Type | Rules |
|---|---|---|---|
| `name` | Nom / Name | text, `autocomplete="name"` | required, 1–100 characters |
| `email` | Email / Email | email, `autocomplete="email"` | required, valid address, ≤ 254 characters |
| `message` | Message / Message | textarea | required, 10–5000 characters |
| `website` | (honeypot) | text, hidden from people and assistive technology | must be empty |
| `ts` | (none) | hidden | time the form was rendered, signed by the function |

---

### R-CONTACT-01 — Works without JavaScript

The form is a plain `<form method="post" action="/api/contact">`. On success the function answers `303` to the
thank-you page of the same language.
Test: `unit`, `browser`

- **EX-CONTACT-01a** — Given JavaScript disabled, when a valid form is sent, then the browser lands on
  `/contact/merci/` (FR) or `/en/contact/thanks/` (EN).

### R-CONTACT-02 — Validation and accessible errors

The function validates every field with the rules above, whatever the browser did. On error it answers with the
contact page again, the values kept, an error summary at the top that receives focus and links to each wrong
field, and each field's error tied by `aria-describedby`, with `aria-invalid="true"`.
Test: `unit`, `browser`

- **EX-CONTACT-02a** — Given a form with an empty `email`, when it is sent, then the response contains the summary
  « Le champ Email est obligatoire » / "The Email field is required", linked to `#email`, and the message typed is
  still in the textarea.
- **EX-CONTACT-02b** — Given an error page, when it loads, then the error summary has focus (axe: 0 violations).

### R-CONTACT-03 — Honeypot

A request whose `website` field is not empty is treated as spam.
Test: `unit`

- **EX-CONTACT-03a** — Given a POST with `website` filled, when the function handles it, then it answers `303` to
  the thank-you page, sends no email and logs nothing personal.

### R-CONTACT-04 — Minimum time

A request sent less than 3 seconds after the form was rendered, or with a `ts` whose signature is wrong, is treated
as spam (same answer as EX-CONTACT-03a).
Test: `unit`

### R-CONTACT-05 — Rate limit

A Cloudflare rate-limiting rule on the zone `aina-raharison.dev` (rule `contact-form`): requests to `/api/contact`
from one IP address are blocked for 10 seconds once they exceed 2 per 10 seconds. Cloudflare answers `429` with its own
page; the function is not reached. The Free plan sets these limits (10-second period, path field only, no custom
response), so the earlier target, 5 messages per hour with a page that gives the email address, is not possible
without a paid plan. The honeypot and the time check (`R-CONTACT-03`, `R-CONTACT-04`) still stop single bot submissions.

EX-CONTACT-05a
Given the rule is deployed
When 20 empty POST requests reach `/api/contact` from one IP within a few seconds
Then some are answered `429` by Cloudflare, no email is sent, and other pages still answer `200`

Test: `manual` (checked on 2026-12-06: 9 of 20 burst requests answered `429`; home and contact pages `200`; requests
pass again after the window)

### R-CONTACT-06 — Email sent

A valid message is sent to the owner's address, with the visitor's address as `Reply-To`, the subject
« Portfolio — message de {name} », and the message as plain text only (no HTML built from user input).
Test: `unit` (Resend API mocked)

- **EX-CONTACT-06a** — Given a valid form, when the function runs with a mocked Resend API, then exactly one request
  is made, with `reply_to` equal to the visitor's email and a `text` body containing the message.
- **EX-CONTACT-06b** — Given the Resend API answers an error, when the function runs, then it answers with the
  contact page, the values kept, and a message that gives the email address as a fallback.

### R-CONTACT-07 — Secrets and data

The Resend API key, the destination address and the form secret are read from the Cloudflare environment
(`RESEND_API_KEY`, `CONTACT_TO`, `FORM_SECRET`). The sender is `CONTACT_FROM`, set in production to
`Portfolio <contact@aina-raharison.dev>` (domain verified in Resend, DKIM, SPF and DMARC); without it, Resend's test sender
`onboarding@resend.dev` is used, which can only send to the Resend account's own address. Nothing from the form is stored or logged.
Test: `unit`, `build` (`R-SEC-05`)
