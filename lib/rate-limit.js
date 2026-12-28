import { db, isDbConfigured } from './db.js';

/**
 * Abuse limits. Counts are kept in the database (table rate_events), so a restart doesn't reset
 * them; without a database, or if it fails, an in-memory count is used instead.
 */

const memory = new Map();

function memoryHit(bucket, { max, windowMs }) {
  const now = Date.now();
  const recent = (memory.get(bucket) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    memory.set(bucket, recent);
    return true;
  }
  recent.push(now);
  memory.set(bucket, recent);
  if (memory.size > 5000) memory.clear();
  return false;
}

/** Counts an action in `bucket`; true if `max` was already reached within `windowMs` (then not counted). */
export async function rateLimited(bucket, { max, windowMs }) {
  if (!isDbConfigured()) return memoryHit(bucket, { max, windowMs });
  try {
    const p = await db();
    const since = new Date(Date.now() - windowMs);
    const [[row]] = await p.query('SELECT COUNT(*) AS n FROM rate_events WHERE bucket = ? AND at > ?', [bucket, since]);
    if (row.n >= max) return true;
    await p.query('INSERT INTO rate_events (bucket, at) VALUES (?, ?)', [bucket, new Date()]);
    // Addresses are kept two days at most (privacy policy): clear older ones on every write.
    await p.query('DELETE FROM rate_events WHERE at < ?', [new Date(Date.now() - 2 * 86_400_000)]);
    return false;
  } catch {
    return memoryHit(bucket, { max, windowMs });
  }
}

/** The visitor's address as seen by Hostinger's front-end proxy (which replaces X-Real-IP). */
export function clientIp(request) {
  const real = request.headers.get('x-real-ip');
  if (real) return real.trim().slice(0, 64);
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',').at(-1).trim().slice(0, 64) : 'unknown';
}

export const HOUR = 3_600_000;
export const DAY = 24 * HOUR;
