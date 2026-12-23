import { NextResponse } from 'next/server';
import { SYSTEM_PROMPT, fallbackAnswer } from '@/lib/chatKnowledge';
import { rateLimit, clientIp } from '@/lib/rateLimit';

export const runtime = 'nodejs';

type Msg = { role: 'user' | 'assistant'; content: string };

export async function POST(req: Request) {
  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  // Keep only the last 10 well-formed turns, max 1000 characters each.
  messages = messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
    .slice(-10);
  while (messages.length && messages[0].role !== 'user') messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user') return NextResponse.json({ error: 'No question received.' }, { status: 400 });

  if (!rateLimit(`chat:${clientIp(req)}`, 30)) {
    return NextResponse.json({ text: 'You have sent a lot of messages. Please wait a few minutes, or call us for help.', source: 'limit' });
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ ...fallbackAnswer(last.content), source: 'built-in' });

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });
    if (!res.ok) throw new Error(`AI API ${res.status}: ${await res.text()}`);
    const json = await res.json();
    const text = (json.content || [])
      .filter((b: { type: string }) => b.type === 'text')
      .map((b: { text: string }) => b.text)
      .join('\n')
      .trim();
    if (!text) throw new Error('Empty AI response');
    return NextResponse.json({ text, source: 'ai' });
  } catch (err) {
    console.error('[chat] AI request failed, using built-in answers', err);
    return NextResponse.json({ ...fallbackAnswer(last.content), source: 'built-in' });
  }
}
