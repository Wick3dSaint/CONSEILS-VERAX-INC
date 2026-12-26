/**
 * Microsoft 365 connection (Microsoft Graph), used for:
 * - booking events in the firm's Outlook calendar, with a Microsoft Teams link for video calls;
 * - sending the website's emails from the firm's Microsoft mailbox.
 *
 * Set up once in Microsoft Entra (see README, "Microsoft 365 / Outlook / Teams"), then add these
 * environment variables in hPanel (Websites → conseilsverax.ca → Node.js → Environment variables).
 * Never commit real values.
 *
 *   MS_TENANT_ID      Directory (tenant) ID of the Microsoft 365 organization
 *   MS_CLIENT_ID      Application (client) ID of the "Conseils Verax website" app registration
 *   MS_CLIENT_SECRET  The app's client secret (a password: hPanel only)
 *   MS_MAILBOX        The mailbox whose calendar and email are used, e.g. jli@conseilsverax.ca
 *
 * The app uses application permissions Calendars.ReadWrite and Mail.Send.
 */

const LOGIN_BASE = process.env.MS_LOGIN_BASE || 'https://login.microsoftonline.com'; // override for local tests only
const GRAPH_BASE = process.env.MS_GRAPH_BASE || 'https://graph.microsoft.com/v1.0'; // override for local tests only

export function isMicrosoftConfigured() {
  return Boolean(process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET && process.env.MS_MAILBOX);
}

export function microsoftMailbox() {
  return process.env.MS_MAILBOX;
}

/** An error from Microsoft, without any personal information in its message. */
export class GraphError extends Error {
  constructor(status, code) {
    super(`Microsoft Graph ${status}${code ? ` (${code})` : ''}`);
    this.status = status;
    this.code = code;
  }
}

let token = null; // { value, expiresAt }

async function accessToken() {
  if (token && Date.now() < token.expiresAt) return token.value;
  const res = await fetch(`${LOGIN_BASE}/${encodeURIComponent(process.env.MS_TENANT_ID)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.MS_CLIENT_ID,
      client_secret: process.env.MS_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new GraphError(res.status, data.error);
  token = { value: data.access_token, expiresAt: Date.now() + (Number(data.expires_in || 3600) - 120) * 1000 };
  return token.value;
}

async function graph(method, path, body, retried = false) {
  const res = await fetch(`${GRAPH_BASE}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      'Content-Type': 'application/json',
      Prefer: 'outlook.timezone="UTC"',
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20_000),
  });
  // A token issued before permissions were granted (or changed) keeps the old permissions until it
  // expires: on a refusal, get a fresh token once and retry.
  if ((res.status === 401 || res.status === 403) && !retried) {
    token = null;
    return graph(method, path, body, true);
  }
  if (res.status === 202 || res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new GraphError(res.status, data?.error?.code);
  return data;
}

const user = () => `/users/${encodeURIComponent(process.env.MS_MAILBOX)}`;
const escapeHtml = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const asHtml = (text) => `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5">${escapeHtml(text).replace(/\n/g, '<br>')}</div>`;

/** Who can be reached at the mailbox (used by the admin portal's "Check connection"). */
export async function checkConnection() {
  const data = await graph('GET', `${user()}/calendar?$select=name`);
  return { mailbox: process.env.MS_MAILBOX, calendar: data?.name ?? null };
}

/**
 * Creates the consultation in the firm's Outlook calendar and invites the client.
 * Video calls get a Microsoft Teams meeting. Returns { id, joinUrl }.
 * `transactionId` makes a retry create the event only once.
 */
export async function createConsultationEvent({ bookingId, start, minutes, subject, text, client, teams }) {
  const end = new Date(new Date(start).getTime() + minutes * 60_000).toISOString();
  const event = await graph('POST', `${user()}/events`, {
    subject,
    body: { contentType: 'HTML', content: asHtml(text) },
    start: { dateTime: start.replace(/Z$/, ''), timeZone: 'UTC' },
    end: { dateTime: end.replace(/Z$/, ''), timeZone: 'UTC' },
    attendees: [{ emailAddress: { address: client.email, name: client.name }, type: 'required' }],
    isOnlineMeeting: Boolean(teams),
    ...(teams ? { onlineMeetingProvider: 'teamsForBusiness' } : {}),
    allowNewTimeProposals: false,
    responseRequested: false,
    transactionId: `verax-booking-${bookingId}`,
  });
  let joinUrl = event?.onlineMeeting?.joinUrl ?? null;
  if (teams && !joinUrl && event?.id) {
    // The Teams link is sometimes filled in a moment after the event is created.
    await new Promise((r) => setTimeout(r, 1500));
    const again = await graph('GET', `${user()}/events/${encodeURIComponent(event.id)}?$select=onlineMeeting`).catch(() => null);
    joinUrl = again?.onlineMeeting?.joinUrl ?? null;
  }
  return { id: event.id, joinUrl };
}

/** Cancels the event; Outlook sends the client the cancellation. */
export async function cancelConsultationEvent(eventId, comment) {
  await graph('POST', `${user()}/events/${encodeURIComponent(eventId)}/cancel`, { comment });
}

const address = (a) => (typeof a === 'string' ? { emailAddress: { address: a } } : { emailAddress: { address: a.address, name: a.name } });
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);

/**
 * Sends an email from the firm's mailbox (saved in Sent Items). Accepts the same message shape as
 * the SMTP mailer: { to, replyTo, subject, text, icalEvent?: { filename, method, content } }.
 */
export async function sendGraphMail(message) {
  const attachments = message.icalEvent
    ? [
        {
          '@odata.type': '#microsoft.graph.fileAttachment',
          name: message.icalEvent.filename || 'invite.ics',
          contentType: `text/calendar; method=${message.icalEvent.method || 'PUBLISH'}`,
          contentBytes: Buffer.from(message.icalEvent.content, 'utf8').toString('base64'),
        },
      ]
    : [];
  await graph('POST', `${user()}/sendMail`, {
    message: {
      subject: message.subject,
      body: { contentType: 'Text', content: message.text },
      toRecipients: list(message.to).map(address),
      replyTo: list(message.replyTo).map(address),
      ...(attachments.length ? { attachments } : {}),
    },
    saveToSentItems: true,
  });
}
