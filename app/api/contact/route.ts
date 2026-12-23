import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/validation';
import { mailConfigured, sendMail } from '@/lib/mailer';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'The form data could not be read. Please try again.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company === 'string' && body.company.length > 0) return NextResponse.json({ ok: true });

  if (!rateLimit(`contact:${clientIp(req)}`)) {
    return NextResponse.json({ ok: false, error: `Too many requests. Please wait a few minutes or call ${site.phoneDisplay}.` }, { status: 429 });
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  if (!mailConfigured()) {
    console.error('[contact] SMTP is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS.');
    return NextResponse.json(
      { ok: false, error: `Online requests are not set up yet. Please call ${site.phoneDisplay} or email ${site.email}.` },
      { status: 503 },
    );
  }

  try {
    await sendMail({
      subject: `New consultation request – ${data.name} (${data.service}, ${data.country})`,
      replyTo: data.email,
      rows: [
        ['Name', data.name], ['Phone', data.phone], ['Email', data.email], ['Country of interest', data.country],
        ['Service required', data.service], ['Preferred contact', data.method], ['Message', data.message],
        ['Submitted', new Date().toISOString()],
      ],
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed', err);
    return NextResponse.json(
      { ok: false, error: `Your request could not be sent. Please try again, or call ${site.phoneDisplay}.` },
      { status: 502 },
    );
  }
}
