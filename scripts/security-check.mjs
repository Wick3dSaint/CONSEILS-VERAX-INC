/**
 * Security regression test: replays the attacks from the December 2026 assessment against a LOCAL copy
 * of the site and checks that each one is refused. It writes test bookings, so it refuses to run against
 * anything but localhost.
 *
 *   EXTRA_ALLOWED_ORIGINS=http://127.0.0.1:3100 ADMIN_PASSWORD=… DB_…=… npm start   (in one terminal)
 *   BASE=http://127.0.0.1:3100 ADMIN_PASSWORD=… DB_HOST=… DB_USER=… DB_PASSWORD=… DB_NAME=… npm run security:check
 *
 * With the DB_* variables it first clears the abuse counters and the admin row (test database only!).
 */
import { createHmac } from 'node:crypto';

const BASE = process.env.BASE ?? 'http://127.0.0.1:3100';
const host = new URL(BASE).hostname;
if (!['127.0.0.1', 'localhost', '::1'].includes(host)) {
  console.error(`Refusing to run against ${BASE}: this test creates bookings. Use a local copy.`);
  process.exit(2);
}
const PW = process.env.ADMIN_PASSWORD;
const ORIGIN = new URL(BASE).origin;
let failures = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const json = (path, body, headers = {}, method = 'POST') =>
  fetch(BASE + path, { method, headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });

