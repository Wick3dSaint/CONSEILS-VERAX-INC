/** Runs once when the server starts. */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { startReminderTimer } = await import('./lib/booking/reminders.js');
    startReminderTimer();
  }
}
