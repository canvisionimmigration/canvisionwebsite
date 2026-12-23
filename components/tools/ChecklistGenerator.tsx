'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { checklistCountries, checklists, checklistsFor, questions, type Condition, type CountryKey, type DocType } from '@/lib/checklists';
import Icon from '../Icon';

const groups: { type: DocType; title: string; help: string }[] = [
  { type: 'required', title: 'Required documents', help: 'Normally needed for this application.' },
  { type: 'conditional', title: 'Conditional documents', help: 'Needed only in the situations described.' },
  { type: 'supporting', title: 'Supporting documents', help: 'Strengthen your application.' },
  { type: 'optional', title: 'Optional documents', help: 'Helpful but not expected.' },
];

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const storageKey = (id: string) => `canvision-checklist-${id}`;

export default function ChecklistGenerator({ initialCountry, initialVisa }: { initialCountry?: CountryKey; initialVisa?: string }) {
  const [country, setCountry] = useState<CountryKey | ''>(initialCountry || '');
  const [visaId, setVisaId] = useState(initialVisa || '');
  const [appType, setAppType] = useState<'outside' | 'inside'>('outside');
  const [answers, setAnswers] = useState<Record<Condition, boolean>>({ family: false, refusal: false, minor: false, sponsored: false });
  const [generated, setGenerated] = useState(Boolean(initialVisa));
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<'' | 'saved' | 'blocked'>('');

  const list = checklists.find((c) => c.id === visaId);

  // Load saved progress for this checklist from this browser.
  useEffect(() => {
    if (!list) return;
    try {
      const raw = localStorage.getItem(storageKey(list.id));
      if (raw) {
        const data = JSON.parse(raw);
        setChecked(data.checked || {});
        if (data.answers) setAnswers(data.answers);
      } else setChecked({});
    } catch { setChecked({}); }
  }, [list]);

  const items = useMemo(() => (list ? list.items.filter((i) => !i.when || answers[i.when]) : []), [list, answers]);
  const done = items.filter((i) => checked[i.id]).length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;

  function save() {
    if (!list) return;
    try {
      localStorage.setItem(storageKey(list.id), JSON.stringify({ checked, answers, savedAt: new Date().toISOString() }));
      setSaved('saved');
    } catch { setSaved('blocked'); }
    setTimeout(() => setSaved(''), 2500);
  }
  function reset() {
    setChecked({});
    try { if (list) localStorage.removeItem(storageKey(list.id)); } catch { /* storage blocked */ }
  }

  return (
    <div className="grid gap-6">
      <div className="card p-6 print:hidden">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="field">
            <label htmlFor="cl-country">1. Country</label>
            <select id="cl-country" className="input" value={country} onChange={(e) => { setCountry(e.target.value as CountryKey); setVisaId(''); setGenerated(false); }}>
              <option value="">Select a country</option>
              {checklistCountries.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cl-visa">2. Visa category</label>
            <select id="cl-visa" className="input" value={visaId} disabled={!country} onChange={(e) => { setVisaId(e.target.value); setGenerated(false); }}>
              <option value="">{country ? 'Select a visa' : 'Choose a country first'}</option>
              {country && checklistsFor(country).map((c) => <option key={c.id} value={c.id}>{c.visa}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cl-type">3. Application type</label>
            <select id="cl-type" className="input" value={appType} onChange={(e) => setAppType(e.target.value as 'outside' | 'inside')}>
              <option value="outside">New application from outside the country</option>
              <option value="inside">Extension or change of status inside the country</option>
            </select>
          </div>
        </div>
        {list && <p className="mt-4 text-sm text-muted">{list.summary}</p>}
        <fieldset className="mt-6">
          <legend className="mb-3 font-semibold text-navy">4. A few questions about your situation</legend>
          <div className="grid gap-3 md:grid-cols-2">
            {questions.map((q) => (
              <div key={q.key} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-mist p-3.5">
                <span className="text-sm text-ink">{q.label}</span>
                <div className="flex shrink-0 gap-1" role="group" aria-label={q.label}>
                  {[true, false].map((v) => (
                    <button key={String(v)} type="button" aria-pressed={answers[q.key] === v} onClick={() => setAnswers((a) => ({ ...a, [q.key]: v }))}
                      className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${answers[q.key] === v ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line'}`}>{v ? 'Yes' : 'No'}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
        <button type="button" disabled={!list} onClick={() => setGenerated(true)} className="btn btn-red mt-6">5. Generate My Checklist</button>
      </div>

      {list && generated && (
        <article className="card overflow-hidden" aria-live="polite">
          <header className="bg-navy px-6 py-6 text-white md:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">CanVision Smart Document Checklist</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase">{checklistCountries.find((c) => c.key === list.country)?.name} – {list.visa}</h2>
            <p className="mt-1 text-sm text-white/70">{appType === 'inside' ? 'Extension or change of status inside the country' : 'New application from outside the country'} · Last updated {fmt(list.lastUpdated)}</p>
            <div className="mt-5 flex items-center gap-4">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist completion">
                <div className="h-full rounded-full bg-red transition-all" style={{ width: `${pct}%` }} />
              </div>
              <span className="font-display text-2xl font-bold tabular-nums">{pct}%</span>
            </div>
            <p className="mt-1 text-sm text-white/70">{done} of {items.length} documents ready</p>
          </header>

          <div className="flex flex-wrap gap-2 border-b border-line bg-mist px-6 py-3 print:hidden md:px-8">
            <button type="button" onClick={save} className="btn btn-sm bg-white text-navy ring-1 ring-line">Save Progress</button>
            <button type="button" onClick={() => window.print()} className="btn btn-sm bg-white text-navy ring-1 ring-line">Print</button>
            <button type="button" onClick={() => window.print()} className="btn btn-sm bg-white text-navy ring-1 ring-line" title="In the print window, choose “Save as PDF”">Download PDF</button>
            <button type="button" onClick={reset} className="btn btn-sm bg-white text-red-700 ring-1 ring-line">Reset</button>
            <span className="self-center text-sm text-muted" role="status">
              {saved === 'saved' ? 'Saved on this device.' : saved === 'blocked' ? 'Your browser blocked saving. Progress stays while this page is open.' : 'Download PDF opens the print window: choose “Save as PDF”.'}
            </span>
          </div>

          <div className="grid gap-8 p-6 md:p-8">
            {groups.map((g) => {
              const its = items.filter((i) => i.type === g.type);
              if (!its.length) return null;
              return (
                <section key={g.type}>
                  <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-line pb-2">
                    <h3 className="font-display text-xl font-bold uppercase text-navy">{g.title}</h3>
                    <span className="text-xs text-muted">{g.help}</span>
                  </div>
                  <ul className="grid gap-2">
                    {its.map((i) => (
                      <li key={i.id}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl p-3 hover:bg-mist has-[:checked]:bg-[#ecf8f0]">
                          <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#1f8a4c]" checked={!!checked[i.id]} onChange={(e) => setChecked((c) => ({ ...c, [i.id]: e.target.checked }))} />
                          <span>
                            <span className="font-medium text-ink">{i.text}</span>
                            {i.note && <span className="block text-sm text-muted">{i.note}</span>}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}

            <div className="rounded-xl bg-mist p-5 text-sm">
              <p className="font-semibold text-navy">Official government reference</p>
              <ul className="mt-1 grid gap-1">
                {list.official.map((o) => <li key={o.href}><a href={o.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-red-700 underline">{o.label}<Icon name="external" className="h-3.5 w-3.5" /></a></li>)}
              </ul>
              <p className="mt-3 text-muted">This checklist is a general guide and is not an official list. Requirements depend on your nationality, where you apply and your circumstances, and can change. Always confirm with the official website. {appType === 'inside' && 'Extensions and changes of status may need different forms and documents.'}</p>
            </div>
            <div className="flex flex-wrap gap-3 print:hidden">
              <Link href="/appointment" className="btn btn-red">Book a Document Review</Link>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