if (process.env.DB_HOST) {
  const mysql = await import('mysql2/promise');
  const c = await mysql.createConnection({ host: process.env.DB_HOST, user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
  await c.query('DELETE FROM rate_events').catch(() => {});
  await c.query('DELETE FROM admin_attempts').catch(() => {});
  await c.query("DELETE FROM site_settings WHERE name = 'admin'").catch(() => {});
  await c.end();
}

/* ---------- browser protections ---------- */
const page = await fetch(BASE + '/en');
check('HSTS header', /max-age=\d{7,}/.test(page.headers.get('strict-transport-security') ?? ''));
const csp = page.headers.get('content-security-policy') ?? '';
check('CSP: only own scripts, no framing, forms stay on site', csp.includes("script-src 'self'") && csp.includes("frame-ancestors 'none'") && csp.includes("form-action 'self'") && csp.includes("object-src 'none'"));

/* ---------- forms: same site, JSON, size ---------- */
const slots = (await (await fetch(BASE + '/api/booking/slots')).json()).slots;
const person = (n) => ({ firstName: 'Test', lastName: `Person ${n}`, email: `sec.${Date.now()}.${n}@example.com`, preferredLanguage: 'en', consent: true, elapsedMs: 9000 });
for (const path of ['/api/contact', '/api/booking', '/api/booking/cancel', '/api/admin/login']) {
  let r = await json(path, person('x'), { Origin: 'https://evil.example' });
  check(`${path}: refused from another website`, r.status === 403, r.status);
  r = await fetch(BASE + path, { method: 'POST', headers: { 'Content-Type': 'text/plain', Origin: ORIGIN }, body: JSON.stringify(person('x')) });
  check(`${path}: refused when not sent as JSON`, r.status === 400, r.status);
  r = await json(path, `{"x":"${'A'.repeat(5 * 1024 * 1024)}"}`);
  check(`${path}: 5 MB body refused`, r.status === 413, r.status);
}

/* ---------- contact form limits ---------- */
let statuses = [];
for (let i = 0; i < 7; i++) statuses.push((await json('/api/contact', { ...person(`c${i}`), message: 'hello' }, { 'X-Real-IP': '198.51.100.10' })).status);
check('contact: 5 per hour from one address, then refused', statuses.slice(0, 5).every((s) => s === 200) && statuses.slice(5).every((s) => s === 429), statuses.join(','));
const fast = await json('/api/contact', { ...person('fast'), elapsedMs: 400 }, { 'X-Real-IP': '198.51.100.11' });
check('contact: instant (bot) submission silently dropped', fast.status === 200);

/* ---------- booking limits and privacy ---------- */
const book = (n, i, ip, extra = {}) => json('/api/booking', { ...person(n), meetingType: 'video', start: slots[i].start, lang: 'en', ...extra }, { 'X-Real-IP': ip });
statuses = [];
for (let i = 0; i < 5; i++) statuses.push((await book(`b${i}`, 100 + i, '198.51.100.20')).status);
check('booking: 3 per day from one address, then refused', statuses.slice(0, 3).every((s) => s === 200) && statuses.slice(3).every((s) => s === 429), statuses.join(','));
const victim = person('victim');
const first = await book('v', 120, '198.51.100.30', { email: victim.email });
const second = await book('v2', 140, '198.51.100.31', { email: victim.email });
const third = await book('snoop', 160, '198.51.100.32', { email: victim.email });
const thirdBody = await third.json();
const stillFree = (await (await fetch(BASE + '/api/booking/slots')).json()).slots.some((s) => s.start === slots[160].start);
check('booking: an email can hold two consultations', first.status === 200 && second.status === 200);
check('booking: a third gets the same answer as a new booking, but nothing is booked', third.status === 200 && thirdBody.ok === true && stillFree, `${third.status} ${JSON.stringify(thirdBody)}, slot still free: ${stillFree}`);
statuses = [];
for (let i = 0; i < 8; i++) statuses.push((await book(`g${i}`, 130 + i, `198.51.100.${40 + i}`)).status);
check('booking: at most 10 a day in all', statuses.filter((s) => s === 200).length <= 10 - 6 && statuses.includes(429), statuses.join(','));

/* ---------- admin portal ---------- */
if (!PW) {
  console.log('SKIP  admin checks (set ADMIN_PASSWORD)');
} else {
  const login = (ip, extra = {}, pw = PW) => json('/api/admin/login', { password: pw, ...extra }, { 'X-Real-IP': ip });
  const cookieOf = (r) => (r.headers.get('set-cookie') ?? '').split(';')[0];
  const get = (path, cookie) => fetch(BASE + path, { headers: { Cookie: cookie } });

  for (const p of ['/api/admin/settings', '/api/admin/bookings', '/api/admin/microsoft']) check(`${p}: refused without signing in`, (await fetch(BASE + p)).status === 401);
  const forged = Buffer.from(JSON.stringify({ iat: Date.now(), exp: Date.now() + 9e9 })).toString('base64url');
  check('forged session cookie refused', (await get('/api/admin/settings', `verax_admin=${forged}.AAAA`)).status === 401);

  let r = await login('10.0.0.1');
  const ck = cookieOf(r);
  check('correct password signs in', r.status === 200 && ck.startsWith('verax_admin='));
  const settings = (await (await get('/api/admin/settings', ck)).json()).settings;
  for (const [label, h] of [['Origin null', { Origin: 'null' }], ['other website + forged X-Forwarded-Host', { Origin: 'https://evil.example', 'X-Forwarded-Host': 'evil.example' }]]) {
    const s = await json('/api/admin/settings', { settings }, { Cookie: ck, ...h }, 'PUT');
    check(`settings change refused (${label})`, s.status === 401, s.status);
  }
  await fetch(BASE + '/api/admin/logout', { method: 'POST', headers: { Cookie: ck, Origin: ORIGIN } });
  await new Promise((res) => setTimeout(res, 5));
  check('"Sign out" ends the session (old cookie refused)', (await get('/api/admin/settings', ck)).status === 401);

  for (let i = 0; i < 31; i++) await login(`198.18.${i}.1`, {}, 'wrong-password');
  const t = Date.now();
  r = await login('10.0.0.2');
  check('flood of wrong passwords no longer locks the owner out (slowed instead)', r.status === 200 && Date.now() - t >= 1900, `${r.status} after ${Date.now() - t} ms`);
  for (let i = 0; i < 3; i++) await login('198.18.200.1', {}, 'wrong-password');
  check('one connection is locked after 3 wrong passwords (for an hour)', (await login('198.18.200.1')).status === 429);

  // Sessions expire after 15 minutes without activity; the keep-alive renews them (same sign-in time).
  const ckA = cookieOf(await login('10.0.0.5'));
  const payloadOf = (c) => JSON.parse(Buffer.from(c.split('=')[1].split('.')[0], 'base64url').toString());
  const pA = payloadOf(ckA);
  check('session lasts 15 minutes without activity', Math.abs(pA.exp - Date.now() - 15 * 60_000) < 10_000, `${Math.round((pA.exp - Date.now()) / 60_000)} min`);
  await new Promise((res) => setTimeout(res, 1100));
  const keep = await fetch(BASE + '/api/admin/session', { method: 'POST', headers: { Cookie: ckA, Origin: ORIGIN } });
  const pB = payloadOf(cookieOf(keep));
  check('activity renews the session (same sign-in time, later expiry)', keep.status === 200 && pB.iat === pA.iat && pB.exp > pA.exp);
  const keepX = await fetch(BASE + '/api/admin/session', { method: 'POST', headers: { Cookie: ckA, Origin: 'https://evil.example' } });
  check('keep-alive refused from another website', keepX.status === 401);
  const expired = Buffer.from(JSON.stringify({ iat: Date.now() - 20 * 60_000, exp: Date.now() - 60_000 })).toString('base64url');
  check('an expired session is refused', (await get('/api/admin/settings', `verax_admin=${expired}.${ckA.split('.')[1]}`)).status === 401);

  // Two-step: turn on, then try to reuse a code.
  const ck2 = cookieOf(r);
  const start = await (await json('/api/admin/two-step', { action: 'start' }, { Cookie: ck2 })).json();
  const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const key = (() => { let bits = 0, v = 0; const out = []; for (const ch of start.secret) { v = (v << 5) | B32.indexOf(ch); bits += 5; if (bits >= 8) { out.push((v >>> (bits - 8)) & 255); bits -= 8; } } return Buffer.from(out); })();
  const code = (offset = 0) => { const c = Buffer.alloc(8); c.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000) + offset)); const h = createHmac('sha1', key).update(c).digest(); const o = h[h.length - 1] & 15; return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1e6).padStart(6, '0'); };
  const confirm = await json('/api/admin/two-step', { action: 'confirm', code: code(-1) }, { Cookie: ck2 });
  check('two-step verification turns on', confirm.status === 200);
  const ok1 = await login('10.0.0.3', { code: code(0) });
  const reuse = await login('10.0.0.4', { code: code(0) });
  check('a two-step code works once only', ok1.status === 200 && reuse.status === 401, `${ok1.status}, reuse ${reuse.status}`);
  const ck3 = cookieOf(ok1);
  await json('/api/admin/two-step', { action: 'disable', code: code(1) }, { Cookie: ck3 });
}

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll security checks passed.');
process.exit(failures ? 1 : 0);
