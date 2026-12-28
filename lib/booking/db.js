import { createHash, randomBytes } from 'node:crypto';
import { db, fromSql, isDbConfigured, toSql } from '../db.js';

/**
 * Booking storage. Double bookings are impossible: the unique key (slot_start, active) allows
 * only one active booking per slot, even if two people confirm at the same instant. A cancelled
 * booking sets active to NULL, which frees the slot (NULLs never collide in a unique key).
 */

export { isDbConfigured };
export class SlotTakenError extends Error {}
export class AlreadyBookedError extends Error {
  constructor(existing) {
    super('already booked');
    this.existing = existing; // the upcoming bookings this email already has
  }
}

/** Upcoming consultations one email address can hold at once. */
export const MAX_UPCOMING_PER_EMAIL = 2;
const HOUR = 3_600_000;
// Reminder about two consultations: 24 h after the second booking, or 12 h before the earlier one if sooner.
export const REMIND_AFTER_MS = 24 * HOUR;
export const REMIND_BEFORE_MS = 12 * HOUR;

const hash = (token) => createHash('sha256').update(token).digest('hex');

/** Start times (ISO) of active bookings in a range. */
export async function bookedStarts(fromIso, toIso) {
  const [rows] = await (await db()).query(
    'SELECT slot_start FROM bookings WHERE active = 1 AND slot_start BETWEEN ? AND ?',
    [toSql(fromIso), toSql(toIso)],
  );
  return new Set(rows.map((r) => fromSql(r.slot_start)));
}

/** Calendar day (YYYY-MM-DD) of an instant, in Eastern Time. */
const easternDay = (iso, timeZone) => new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));

/**
 * When to remind a client who now holds two consultations to cancel the one they won't attend:
 * 24 h after the second booking, or 12 h before the earlier consultation if that is sooner (right away
 * if that moment has passed). Null when no reminder is needed: both on the same day (e.g. back to back).
 */
export function reminderTime(newStart, otherStart, timeZone, now = Date.now()) {
  if (easternDay(newStart, timeZone) === easternDay(otherStart, timeZone)) return null;
  const earlier = Math.min(new Date(newStart).getTime(), new Date(otherStart).getTime());
  return new Date(Math.max(now, Math.min(now + REMIND_AFTER_MS, earlier - REMIND_BEFORE_MS)));
}

/**
 * Saves a booking. Throws SlotTakenError if the slot was just taken, and AlreadyBookedError if this
 * email already holds the maximum of upcoming consultations. A second consultation gets a reminder
 * time (see reminderTime). Returns { id, cancelToken, other } — other: the email's earlier booking, if any.
 */
export async function createBooking(b, timeZone) {
  const p = await db();
  const [existing] = await p.query(
    'SELECT * FROM bookings WHERE email = ? AND active = 1 AND slot_start > UTC_TIMESTAMP() ORDER BY slot_start LIMIT 5',
    [b.email],
  );
  if (existing.length >= MAX_UPCOMING_PER_EMAIL) throw new AlreadyBookedError(existing.map(toBooking));
  const other = existing.length ? toBooking(existing[0]) : null;
  const remindAt = other ? reminderTime(b.start, other.start, timeZone) : null;

  const cancelToken = randomBytes(24).toString('base64url');
  try {
    const [result] = await p.query(
      `INSERT INTO bookings
        (slot_start, active, first_name, last_name, email, phone, meeting_type, message, lang, cancel_token_hash, created_at, remind_at)
       VALUES (?, 1, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), ?)`,
      [toSql(b.start), b.firstName, b.lastName, b.email, b.phone || null, b.meetingType, b.message || null, b.lang, hash(cancelToken), remindAt ? toSql(remindAt.toISOString()) : null],
    );
    return { id: result.insertId, cancelToken, other, remindAt };
  } catch (error) {
    if (error?.code === 'ER_DUP_ENTRY') throw new SlotTakenError();
    throw error;
  }
}

function toBooking(row) {
  return {
    id: row.id,
    start: fromSql(row.slot_start),
    active: row.active === 1,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    meetingType: row.meeting_type,
    message: row.message,
    lang: row.lang,
    outlookEventId: row.outlook_event_id ?? null,
  };
}

