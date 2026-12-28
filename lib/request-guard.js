import { SITE_URL } from './i18n.js';

/**
 * Checks shared by every form and admin action.
 * - Same site: the request must come from one of this site's own pages (the browser's Origin header).
 *   Browsers send Origin with every POST, so a form on another website can't submit ours.
 * - JSON only: a page on another site can't send a JSON request without asking first (CORS),
 *   and we never say yes.
 * - Size: the body is read only up to a limit, then the request is cut off.
 */

const site = new URL(SITE_URL);
const ALLOWED_ORIGINS = new Set([
  site.origin,
  `${site.protocol}//www.${site.host}`,
  // Extra origins for local testing only (e.g. http://127.0.0.1:3100); never set on the live site.
  ...(process.env.EXTRA_ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean),
]);

export function isSameSite(request) {
  const origin = request.headers.get('origin');
  return Boolean(origin) && ALLOWED_ORIGINS.has(origin);
}

export class BodyTooLargeError extends Error {}
export class InvalidBodyError extends Error {}

/** Reads at most maxBytes of the body (stops as soon as more arrives) and parses it as JSON. */
export async function readJson(request, maxBytes) {
  if (!(request.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) throw new InvalidBodyError();
  if (Number(request.headers.get('content-length') ?? 0) > maxBytes) throw new BodyTooLargeError();
  const reader = request.body?.getReader();
  if (!reader) throw new InvalidBodyError();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new InvalidBodyError();
  }
}

/**
 * Standard handling for a POST from one of our forms: { body } or { response } (an error reply).
 * `reply(body, status)` builds the response in the route's own style.
 */
export async function guardedJson(request, { maxBytes, reply }) {
  if (!isSameSite(request)) return { response: reply({ ok: false, error: 'forbidden' }, 403) };
  try {
    return { body: await readJson(request, maxBytes) };
  } catch (error) {
    if (error instanceof BodyTooLargeError) return { response: reply({ ok: false, error: 'Payload too large' }, 413) };
    return { response: reply({ ok: false, error: 'Invalid JSON' }, 400) };
  }
}

/** Forms send how long the visitor spent on them; bots submit almost instantly. */
export const MIN_FILL_MS = 3000;
export const tooFast = (body) => Number.isFinite(body?.elapsedMs) && body.elapsedMs < MIN_FILL_MS;
