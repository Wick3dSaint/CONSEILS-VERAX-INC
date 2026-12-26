import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin/auth';
import { GraphError, checkConnection, isMicrosoftConfigured, microsoftMailbox } from '@/lib/microsoft';

export const dynamic = 'force-dynamic';
const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** Plain-language reason for a failed check (no secrets, no personal data). */
function explain(error) {
  if (!(error instanceof GraphError)) return 'Microsoft could not be reached. Try again in a few minutes.';
  if (['invalid_client', 'unauthorized_client'].includes(error.code) || error.status === 401)
    return 'Microsoft refused the app’s credentials: check MS_CLIENT_ID and MS_TENANT_ID, and that MS_CLIENT_SECRET is the secret’s Value (not its ID) and hasn’t expired.';
  if (error.code === 'invalid_request' || error.code === 'invalid_tenant' || error.status === 400)
    return 'Microsoft didn’t recognise the directory: check MS_TENANT_ID.';
  if (error.status === 403)
    return 'The app is missing permissions: in Microsoft Entra, give it Calendars.ReadWrite and Mail.Send (application permissions) and click “Grant admin consent”.';
  if (error.status === 404) return 'That mailbox wasn’t found: check MS_MAILBOX (e.g. jli@conseilsverax.ca).';
  return `Microsoft returned an error (${error.message}).`;
}

export async function GET(request) {
  if (!(await requireAdmin(request))) return reply({ ok: false, error: 'unauthorized' }, 401);
  if (!isMicrosoftConfigured()) return reply({ ok: true, configured: false });
  try {
    const info = await checkConnection();
    return reply({ ok: true, configured: true, connected: true, mailbox: info.mailbox });
  } catch (error) {
    console.error('[admin] Microsoft check failed:', error?.message ?? error);
    return reply({ ok: true, configured: true, connected: false, mailbox: microsoftMailbox(), reason: explain(error) });
  }
}
