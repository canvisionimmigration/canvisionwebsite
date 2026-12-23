import { NextResponse } from 'next/server';
import { validateAppointment } from '@/lib/validation';
import { mailConfigured, sendMail } from '@/lib/mailer';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { appointmentSlots, closedWeekdays, site } from '@/lib/site';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'The booking data could not be read. Please try again.' }, { status: 400 });
  }
  if (typeof body.company === 'string' && body.company.length > 0) return NextResponse.json({ ok: true });

  if (!rateLimit(`appt:${clientIp(req)}`)) {
    return NextResponse.json({ ok: false, error: `Too many requests. Please wait a few minutes or call ${site.phoneDisplay}.` }, { status: 429 });
  }

  const { data, errors } = validateAppointment(body, { slots: appointmentSlots, closedWeekdays });
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  if (!mailConfigured()) {
    console.error('[appointment] SMTP is not configured.');
    return NextResponse.json(
      { ok: false, error: `Online booking is not set up yet. Please call ${site.phoneDisplay} to book.` },
      { status: 503 },
    );
  }

  try {
    await sendMail({
      subject: `Appointment request – ${data.name}, ${data.category}, ${data.date} at ${data.time} IST`,
      replyTo: data.email,
      rows: [
        ['Country', data.country], ['Category', data.category], ['Consultation type', data.type],
        ['Preferred date', data.date], ['Preferred time (India, IST)', data.time], ['Visitor time zone', data.timezone || 'Unknown'],
        ['Name', data.name], ['Phone', data.phone], ['Email', data.email], ['Requirements', data.notes],
        ['Submitted', new Date().toISOString()],
      ],
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[appointment] send failed', err);
    return NextResponse.json(
      { ok: false, error: `Your booking request could not be sent. Please try again, or call ${site.phoneDisplay}.` },
      { status: 502 },
    );
  }
}
