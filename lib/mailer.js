import nodemailer from 'nodemailer';
import { isMicrosoftConfigured, microsoftMailbox, sendGraphMail } from './microsoft.js';

/**
 * Sends contact-form enquiries to the firm's mailbox over SMTP.
 *
 * Configure with environment variables (in hPanel: Websites → your site →
 * Node.js → Environment variables). Never commit real values.
 *
 *   SMTP_USER         Mailbox address that sends the email, e.g. name@yourdomain.ca   (required)
 *   SMTP_PASS         That mailbox's password                                         (required)
 *   CONTACT_TO_EMAIL  Where enquiries are delivered (default: SMTP_USER)
 *   SMTP_HOST         Default: smtp.hostinger.com
 *   SMTP_PORT         Default: 465 (SSL). Use 587 for STARTTLS.
 *
 * When the Microsoft 365 connection is set up (lib/microsoft.js), every email is sent from the
 * Microsoft mailbox instead, and the SMTP settings are not used.
 * Without either, email is switched off.
 */

const smtpConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

export function isMailConfigured() {
  return isMicrosoftConfigured() || smtpConfigured();
}

let transporter;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465, // 465 = SSL from the start; 587 = STARTTLS upgrade
      requireTLS: port === 587,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

/** Removes line breaks and control characters from text used in email headers. */
export function oneLine(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim();
}

export async function sendEnquiryEmail(enquiry) {
  const { sender, inbox: recipient } = firmAddresses();
  const fullName = oneLine(`${enquiry.firstName} ${enquiry.lastName}`);
  const service = oneLine(enquiry.service);
  // FR / EN in the subject, so the language to reply in shows in the inbox list.
  const code = { French: 'FR', English: 'EN' }[enquiry.preferredLanguage] ?? '';

  const lines = [
    `Name: ${fullName}`,
    `Email: ${oneLine(enquiry.email)}`,
    `I am a: ${oneLine(enquiry.clientType) || '—'}`,
    `Service of interest: ${service || '—'}`,
    `Preferred language: ${oneLine(enquiry.preferredLanguage) || '—'}`,
    `Site language: ${oneLine(enquiry.language) || '—'}`,
    `Received: ${enquiry.receivedAt}`,
    `Consent: ${oneLine(enquiry.consent) || '—'}`,
    '',
    'Message:',
    enquiry.message || '(no message)',
    '',
    '—',
    'Sent from the contact form on the Conseils Verax website. Reply to this email to answer the sender directly.',
  ];

  await sendMail({
    from: { name: 'Conseils Verax website', address: sender },
    to: recipient,
    replyTo: { name: fullName, address: oneLine(enquiry.email) },
    subject: `New enquiry${code ? ` (${code})` : ''}: ${fullName}${service ? ` — ${service}` : ''}`,
    text: lines.join('\n'),
  });
}

/** The firm's mailbox: sends every email, and receives notifications. */
export function firmAddresses() {
  const sender = isMicrosoftConfigured() ? microsoftMailbox() : process.env.SMTP_USER;
  return { sender, inbox: process.env.CONTACT_TO_EMAIL || sender };
}

/** Sends any email through the firm's mailbox: Microsoft 365 when connected, otherwise SMTP. */
export async function sendMail(message) {
  if (isMicrosoftConfigured()) return sendGraphMail(message);
  await getTransporter().sendMail(message);
}
