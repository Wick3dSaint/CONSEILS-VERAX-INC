import { claimDueReminders, isDbConfigured, releaseReminder } from './db.js';
import { notifyTwoConsultations } from './notify.js';
import { isMailConfigured } from '../mailer.js';

/**
 * Sends the "two consultations" reminders that are due. Runs every few minutes while the site is up
 * (started in instrumentation.js) and after site visits. Reminder state lives in the database, so a
 * restart only delays a reminder until the next check; each reminder is sent once.
 */
const EVERY_MS = 5 * 60_000;
let running = null;
let lastRun = 0;

export async function processDueReminders() {
  if (!isDbConfigured() || !isMailConfigured()) return 0;
  if (running) return running;
  lastRun = Date.now();
  running = (async () => {
    let sent = 0;
    try {
      for (const { id, bookings } of await claimDueReminders()) {
        try {
          await notifyTwoConsultations(bookings, bookings[bookings.length - 1].lang);
          sent++;
          console.info('[booking] Two-consultation reminder sent for booking', id);
        } catch (error) {
          await releaseReminder(id).catch(() => {});
          console.error('[booking] Reminder email failed (will retry):', error?.message ?? error);
        }
      }
    } catch (error) {
      console.error('[booking] Reminder check failed:', error?.message ?? error);
    } finally {
      running = null;
    }
    return sent;
  })();
  return running;
}

/** After a visit: check if the last check is more than a minute old. Never waits, never throws. */
export function kickReminders() {
  if (Date.now() - lastRun > 60_000) processDueReminders().catch(() => {});
}

export function startReminderTimer() {
  if (globalThis.__veraxReminderTimer) return;
  globalThis.__veraxReminderTimer = setInterval(() => processDueReminders().catch(() => {}), EVERY_MS);
  globalThis.__veraxReminderTimer.unref?.();
  setTimeout(() => processDueReminders().catch(() => {}), 30_000).unref?.();
}
