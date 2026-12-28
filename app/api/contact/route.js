import en from '@/lib/content/en';
import { LIMITS, validateEnquiry } from '@/lib/validation';
import { isMailConfigured, sendEnquiryEmail } from '@/lib/mailer';
import { LEGAL_VERSION } from '@/lib/content/legal-en';
import { guardedJson, tooFast } from '@/lib/request-guard';
import { DAY, HOUR, clientIp, rateLimited } from '@/lib/rate-limit';

// The form sends ids (the same in every language). Enquiry emails use the English labels.
const CLIENT_TYPES = new Map(en.contactPage.form.clientTypes.map((t) => [t.id, t.label]));
const SERVICES = new Map([
  ...en.services.map((s) => [s.id, s.title]),
  ['not-sure', en.contactPage.form.notSure],
]);
const LANGUAGES = { fr: 'French', en: 'English' };

// Generous upper bound for one enquiry, in bytes.
const MAX_BODY_BYTES = 16 * 1024;
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });

export async function POST(request) {
  const { body, response } = await guardedJson(request, { maxBytes: MAX_BODY_BYTES, reply });
  if (response) return response;

  // Honeypot (a hidden field only bots fill in) and bots that submit instantly: pretend success, keep nothing.
  if ((typeof body?.website === 'string' && body.website.trim() !== '') || tooFast(body)) {
    return reply({ ok: true });
  }

  const { values, errors, isValid } = validateEnquiry(body);
  if (!isValid) return reply({ ok: false, errors }, 422);

  // Limits: 5 messages an hour from one connection, 40 a day in all.
  if (
    (await rateLimited(`contact:ip:${clientIp(request)}`, { max: 5, windowMs: HOUR })) ||
    (await rateLimited('contact:all', { max: 40, windowMs: DAY }))
  ) {
    return reply({ ok: false, error: 'rate_limited' }, 429);
  }

  const enquiry = {
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    clientType: CLIENT_TYPES.get(values.clientType) ?? '',
    service: SERVICES.get(values.service) ?? '',
    message: values.message.slice(0, LIMITS.message),
    preferredLanguage: LANGUAGES[values.preferredLanguage] ?? '',
    language: LANGUAGES[body?.lang] ?? '',
    receivedAt: new Date().toISOString(),
    // Proof of consent: the visitor ticked the box for this version of the privacy policy.
    consent: `given (privacy policy of ${LEGAL_VERSION})`,
  };

  // Email the enquiry to the firm's mailbox (see lib/mailer.js for the settings).
  if (isMailConfigured()) {
    try {
      await sendEnquiryEmail(enquiry);
      // Keep personal details out of the server log once email delivery works.
      console.info('[contact] Enquiry emailed', enquiry.receivedAt);
    } catch (error) {
      console.error('[contact] Email delivery failed:', error?.message ?? error);
      // The visitor sees the failure message, which tells them to email the firm directly.
      return reply({ ok: false, error: 'Delivery failed' }, 502);
    }
  } else {
    // Email is not configured (SMTP_USER / SMTP_PASS missing). Personal information is never written to
    // the server log: the visitor is told the message didn't go through and to email the firm directly.
    console.error('[contact] Email not configured; enquiry not delivered', enquiry.receivedAt);
    return reply({ ok: false, error: 'Delivery unavailable' }, 503);
  }

  return reply({ ok: true });
}
