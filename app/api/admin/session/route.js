import { COOKIE, IDLE_MINUTES, adminSession, cookieOptions, createSession } from '@/lib/admin/auth';
import { isSameSite } from '@/lib/request-guard';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Keep-alive: the admin portal calls this while the owner is active, which renews the session for
 * another IDLE_MINUTES (up to the 8-hour limit from sign-in). Without activity, the session expires.
 */
export async function POST(request) {
  const session = isSameSite(request) ? await adminSession(request.cookies.get(COOKIE)?.value) : null;
  if (!session) return NextResponse.json({ ok: false }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  const res = NextResponse.json({ ok: true, idleMinutes: IDLE_MINUTES }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(COOKIE, createSession(session.totpSecret, session.startedAt), cookieOptions(request));
  return res;
}