/** Remembers the Outlook calendar event created for a booking, so cancelling it cancels the event. */
export async function setOutlookEvent(id, eventId) {
  await (await db()).query('UPDATE bookings SET outlook_event_id = ? WHERE id = ?', [eventId, id]);
}

/** The booking a cancellation link points to, or null. */
export async function findByCancelToken(token) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) return null;
  const h = hash(token);
  // The link in the confirmation, or the one in a "two consultations" reminder.
  const [rows] = await (await db()).query('SELECT * FROM bookings WHERE cancel_token_hash = ? OR reminder_token_hash = ? LIMIT 1', [h, h]);
  return rows.length ? toBooking(rows[0]) : null;
}

/**
 * Reminders about two consultations that are due. For each, claims it (so it is sent once), then
 * returns both of the client's upcoming consultations with fresh cancel links. A reminder whose
 * client has since cancelled one (or whose earlier consultation has started) is closed without sending.
 * Returns [{ bookings: [{ ...booking, cancelToken }] }].
 */
export async function claimDueReminders(limit = 20) {
  const p = await db();
  const [due] = await p.query(
    'SELECT * FROM bookings WHERE remind_at IS NOT NULL AND reminded_at IS NULL AND remind_at <= UTC_TIMESTAMP() ORDER BY remind_at LIMIT ?',
    [limit],
  );
  const out = [];
  for (const row of due) {
    const [claim] = await p.query('UPDATE bookings SET reminded_at = UTC_TIMESTAMP() WHERE id = ? AND reminded_at IS NULL', [row.id]);
    if (claim.affectedRows !== 1) continue; // another server process took it
    const [rows] = await p.query(
      'SELECT * FROM bookings WHERE email = ? AND active = 1 AND slot_start > UTC_TIMESTAMP() ORDER BY slot_start LIMIT 5',
      [row.email],
    );
    if (rows.length < 2 || !rows.some((r) => r.id === row.id)) continue; // one was cancelled, or this one is past/cancelled
    const bookings = [];
    for (const r of rows.slice(0, 2)) {
      const cancelToken = randomBytes(24).toString('base64url');
      await p.query('UPDATE bookings SET reminder_token_hash = ? WHERE id = ?', [hash(cancelToken), r.id]);
      bookings.push({ ...toBooking(r), cancelToken });
    }
    out.push({ id: row.id, bookings });
  }
  return out;
}

/** A reminder could not be sent: make it due again (next check). */
export async function releaseReminder(id) {
  await (await db()).query('UPDATE bookings SET reminded_at = NULL WHERE id = ?', [id]);
}

/** Cancels an upcoming booking. Returns the booking, or null if nothing was cancelled. */
export async function cancelBooking(token) {
  const booking = await findByCancelToken(token);
  if (!booking || !booking.active || new Date(booking.start) <= new Date()) return null;
  const [result] = await (await db()).query(
    'UPDATE bookings SET active = NULL, cancelled_at = UTC_TIMESTAMP() WHERE id = ? AND active = 1',
    [booking.id],
  );
  return result.affectedRows === 1 ? booking : null;
}

/** Bookings from `fromIso` onward (upcoming and recent), for the admin portal. */
export async function listBookings(fromIso) {
  const [rows] = await (await db()).query(
    'SELECT * FROM bookings WHERE slot_start >= ? ORDER BY slot_start ASC LIMIT 500',
    [toSql(fromIso)],
  );
  return rows.map((row) => ({ ...toBooking(row), createdAt: fromSql(row.created_at), cancelledAt: row.cancelled_at ? fromSql(row.cancelled_at) : null }));
}

/** Cancels an upcoming booking by id (admin). Returns the booking, or null if nothing was cancelled. */
export async function cancelBookingById(id) {
  const [rows] = await (await db()).query('SELECT * FROM bookings WHERE id = ? LIMIT 1', [id]);
  if (!rows.length) return null;
  const booking = toBooking(rows[0]);
  if (!booking.active || new Date(booking.start) <= new Date()) return null;
  const [result] = await (await db()).query(
    'UPDATE bookings SET active = NULL, cancelled_at = UTC_TIMESTAMP() WHERE id = ? AND active = 1',
    [id],
  );
  return result.affectedRows === 1 ? booking : null;
}
