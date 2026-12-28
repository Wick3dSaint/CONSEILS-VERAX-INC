import { BOOKING } from '@/lib/booking/config';
import { bookedStarts, isDbConfigured } from '@/lib/booking/db';
import { candidateSlots } from '@/lib/booking/slots';
import { getSettings } from '@/lib/settings';
import { isMicrosoftConfigured } from '@/lib/microsoft';
import { kickReminders } from '@/lib/booking/reminders';

export const dynamic = 'force-dynamic';

const noStore = { 'Cache-Control': 'private, no-store' };

/** Open slots for the next four weeks (times are ISO instants; the page shows them in Eastern Time). */
export async function GET() {
  kickReminders(); // also check for due reminders when people visit the booking page
  if (!isDbConfigured()) {
    return Response.json({ ok: false, error: 'unavailable' }, { status: 503, headers: noStore });
  }
  try {
    const slots = candidateSlots((await getSettings()).booking);
    const taken = slots.length ? await bookedStarts(slots[0].start, slots.at(-1).start) : new Set();
    return Response.json(
      // teams: video calls get a Microsoft Teams link automatically (decided live, not when pages are built).
      { ok: true, timeZone: BOOKING.timeZone, teams: isMicrosoftConfigured(), slots: slots.filter((s) => !taken.has(s.start)) },
      { headers: noStore },
    );
  } catch (error) {
    console.error('[booking] Could not load slots:', error?.message ?? error);
    return Response.json({ ok: false, error: 'unavailable' }, { status: 503, headers: noStore });
  }
}
