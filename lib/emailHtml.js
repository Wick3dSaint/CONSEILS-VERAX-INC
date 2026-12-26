/** Small helpers for the HTML version of emails and Outlook invitations. */

export const escapeHtml = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * Lines → HTML: a string is escaped text; { link: { before, label, after, url } } shows `label` as a link,
 * so a long address (like a cancellation link) reads as words.
 */
export function linesToHtml(lines) {
  const body = lines
    .map((line) =>
      typeof line === 'string'
        ? escapeHtml(line)
        : `${escapeHtml(line.link.before)}<a href="${escapeHtml(line.link.url)}">${escapeHtml(line.link.label)}</a>${escapeHtml(line.link.after)}`,
    )
    .join('<br>');
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#1d1d1f">${body}</div>`;
}
