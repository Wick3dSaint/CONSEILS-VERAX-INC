import { COOKIE, cookieOptions, endAllSessions, requireAdmin } from '@/lib/admin/auth';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Signs out: ends every admin session (all devices), not just this browser's cookie.
 * `?scope=this` (automatic sign-out after inactivity) only clears this browser's cookie.
 */
export async function POST(request) {
  const onlyThis = new URL(request.url).searchParams.get('scope') === 'this';
  if (!onlyThis && (await requireAdmin(request, { mutating: true }))) {
    await endAllSessions().catch((error) => console.error('[admin] Could not end sessions:', error?.message ?? error));
  }
  const res = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(COOKIE, '', cookieOptions(request, 0));
  return res;
}
