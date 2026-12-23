'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site, telHref } from '@/lib/site';
import Icon from './Icon';

type Msg = { role: 'user' | 'assistant'; content: string; links?: { label: string; href: string }[] };

const welcome: Msg = {
  role: 'assistant',
  content: `Hello! I'm the CanVision AI Assistant. I can share general information about study, work, visitor and permanent residency visas, our destinations, and how to book a free consultation. How can I help?`,
};

const suggestions = ['How do student visas work?', 'Which countries do you cover?', 'What documents do I need?', 'How do I book a consultation?'];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([welcome]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: 'user' as const, content: q }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(1).map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      setMessages((m) => [...m, { role: 'assistant', content: data.text, links: data.links }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: `Sorry, I couldn't connect just now. Please try again, or call us on ${site.phoneDisplay}.` },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Close CanVision AI Assistant' : 'Open CanVision AI Assistant'}
        className="fixed right-4 z-40 grid h-16 w-16 place-items-center rounded-full bg-navy text-white shadow-[0_14px_30px_-10px_rgb(7_27_70/0.8)] ring-4 ring-white transition hover:scale-105"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      >
        <Icon name={open ? 'close' : 'chat'} className="h-7 w-7" strokeWidth={2} />
        {!open && <span className="absolute -right-0.5 -top-0.5 h-4 w-4 rounded-full bg-red ring-2 ring-white" aria-hidden="true" />}
      </button>

      <div
        id="chat-panel"
        role="dialog"
        aria-label="CanVision AI Assistant"
        hidden={!open}
        className="fixed z-40 flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-20px_rgb(7_27_70/0.55)] ring-1 ring-line max-sm:inset-x-3 max-sm:top-20 sm:right-4 sm:h-[min(620px,calc(100vh-8rem))] sm:w-[380px]"
        style={{ bottom: 'calc(6rem + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-red"><Icon name="globe" className="h-5 w-5" /></span>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold uppercase leading-tight tracking-wide">CanVision AI Assistant</p>
            <p className="text-xs text-white/70">General information · not legal advice</p>
          </div>
        </div>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist px-4 py-4" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-navy text-white' : 'rounded-bl-md bg-white text-ink shadow-sm'}`}>
                {m.content}
                {m.links && m.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.links.map((l) =>
                      l.href.startsWith('/') ? (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full bg-red/10 px-3 py-1.5 text-sm font-semibold text-red hover:bg-red hover:text-white">{l.label}</Link>
                      ) : (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-navy/10 px-3 py-1.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white">{l.label}<Icon name="external" className="h-3.5 w-3.5" /></a>
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex gap-1.5 px-2 py-2" aria-label="Assistant is typing">
              {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-navy/40" style={{ animationDelay: `${d * 120}ms` }} />)}
            </div>
          )}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy hover:border-red hover:text-red">{s}</button>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-line bg-white p-3">
          <div className="flex items-center gap-2">
            <label htmlFor="chat-input" className="sr-only">Type your question</label>
            <input id="chat-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} placeholder="Ask a general question…" className="input flex-1 !py-2.5" autoComplete="off" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red text-white disabled:opacity-40">
              <Icon name="send" className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
          <p className="mt-2 text-[0.72rem] leading-snug text-muted">
            Answers are general information, not legal or immigration advice, and are never a visa guarantee. Please don&apos;t share passport numbers or documents here. For advice on your case, <Link href="/appointment" onClick={() => setOpen(false)} className="text-red underline">book a consultation</Link> or <a href={telHref} className="text-red underline">call us</a>.
          </p>
        </form>
      </div>
    </>
  );
}
