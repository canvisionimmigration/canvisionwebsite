import { NextResponse } from 'next/server';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { checkLogin, createSession, SESSION_COOKIE, staffConfigured } from '@/lib/session';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (!staffConfigured()) return NextResponse.json({ error: 'Staff login is not set up yet. Add CASE_MANAGER_USERS and SESSION_SECRET to the environment.' }, { status: 503 });
  if (!rateLimit(`login:${clientIp(req)}`, 6, 15 * 60 * 1000)) return NextResponse.json({ error: 'Too many attempts. Wait 15 minutes and try again.' }, { status: 429 });
  let body: { username?: string; password?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Bad request.' }, { status: 400 }); }
  const user = checkLogin(String(body.username || ''), String(body.password || ''));
  if (!user) return NextResponse.json({ error: 'Incorrect username or password.' }, { status: 401 });
  const s = createSession(user);
  const res = NextResponse.json({ ok: true, user });
  res.cookies.set(SESSION_COOKIE, s.value, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: s.maxAge });
  return res;
}
