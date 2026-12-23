'use client';

import Link from 'next/link';
import { useState } from 'react';
import { caseStages } from '@/lib/caseStages';
import { site, telHref } from '@/lib/site';
import Icon from './Icon';

type Case = { case_id: string; first_name: string; service: string; country: string; stage: string; status_note?: string; next_step?: string; updated_at: string; official_tracker?: string };

const fmt = (d: string) => { const t = new Date(`${d.slice(0, 10)}T12:00:00`); return isNaN(t.getTime()) ? d : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };

export default function CaseTracker() {
  const [caseId, setCaseId] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [found, setFound] = useState<Case | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setFound(null);
    const id = caseId.trim().toUpperCase();
    if (!/^[A-Z]{2,4}-[A-Z0-9]{2,8}-[A-Z0-9]{2,8}$/.test(id)) { setError('Enter your case number in the format CV-2026-0001.'); return; }
    if (!/^\d{4}$/.test(phone)) { setError('Enter the last 4 digits of the phone number you registered with us.'); return; }
    setBusy(true);
    try {
      const res = await fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId: id, phone }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.case) setFound(data.case);
      else setError(data.error || 'We could not check your case right now.');
    } catch {
      setError('We could not reach our server. Check your internet connection and try again.');
    } finally { setBusy(false); }
  }

  const idx = found ? Math.max(0, caseStages.findIndex((s) => s.key === found.stage)) : -1;
  const pct = found ? Math.round(((idx + 1) / caseStages.length) * 100) : 0;

  return (
    <div className="grid gap-8">
      <form onSubmit={onSubmit} noValidate className="card grid gap-5 p-6 md:grid-cols-[1.3fr_1fr_auto] md:items-end md:p-8">
        <div className="field">
          <label htmlFor="tr-case">Case number</label>
          <input id="tr-case" className="input font-mono uppercase tracking-widest" value={caseId} maxLength={24} autoComplete="off" spellCheck={false}
            onChange={(e) => setCaseId(e.target.value.toUpperCase())} placeholder="CV-2026-0001" aria-describedby="tr-help" />
        </div>
        <div className="field">
          <label htmlFor="tr-phone">Last 4 digits of your phone</label>
          <input id="tr-phone" className="input font-mono tracking-[0.4em]" value={phone} inputMode="numeric" maxLength={4} autoComplete="off"
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="••••" />
        </div>
        <button type="submit" disabled={busy} className="btn btn-red">{busy ? 'Checking…' : 'Track My Case'}</button>
        <p id="tr-help" className="text-xs text-muted md:col-span-3">Your case number is on your CanVision client receipt or email. For your privacy, both details must match.</p>
        {error && <p role="alert" className="rounded-xl bg-[#fff1f1] p-3 text-sm font-semibold text-red-700 ring-1 ring-[#f5c2c4] md:col-span-3">{error}</p>}
      </form>

      {found && (
        <article className="card overflow-hidden" aria-live="polite">
          <header className="relative overflow-hidden bg-[#050f2b] px-6 py-6 text-white md:px-8">
            <div className="aurora opacity-60" aria-hidden="true" />
            <div className="relative flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">Case {found.case_id}</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold uppercase">Hello, {found.first_name}</h2>
                <p className="text-sm text-white/70">{found.service} · {found.country}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-widest text-white/60">Last updated</p>
                <p className="font-semibold">{fmt(found.updated_at)}</p>
              </div>
            </div>
            <div className="relative mt-5">
              <div className="flex justify-between text-xs text-white/70"><span>Progress</span><span className="font-semibold tabular-nums text-white">{pct}%</span></div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[linear-gradient(90deg,#ff2d3a,#4f7dff,#38d6ff)] shadow-[0_0_14px_rgb(79_125_255/0.8)] transition-all duration-1000" style={{ width: `${pct}%` }} /></div>
            </div>
          </header>

          <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
            <ol className="relative grid gap-1" aria-label="Case progress">
              {caseStages.map((s, i) => {
                const state = i < idx ? 'done' : i === idx ? 'now' : 'next';
                return (
                  <li key={s.key} className="relative flex gap-4 pb-5 last:pb-0" aria-current={state === 'now' ? 'step' : undefined}>
                    {i < caseStages.length - 1 && <span className={`absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-0.5 ${i < idx ? 'bg-[linear-gradient(#ff2d3a,#4f7dff)]' : 'bg-line'}`} aria-hidden="true" />}
                    <span className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${state === 'done' ? 'bg-red text-white' : state === 'now' ? 'bg-[#4f7dff] text-white shadow-[0_0_0_6px_rgb(79_125_255/0.2),0_0_24px_rgb(79_125_255/0.9)]' : 'bg-mist text-muted ring-1 ring-line'}`}>
                      {state === 'done' ? <Icon name="check" className="h-4 w-4" strokeWidth={3} /> : i + 1}
                      {state === 'now' && <span className="absolute inset-0 animate-ping rounded-full bg-[#4f7dff]/40" aria-hidden="true" />}
                    </span>
                    <div className={state === 'next' ? 'opacity-55' : ''}>
                      <p className={`font-semibold ${state === 'now' ? 'text-[#7ea0ff]' : 'text-navy'}`}>{s.label}{state === 'now' && <span className="ml-2 rounded-full bg-[#4f7dff]/20 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-[#9db6ff]">Current</span>}</p>
                      <p className="text-sm text-muted">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-col gap-4">
              {found.next_step && (
                <div className="rounded-2xl bg-red/10 p-5 ring-1 ring-red/30">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700"><Icon name="arrow" className="h-4 w-4" />Your next step</p>
                  <p className="mt-2 text-lg font-semibold text-navy">{found.next_step}</p>
                </div>
              )}
              {found.status_note && (
                <div className="rounded-2xl bg-mist p-5 ring-1 ring-line">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted">Message from our team</p>
                  <p className="mt-2 text-ink">{found.status_note}</p>
                </div>
              )}
              {found.official_tracker && (
                <a href={found.official_tracker} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-2xl bg-mist p-5 ring-1 ring-line hover:ring-[#4f7dff]">
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-muted">Government status</span><span className="font-semibold text-navy">Check on the official website</span></span>
                  <Icon name="external" className="h-5 w-5 text-red" />
                </a>
              )}
              <p className="text-xs text-muted">This shows where your file is with CanVision. Government processing times and decisions are set by the authority, not by us.</p>
              <div className="flex flex-wrap gap-2">
                <a href={telHref} className="btn btn-sm btn-navy"><Icon name="phone" className="h-4 w-4" />Call {site.phoneDisplay}</a>
                <Link href="/appointment" className="btn btn-sm btn-red">Book a Follow-up</Link>
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
