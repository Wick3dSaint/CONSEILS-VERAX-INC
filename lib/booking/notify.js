import { SITE_URL, getContent, localePath } from '../i18n.js';
import { firmAddresses, isMailConfigured, oneLine, sendMail } from '../mailer.js';
import { BOOKING } from './config.js';
import { longDateFormat } from '../dates.js';
import { linesToHtml } from '../emailHtml.js';
import { LEGAL_VERSION } from '../content/legal-en.js';
import { cancelConsultationEvent, createConsultationEvent, isMicrosoftConfigured } from '../microsoft.js';
import { setOutlookEvent } from './db.js';

/** "{name} is {x}" → fills the {placeholders}. */
export function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
}

const LOCALES = { fr: 'fr-CA', en: 'en-CA' };

/** Date and time of a slot, in Eastern Time, for the given language. */
export function formatSlot(startIso, lang) {
  const date = new Date(startIso);
  const locale = LOCALES[lang] ?? 'en-CA';
  return {
    date: longDateFormat(locale, {
      timeZone: BOOKING.timeZone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date),
    time: new Intl.DateTimeFormat(locale, { timeZone: BOOKING.timeZone, hour: 'numeric', minute: '2-digit' }).format(date),
  };
}

/* ------------------------------------------------------------------ */
/* Calendar file (.ics)                                                 */
/* ------------------------------------------------------------------ */

const icsDate = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsText = (t) =>
  String(t)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n|\u2028|\u2029/g, '\\n') // any line break, including a lone CR, stays inside the text
    .replace(/[\u0000-\u001f\u007f]/g, ' ');

/** Folds lines longer than 75 octets, as the iCalendar format requires. */
function fold(line) {
  const bytes = Buffer.from(line, 'utf8');
  if (bytes.length <= 75) return line;
  const out = [];
  let current = '';
  for (const ch of line) {
    if (Buffer.byteLength(current + ch, 'utf8') > (out.length ? 74 : 75)) {
      out.push(current);
      current = ch;
    } else current += ch;
  }
  out.push(current);
  return out.join('\r\n ');
}

