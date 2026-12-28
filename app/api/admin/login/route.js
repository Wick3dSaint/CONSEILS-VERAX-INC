import {
  COOKIE,
  checkPassword,
  useTotp,
  clearFailures,
  cookieOptions,
  createSession,
  getTwoStep,
  loginThrottle,
  passwordConfigured,
  recordFailure,
} from '@/lib/admin/auth';
import { clientIp } from '@/lib/rate-limit';
import { guardedJson } from '@/lib/request-guard';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request) {
  if (!passwordConfigured()) return reply({ ok: false, error: 'not_configured' }, 503);
  const ip = clientIp(request);
  const { body, response } = await guardedJson(request, { maxBytes: 4096, reply });
  if (response) return response;

  const { locked, slow } = await loginThrottle(ip);
  if (locked) return reply({ ok: false, error: 'locked' }, 429);
  // Many failures overall (possibly from many addresses): slow every attempt down instead of locking the owner out.
  if (slow) await new Promise((resolve) => setTimeout(resolve, 2000));

  if (!checkPassword(body?.password)) {
    await recordFailure(ip);
    return reply({ ok: false, error: 'invalid' }, 401);
  }

  const twoStep = await getTwoStep().catch(() => ({ enabled: false, secret: null }));
  if (twoStep.enabled) {
    if (!body?.code) return reply({ ok: false, error: 'code_required' }, 401);
    if (!(await useTotp(twoStep.secret, body.code))) {
      await recordFailure(ip);
      return reply({ ok: false, error: 'invalid_code' }, 401);
    }
  }

  await clearFailures(ip);
  const res = reply({ ok: true });
  res.cookies.set(COOKIE, createSession(twoStep.enabled ? twoStep.secret : null), cookieOptions(request));
  return res;
}
