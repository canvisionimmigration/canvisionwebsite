import 'server-only';
import crypto from 'crypto';

// Signed, httpOnly session cookie for staff (case managers).
// Set SESSION_SECRET (a long random string) and CASE_MANAGER_USERS in your environment.

export const SESSION_COOKIE = 'cv_staff';
const MAX_AGE = 8 * 60 * 60; // 8 hours

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 24) throw new Error('SESSION_SECRET must be set (at least 24 characters).');
  return s;
};
const sign = (data: string) => crypto.createHmac('sha256', secret()).update(data).digest('base64url');

export function createSession(user: string) {
  const payload = Buffer.from(JSON.stringify({ u: user, exp: Math.floor(Date.now() / 1000) + MAX_AGE })).toString('base64url');
  return { value: `${payload}.${sign(payload)}`, maxAge: MAX_AGE };
}

export function readSession(cookieValue: string | undefined): { user: string } | null {
  if (!cookieValue) return null;
  const [payload, sig] = cookieValue.split('.');
  if (!payload || !sig) return null;
  try {
    const expected = sign(payload);
    if (expected.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (typeof data.u !== 'string' || data.exp < Date.now() / 1000) return null;
    return { user: data.u };
  } catch {
    return null;
  }
}

/** CASE_MANAGER_USERS format: "Aman:long-password-1,Gurpreet:long-password-2" */
export function checkLogin(username: string, password: string) {
  const users = (process.env.CASE_MANAGER_USERS || '').split(',').map((p) => p.trim()).filter(Boolean).map((p) => {
    const i = p.indexOf(':');
    return { u: p.slice(0, i).trim(), p: p.slice(i + 1) };
  });
  let ok: string | null = null;
  for (const x of users) {
    const a = crypto.createHash('sha256').update(x.p).digest();
    const b = crypto.createHash('sha256').update(password).digest();
    if (x.u.toLowerCase() === username.trim().toLowerCase() && crypto.timingSafeEqual(a, b)) ok = x.u;
  }
  return ok;
}

export const staffConfigured = () => Boolean(process.env.CASE_MANAGER_USERS && process.env.SESSION_SECRET);

export function sessionFromRequest(req: Request) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(new RegExp(`(?:^|; )${SESSION_COOKIE}=([^;]+)`));
  return readSession(m ? decodeURIComponent(m[1]) : undefined);
}