function calendarFile({ booking, method, summary, description }) {
  const start = new Date(booking.start);
  const end = new Date(start.getTime() + BOOKING.slotMinutes * 60_000);
  const { sender } = firmAddresses();
  const lines = [
    'BEGIN:VCALENDAR',
    'PRODID:-//Conseils Verax//Online booking//EN',
    'VERSION:2.0',
    'CALSCALE:GREGORIAN',
    `METHOD:${method}`,
    'BEGIN:VEVENT',
    `UID:booking-${booking.id}@conseilsverax.ca`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SEQUENCE:${method === 'CANCEL' ? 1 : 0}`,
    `STATUS:${method === 'CANCEL' ? 'CANCELLED' : 'CONFIRMED'}`,
    `SUMMARY:${icsText(summary)}`,
    `DESCRIPTION:${icsText(description)}`,
    ...(sender ? [`ORGANIZER;CN=Conseils Verax:mailto:${sender}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

/* ------------------------------------------------------------------ */
/* Emails                                                               */
/* ------------------------------------------------------------------ */

function howLine(booking, e, teams = false) {
  if (booking.meetingType === 'phone') return fill(e.phoneHow, { phone: booking.phone });
  return teams ? e.videoHowTeams : e.videoHow;
}

/**
 * Confirms a booking. With Microsoft 365 connected, the consultation goes into the firm's Outlook
 * calendar and the client receives the Outlook invitation (with a Teams link for a video call),
 * which replaces the website's own confirmation email. Otherwise, or if Microsoft can't be reached,
 * the client gets the confirmation email with a calendar file. The firm is always notified.
 * Never throws: the booking is already saved.
 */
export async function notifyBooked(booking, cancelToken) {
  const dict = await getContent(booking.lang);
  const e = dict.bookingPage.emails;
  const when = formatSlot(booking.start, booking.lang);
  const cancelUrl = `${SITE_URL}${localePath(booking.lang, '/book/cancel')}?token=${encodeURIComponent(cancelToken)}`;
  const name = oneLine(`${booking.firstName} ${booking.lastName}`);

  // The client's confirmation, as lines: the cancel line is a link in the HTML version, the address in plain text.
  const cancelLink = { link: { ...e.cancelLink, url: cancelUrl } };
  const clientLines = (teams) => [
    fill(e.greeting, { firstName: oneLine(booking.firstName) }),
    '',
    e.confirmed,
    '',
    fill(e.when, when),
    fill(e.how, { how: howLine(booking, e, teams) }),
    booking.meetingType === 'phone' ? e.noShowPhone : e.noShowVideo,
    '',
    cancelLink,
    '',
    fill(e.questions, { email: dict.site.email, phone: dict.site.phone }),
    '',
    e.signoff,
  ];
  const clientText = (teams) =>
    clientLines(teams)
      .map((l) => (typeof l === 'string' ? l : fill(e.cancelLine, { url: cancelUrl })))
      .join('\n');
  const clientHtml = (teams) => linesToHtml(clientLines(teams));

  // 1. Outlook calendar event + invitation (Teams for video calls).
  let outlook = null;
  if (isMicrosoftConfigured()) {
    try {
      const teams = booking.meetingType === 'video';
      outlook = await createConsultationEvent({
        bookingId: booking.id,
        start: booking.start,
        minutes: BOOKING.slotMinutes,
        // Title of the event in both calendars (and the invitation's subject): "Consultation - First Last".
        subject: `Consultation - ${name}`,
        text: clientText(teams),
        html: clientHtml(teams),
        client: { email: oneLine(booking.email), name },
        teams,
      });
      await setOutlookEvent(booking.id, outlook.id).catch((error) =>
        console.error('[booking] Could not save the Outlook event id:', error?.message ?? error),
      );
    } catch (error) {
      console.error('[booking] Outlook event not created; sending the email confirmation instead:', error?.message ?? error);
      outlook = null;
    }
  }

  if (!isMailConfigured()) {
    console.warn('[booking] Email not configured; no confirmation sent for booking', booking.id);
    return;
  }
  const { sender, inbox } = firmAddresses();

  const clientEmail = outlook
    ? Promise.resolve() // the Outlook invitation is the client's confirmation
    : sendMail({
    from: { name: 'Conseils Verax', address: sender },
    to: { name, address: booking.email },
    replyTo: inbox,
    subject: fill(e.confirmSubject, when),
    text: clientText(false),
    html: clientHtml(false),
    icalEvent: {
      filename: 'consultation.ics',
      method: 'PUBLISH',
      content: calendarFile({
        booking,
        method: 'PUBLISH',
        summary: e.calendarTitle,
        description: `${howLine(booking, e)}\n\n${fill(e.cancelLine, { url: cancelUrl })}`,
      }),
    },
  });

  // The firm's notification is in English, like contact-form enquiries.
  const firmWhen = formatSlot(booking.start, 'en');
  const how =
    booking.meetingType === 'phone'
      ? `Phone call — call ${booking.phone}`
      : outlook?.joinUrl
        ? `Video call — Microsoft Teams: ${outlook.joinUrl}`
        : outlook
          ? 'Video call — Microsoft Teams (link in your Outlook calendar)'
          : 'Video call — send them the video link';
  const outlookLine = !isMicrosoftConfigured()
    ? null
    : outlook
      ? 'Outlook: added to your calendar; the client received your invitation.'
      : 'Outlook: COULD NOT add this to your calendar. Add it yourself (the client got the email confirmation instead).';
  const firmText = [
    `${name} booked a first consultation.`,
    '',
    `When: ${firmWhen.date}, ${firmWhen.time} Eastern Time (${BOOKING.slotMinutes} minutes)`,
    `How: ${how}`,
    `Email: ${oneLine(booking.email)}`,
    `Phone: ${booking.phone || '—'}`,
    `Site language: ${booking.lang === 'fr' ? 'French' : 'English'}`,
    `Consent: ${booking.consent ? `given (privacy policy of ${LEGAL_VERSION})` : '—'}`,
    ...(outlookLine ? [outlookLine] : []),
    ...(booking.other
      ? [
          `Also booked with this email: ${formatSlot(booking.other.start, 'en').date}, ${formatSlot(booking.other.start, 'en').time} ET.` +
            (booking.remindAt ? ' If both stay booked, the client is reminded to cancel the one they won’t attend.' : ' Same day: no reminder.'),
        ]
      : []),
    '',
    'Message:',
    booking.message || '(none)',
    '',
    '—',
    'Booked on the Conseils Verax website. Reply to this email to write to the client.',
  ].join('\n');

  const firmEmail = sendMail({
    from: { name: 'Conseils Verax website', address: sender },
    to: inbox,
    replyTo: { name, address: oneLine(booking.email) },
    subject: `New booking: ${name} — ${firmWhen.date}, ${firmWhen.time} ET (${booking.meetingType})`,
    text: firmText,
    // Calendar file only when the event isn't already in Outlook (avoids a duplicate entry).
    ...(outlook
      ? {}
      : {
          icalEvent: {
            filename: 'booking.ics',
            method: 'PUBLISH',
            content: calendarFile({ booking, method: 'PUBLISH', summary: `Consultation - ${name}`, description: firmText }),
          },
        }),
  });

  const results = await Promise.allSettled([clientEmail, firmEmail]);
  for (const r of results) if (r.status === 'rejected') console.error('[booking] Email failed:', r.reason?.message ?? r.reason);
}

/**
 * Tells the client and the firm that a booking is cancelled. With an Outlook event, cancelling the
 * event sends the client Outlook's cancellation (and frees the firm's calendar); otherwise, or if
 * that fails, the client gets the cancellation email. Never throws.
 */
/**
 * Someone asked to book with an email address that already holds the maximum of upcoming consultations.
 * No booking is made; that address (only) is told which consultations it has. Never throws.
 */
export async function notifyAlreadyBooked(existing) {
  if (!isMailConfigured() || !existing?.length) return;
  const first = existing[0];
  try {
    const e = (await getContent(first.lang)).bookingPage.emails;
    const { sender, inbox } = firmAddresses();
    await sendMail({
      from: { name: 'Conseils Verax', address: sender },
      to: { name: oneLine(`${first.firstName} ${first.lastName}`), address: first.email },
      replyTo: inbox,
      subject: e.alreadySubject,
      text: [
        fill(e.greeting, { firstName: oneLine(first.firstName) }),
        '',
        e.alreadyBody,
        ...existing.map((b) => fill(e.listItem, formatSlot(b.start, first.lang))),
        '',
        fill(e.alreadyChange, { url: `${SITE_URL}${localePath(first.lang, '/book')}` }),
        '',
        e.alreadyIgnore,
        '',
        e.signoff,
      ].join('\n'),
    });
  } catch (error) {
    console.error('[booking] Could not send the already-booked notice:', error?.message ?? error);
  }
}

/**
 * Reminds a client who holds two consultations (on different days) to cancel the one they won't attend.
 * `bookings`: both consultations, each with a fresh cancelToken. Throws if the email can't be sent.
 */
export async function notifyTwoConsultations(bookings, lang) {
  const dict = await getContent(lang);
  const e = dict.bookingPage.emails;
  const person = bookings[bookings.length - 1];
  const items = bookings.map((b) => ({
    link: {
      before: `${fill(e.listItem, formatSlot(b.start, lang))} — `,
      label: e.twoCancel,
      after: '',
      url: `${SITE_URL}${localePath(lang, '/book/cancel')}?token=${encodeURIComponent(b.cancelToken)}`,
    },
  }));
  const lines = [
    fill(e.greeting, { firstName: oneLine(person.firstName) }),
    '',
    e.twoIntro,
    ...items,
    '',
    e.twoAsk,
    e.twoKeep,
    '',
    fill(e.questions, { email: dict.site.email, phone: dict.site.phone }),
    '',
    e.signoff,
  ];
  const { sender, inbox } = firmAddresses();
  await sendMail({
    from: { name: 'Conseils Verax', address: sender },
    to: { name: oneLine(`${person.firstName} ${person.lastName}`), address: person.email },
    replyTo: inbox,
    subject: e.twoSubject,
    text: lines.map((l) => (typeof l === 'string' ? l : `${l.link.before}${l.link.label}${lang === 'fr' ? '\u00a0:' : ':'} ${l.link.url}`)).join('\n'),
    html: linesToHtml(lines),
  });
}

export async function notifyCancelled(booking) {
  const e = (await getContent(booking.lang)).bookingPage.emails;
  const when = formatSlot(booking.start, booking.lang);
  const name = oneLine(`${booking.firstName} ${booking.lastName}`);
  const firmWhen = formatSlot(booking.start, 'en');
  const bookAgainUrl = `${SITE_URL}${localePath(booking.lang, '/book')}`;
  const clientBody = [fill(e.cancelledBody, { ...when, url: bookAgainUrl }), '', e.signoff].join('\n');

  let outlookCancelled = false;
  if (booking.outlookEventId && isMicrosoftConfigured()) {
    try {
      await cancelConsultationEvent(booking.outlookEventId, clientBody);
      outlookCancelled = true;
    } catch (error) {
      console.error('[booking] Outlook event not cancelled; sending the email instead:', error?.message ?? error);
    }
  }

  if (!isMailConfigured()) return;
  const { sender, inbox } = firmAddresses();
  const results = await Promise.allSettled([
    outlookCancelled
      ? Promise.resolve() // Outlook has sent the client the cancellation
      : sendMail({
      from: { name: 'Conseils Verax', address: sender },
      to: { name, address: booking.email },
      replyTo: inbox,
      subject: fill(e.cancelledSubject, when),
      text: clientBody,
      icalEvent: {
        filename: 'consultation.ics',
        method: 'CANCEL',
        content: calendarFile({ booking, method: 'CANCEL', summary: e.calendarTitle, description: '' }),
      },
    }),
    sendMail({
      from: { name: 'Conseils Verax website', address: sender },
      to: inbox,
      replyTo: { name, address: oneLine(booking.email) },
      subject: `Booking cancelled: ${name} — ${firmWhen.date}, ${firmWhen.time} ET`,
      text: [
        `${name}'s consultation on ${firmWhen.date} at ${firmWhen.time} Eastern Time is cancelled. The time is available again.`,
        ...(booking.outlookEventId && isMicrosoftConfigured()
          ? [outlookCancelled ? 'Outlook: the event was removed from your calendar.' : 'Outlook: COULD NOT remove the event. Delete it from your calendar yourself.']
          : []),
      ].join('\n'),
      ...(outlookCancelled
        ? {}
        : {
            icalEvent: {
              filename: 'booking.ics',
              method: 'CANCEL',
              content: calendarFile({ booking, method: 'CANCEL', summary: `Consultation - ${name}`, description: '' }),
            },
          }),
    }),
  ]);
  for (const r of results) if (r.status === 'rejected') console.error('[booking] Email failed:', r.reason?.message ?? r.reason);
}
