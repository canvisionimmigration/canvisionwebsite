import { NextResponse } from 'next/server';
import { lookupCase } from '@/lib/cases';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { site } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'no-store' };

export async function POST(req: Request) {
  let body: { caseId?: unknown; phone?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Bad request.' }, { status: 400, headers }); }
  if (!rateLimit(`track:${clientIp(req)}`, 8)) {
    return NextResponse.json({ error: `Too many attempts. Please wait 10 minutes, or call ${site.phoneDisplay}.` }, { status: 429, headers });
  }
  const caseId = typeof body.caseId === 'string' ? body.caseId : '';
  const phone = typeof body.phone === 'string' ? body.phone : '';
  try {
    const found = await lookupCase(caseId, phone);
    if (!found) {
      // Same message whether the case number or the phone digits are wrong.
      return NextResponse.json({ error: 'We could not find a case with those details. Check your case number and the last 4 digits of the phone number you registered with us.' }, { status: 404, headers });
    }
    return NextResponse.json({ case: found }, { headers });
  } catch (err) {
    console.error('[track]', err);
    return NextResponse.json({ error: `Case tracking is unavailable right now. Please try again later or call ${site.phoneDisplay}.` }, { status: 502, headers });
  }
}
