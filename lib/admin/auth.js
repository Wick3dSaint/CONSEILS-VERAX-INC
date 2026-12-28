import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { db, isDbConfigured } from '../db.js';
import { readRow, writeRow } from '../settings.js';
import { isSameSite } from '../request-guard.js';

/**
 * Admin portal security.
 * - Password: the ADMIN_PASSWORD environment variable (set in hPanel; at least 12 characters).
 * - Optional two-step verification: 6-digit codes from an authenticator app (TOTP, RFC 6238).
 * - Session: a signed, HttpOnly cookie valid 8 hours. Signing out, changing the password or the
 *   two-step setting ends every session (sessions issued before that moment stop working).
 * - Each two-step code works once.
 * - Guessing protection: 5 failed attempts from one address within 15 minutes lock that address
 *   for the rest of the window. Past 30 failures overall, every attempt is slowed down instead of
 *   blocked, so a flood of wrong passwords can't lock the owner out.
 */

export const COOKIE = 'verax_admin';
const SESSION_HOURS = 8; // longest a session can last, even with activity
export const IDLE_MINUTES = 15; // signed out after this long without activity
const WINDOW_MIN = 60;
const MAX_PER_IP = 3; // wrong passwords per connection per hour
const MAX_TOTAL = 30; // past this many per hour overall, attempts are slowed (never blocked)
export const MIN_PASSWORD = 12;

export function passwordConfigured() {
  return (process.env.ADMIN_PASSWORD ?? '').length >= MIN_PASSWORD;
}

const digest = (key, value) => createHmac('sha256', key).update(value).digest();

export function checkPassword(input) {
  if (!passwordConfigured() || typeof input !== 'string') return false;
  // Compare fixed-length digests so the comparison takes the same time whatever is typed.
  const key = 'verax-admin-password';
  return timingSafeEqual(digest(key, input), digest(key, process.env.ADMIN_PASSWORD));
}

/* ------------------------------------------------------------------ */
/* Two-step verification (TOTP)                                         */
/* ------------------------------------------------------------------ */

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Encode(buf) {
  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}

function base32Decode(str) {
  let bits = 0;
  let value = 0;
  const out = [];
  for (const ch of str.replace(/=+$/, '').toUpperCase()) {
    const idx = B32.indexOf(ch);
    if (idx < 0) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

export function newTotpSecret() {
  return base32Encode(randomBytes(20));
}

export function totpCode(secret, time = Date.now(), step = 30) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(time / 1000 / step)));
  const h = createHmac('sha1', base32Decode(secret)).update(counter).digest();
  const offset = h[h.length - 1] & 15;
  const bin = ((h[offset] & 127) << 24) | (h[offset + 1] << 16) | (h[offset + 2] << 8) | h[offset + 3];
  return String(bin % 1_000_000).padStart(6, '0');
}

/** The 30-second step the code belongs to (current, just before or just after: clock drift), or null. */
export function totpStep(secret, code) {
  const clean = String(code ?? '').replace(/\s/g, '');
  if (!/^\d{6}$/.test(clean) || !secret) return null;
  const now = Date.now();
  for (const w of [-1, 0, 1]) {
    const time = now + w * 30_000;
    if (timingSafeEqual(Buffer.from(totpCode(secret, time)), Buffer.from(clean))) return Math.floor(time / 30_000);
  }
  return null;
}

/** Checks a code and uses it up: the same code (or an older one) is refused afterwards. */
export async function useTotp(secret, code) {
  const step = totpStep(secret, code);
  if (step === null) return false;
  const row = await readAdminRow();
  if (Number.isInteger(row.lastTotpStep) && step <= row.lastTotpStep) return false;
  await updateAdminRow({ lastTotpStep: step });
  return true;
}

export function otpauthUri(secret) {
  const label = encodeURIComponent('Conseils Verax:admin');
  return `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent('Conseils Verax')}&algorithm=SHA1&digits=6&period=30`;
}

/* Stored in site_settings under "admin": { totpEnabled, totpSecret, pendingSecret, lastTotpStep, sessionsValidAfter }. */
async function readAdminRow() {
  if (!isDbConfigured()) return {};
  return (await readRow('admin')) ?? {};
}

async function updateAdminRow(patch) {
  await writeRow('admin', { ...(await readAdminRow()), ...patch });
}

/** { enabled, secret, pending } */
export async function getTwoStep() {
  const row = await readAdminRow();
  return { enabled: Boolean(row.totpEnabled && row.totpSecret), secret: row.totpSecret ?? null, pending: row.pendingSecret ?? null };
}

export async function setTwoStep({ enabled, secret, pending }) {
  await updateAdminRow({ totpEnabled: Boolean(enabled), totpSecret: secret ?? null, pendingSecret: pending ?? null });
}

