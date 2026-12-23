import { NextResponse } from 'next/server';
import { createCase, listCases, storeName, updateCase, validateCase } from '@/lib/caseStore';
import { sessionFromRequest, staffConfigured } from '@/lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const noStore = { 'Cache-Control': 'no-store' };

function guard(req: Request) {
  if (!staffConfigured()) return { error: NextResponse.json({ error: 'Staff login is not set up yet.' }, { status: 503, headers: noStore }) };
  const s = sessionFromRequest(req);
  if (!s) return { error: NextResponse.json({ error: 'Please sign in again.' }, { status: 401, headers: noStore }) };
  return { user: s.user };
}

export async function GET(req: Request) {
  const g = guard(req); if (g.error) return g.error;
  try {
    return NextResponse.json({ user: g.user, store: storeName(), cases: await listCases() }, { headers: noStore });
  } catch (e) {
    console.error('[admin/cases GET]', e);
    return NextResponse.json({ error: 'Could not load cases from the database.' }, { status: 502, headers: noStore });
  }
}

export async function POST(req: Request) {
  const g = guard(req); if (g.error) return g.error;
  const body = await req.json().catch(() => ({}));
  const { data, errors } = validateCase(body, true);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422, headers: noStore });
  try {
    return NextResponse.json({ case: await createCase(data, g.user!) }, { headers: noStore });
  } catch (e) {
    console.error('[admin/cases POST]', e);
    return NextResponse.json({ error: 'The case could not be saved. If you use Vercel, connect Supabase (server files are read-only there).' }, { status: 502, headers: noStore });
  }
}

export async function PATCH(req: Request) {
  const g = guard(req); if (g.error) return g.error;
  const body = await req.json().catch(() => ({}));
  const caseId = typeof body.case_id === 'string' ? body.case_id : '';
  const { data, errors } = validateCase(body, false);
  if (!caseId) errors.case_id = 'Missing case number.';
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422, headers: noStore });
  try {
    const updated = await updateCase(caseId, data, g.user!);
    if (!updated) return NextResponse.json({ error: 'Case not found.' }, { status: 404, headers: noStore });
    return NextResponse.json({ case: updated }, { headers: noStore });
  } catch (e) {
    console.error('[admin/cases PATCH]', e);
    return NextResponse.json({ error: 'The update could not be saved. Please try again.' }, { status: 502, headers: noStore });
  }
}
