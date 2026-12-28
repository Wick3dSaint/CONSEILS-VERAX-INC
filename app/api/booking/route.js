import { AlreadyBookedError, SlotTakenError, createBooking, isDbConfigured } from '@/lib/booking/db';
import { notifyAlreadyBooked, notifyBooked } from '@/lib/booking/notify';
import { BOOKING } from '@/lib/booking/config';
import { findOfferedSlot } from '@/lib/booking/slots';
import { DAY, clientIp, rateLimited } from '@/lib/rate-limit';
import { guardedJson, tooFast } from '@/lib/request-guard';
import { getSettings } from '@/lib/settings';
import { validateBooking } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 16 * 1024;
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });

export async function POST(request) {
  if (!isDbConfigured()) return reply({ ok: false, error: 'unavailable' }, 503);

  const { body, response } = await guardedJson(request, { maxBytes: MAX_BODY_BYTES, reply });
  if (response) return response;

  // Honeypot (only bots fill the hidden field) and bots that submit instantly: pretend success, book nothing.
  if ((typeof body?.website === 'string' && body.website.trim() !== '') || tooFast(body)) return reply({ ok: true });

  const { values, errors, isValid } = validateBooking(body);
  if (!isValid) return reply({ ok: false, errors }, 422);

  // Limits: 3 bookings a day from one connection, 10 a day in all (each sends an invitation in the firm's name).
  if (
    (await rateLimited(`book:ip:${clientIp(request)}`, { max: 3, windowMs: DAY })) ||
    (await rateLimited('book:all', { max: 10, windowMs: DAY }))
  ) {
    return reply({ ok: false, error: 'rate_limited' }, 429);
  }

  // Only slots the rules currently offer can be booked (not past, not today, not a holiday…).
  const slot = findOfferedSlot(values.start, (await getSettings()).booking);
  if (!slot) return reply({ ok: false, error: 'slot_taken' }, 409);

  const lang = body?.lang === 'fr' ? 'fr' : 'en';
  const booking = { ...values, start: slot.start, lang };
  try {
    const { id, cancelToken, other, remindAt } = await createBooking(booking, BOOKING.timeZone);
    await notifyBooked({ ...booking, id, other, remindAt }, cancelToken);
    console.info('[booking] Booked', id, slot.start);
    return reply({ ok: true, start: slot.start });
  } catch (error) {
    if (error instanceof SlotTakenError) return reply({ ok: false, error: 'slot_taken' }, 409);
    if (error instanceof AlreadyBookedError) {
      // Same answer as a new booking, so the form never reveals whether someone already has a consultation.
      // The email goes to that address only, and says which consultation it already has.
      await notifyAlreadyBooked(error.existing);
      console.info('[booking] Request over the limit for bookings', error.existing.map((b) => b.id).join(', '));
      return reply({ ok: true, start: slot.start });
    }
    console.error('[booking] Could not save booking:', error?.message ?? error);
    return reply({ ok: false, error: 'unavailable' }, 503);
  }
}