/** Ends every session issued until now (used by "Sign out"). */
export async function endAllSessions() {
  await updateAdminRow({ sessionsValidAfter: Date.now() });
}

/* ------------------------------------------------------------------ */
/* Session cookie                                                       */
/* ------------------------------------------------------------------ */

function sessionKey(totpSecret) {
  return digest('verax-admin-session', `${process.env.ADMIN_PASSWORD ?? ''}:${totpSecret ?? ''}`);
}

/**
 * A session cookie value. It expires after IDLE_MINUTES unless renewed by activity (keep-alive), and
 * never lasts more than SESSION_HOURS from sign-in (`startedAt`, kept when renewing).
 */
export function createSession(totpSecret, startedAt = Date.now()) {
  const now = Date.now();
  const exp = Math.min(startedAt + SESSION_HOURS * 3_600_000, now + IDLE_MINUTES * 60_000);
  const payload = Buffer.from(JSON.stringify({ iat: startedAt, exp })).toString('base64url');
  const sig = createHmac('sha256', sessionKey(totpSecret)).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySession(value, totpSecret, validAfter = 0) {
  if (!passwordConfigured() || typeof value !== 'string' || value.split('.').length !== 2) return false;
  const [payload, sig] = value.split('.');
  const expected = createHmac('sha256', sessionKey(totpSecret)).update(payload).digest('base64url');
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try {
    const { iat, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return exp > Date.now() && Number(iat) >= validAfter;
  } catch {
    return false;
  }
}

export function cookieOptions(request, maxAgeSeconds = IDLE_MINUTES * 60) {
  const https = request?.headers?.get('x-forwarded-proto') === 'https' || request?.url?.startsWith('https:');
  return { httpOnly: true, secure: Boolean(https), sameSite: 'strict', path: '/', maxAge: maxAgeSeconds };
}

/** The signed-in session for a cookie value — { startedAt, totpSecret } — or null. */
export async function adminSession(cookieValue) {
  if (!cookieValue) return null;
  let row;
  try {
    row = await readAdminRow();
  } catch {
    return null; // can't check whether the session was ended: refuse
  }
  const secret = row.totpEnabled && row.totpSecret ? row.totpSecret : null;
  if (!verifySession(cookieValue, secret, Number(row.sessionsValidAfter) || 0)) return null;
  const { iat } = JSON.parse(Buffer.from(cookieValue.split('.')[0], 'base64url').toString());
  return { startedAt: Number(iat), totpSecret: secret };
}

/** Is this request from a signed-in admin? (Reads the cookie and the current two-step secret.) */
export async function isAdminSession(cookieValue) {
  return Boolean(await adminSession(cookieValue));
}

/** For API routes: signed in, and (for changes) sent from this site's own pages. */
export async function requireAdmin(request, { mutating = false } = {}) {
  // Changes must come from this site's own pages (fixed list of addresses, not a header the request sets).
  if (mutating && !isSameSite(request)) return false;
  return isAdminSession(request.cookies.get(COOKIE)?.value);
}

/* ------------------------------------------------------------------ */
/* Guessing protection                                                  */
/* ------------------------------------------------------------------ */

const memory = [];

/** { locked: this address is blocked for now, slow: so many failures overall that attempts are slowed down } */
export async function loginThrottle(ip) {
  const since = new Date(Date.now() - WINDOW_MIN * 60_000);
  try {
    const p = await db();
    const [[mine]] = await p.query('SELECT COUNT(*) AS n FROM admin_attempts WHERE ip = ? AND at > ?', [ip, since]);
    const [[all]] = await p.query('SELECT COUNT(*) AS n FROM admin_attempts WHERE at > ?', [since]);
    return { locked: mine.n >= MAX_PER_IP, slow: all.n >= MAX_TOTAL };
  } catch {
    const recent = memory.filter((a) => a.at > since);
    return { locked: recent.filter((a) => a.ip === ip).length >= MAX_PER_IP, slow: recent.length >= MAX_TOTAL };
  }
}

export async function recordFailure(ip) {
  memory.push({ ip, at: new Date() });
  if (memory.length > 500) memory.splice(0, memory.length - 500);
  try {
    const p = await db();
    await p.query('INSERT INTO admin_attempts (ip, at) VALUES (?, UTC_TIMESTAMP())', [ip]);
    await p.query('DELETE FROM admin_attempts WHERE at < UTC_TIMESTAMP() - INTERVAL 1 DAY');
  } catch {
    /* in-memory record above still applies */
  }
}

export async function clearFailures(ip) {
  try {
    await (await db()).query('DELETE FROM admin_attempts WHERE ip = ?', [ip]);
  } catch {
    /* ignore */
  }
}
