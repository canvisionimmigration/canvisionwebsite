import { NextResponse } from 'next/server';
import { aiConfigured, askClaude } from '@/lib/ai';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

// Two writing-support tasks:
//  - interview-feedback: feedback on a practice interview answer
//  - improve-writing:    grammar and clarity edits to the student's own draft
const prompts = {
  'interview-feedback': `You are a visa interview practice coach for CanVision Immigration & Consultancy. The user is PRACTISING; these are not real or official government questions.
Give short, kind, practical feedback on their answer: (1) clarity, (2) completeness, (3) one or two specific suggestions to improve.
Rules: Never invent facts about the user. Never tell them what to claim; only suggest they explain their own genuine situation clearly and honestly. Never promise visa success. Do not ask for documents or personal identifiers. Keep it under 150 words. Use simple English.`,
  'improve-writing': `You are a writing assistant helping a student edit their own statement of purpose or study plan for CanVision Immigration & Consultancy.
Improve grammar, clarity, flow and structure ONLY. Keep the student's meaning and voice.
Strict rules: Never add or invent qualifications, grades, employment history, financial details, achievements, names, dates, institutions or personal experiences that are not in the draft. If information seems missing, do not fill it in; instead add a short bracketed note like [Add: reason you chose this course]. Return only the improved text.`,
} as const;

export async function POST(req: Request) {
  let body: { task?: string; question?: string; answer?: string; text?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Bad request.' }, { status: 400 }); }
  const task = body.task as keyof typeof prompts;
  if (!prompts[task]) return NextResponse.json({ error: 'Unknown task.' }, { status: 400 });
  if (!rateLimit(`ai:${clientIp(req)}`, 20)) return NextResponse.json({ error: 'Too many requests. Please wait a few minutes.' }, { status: 429 });
  if (!aiConfigured()) return NextResponse.json({ error: 'AI feedback is not switched on yet.', configured: false }, { status: 503 });

  const content = task === 'interview-feedback'
    ? `Practice question: ${String(body.question || '').slice(0, 500)}\n\nMy answer: ${String(body.answer || '').slice(0, 3000)}`
    : String(body.text || '').slice(0, 8000);
  if (content.trim().length < 10) return NextResponse.json({ error: 'Please write a little more first.' }, { status: 422 });

  try {
    const text = await askClaude(prompts[task], [{ role: 'user', content }], task === 'improve-writing' ? 2000 : 400);
    return NextResponse.json({ text });
  } catch (err) {
    console.error('[ai-assist]', err);
    return NextResponse.json({ error: 'The AI service is unavailable right now. Please try again later.' }, { status: 502 });
  }
}
