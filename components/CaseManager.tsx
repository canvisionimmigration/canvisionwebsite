'use client';

import { useEffect, useMemo, useState } from 'react';
import { caseStages } from '@/lib/caseStages';
import Icon from './Icon';

type Case = { case_id: string; first_name: string; phone_last4: string; service: string; country: string; stage: string; status_note?: string; next_step?: string; official_tracker?: string; updated_at: string; updated_by?: string };
type Draft = Omit<Case, 'case_id' | 'updated_at' | 'updated_by'> & { case_id?: string };

const emptyDraft: Draft = { first_name: '', phone_last4: '', service: 'Student Visa', country: 'Canada', stage: 'consultation', status_note: '', next_step: '', official_tracker: '' };
const services = ['Student Visa', 'Work Visa', 'Visitor Visa', 'Permanent Residency', 'Immigration Consultation', 'Family Sponsorship', 'Other'];
const countries = ['Canada', 'Australia', 'United States', 'New Zealand', 'United Kingdom', 'Europe', 'Other'];
const stageLabel = (k: string) => caseStages.find((s) => s.key === k)?.label || k;
const stageIndex = (k: string) => caseStages.findIndex((s) => s.key === k);

async function api(method: string, body?: unknown) {
  const res = await fetch('/api/admin/cases', { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok, data };
}

export default function CaseManager() {
  const [state, setState] = useState<'loading' | 'login' | 'setup' | 'ready' | 'error'>('loading');
  const [msg, setMsg] = useState('');
  const [user, setUser] = useState('');
  const [store, setStore] = useState('');
  const [cases, setCases] = useState<Case[]>([]);
  const [q, setQ] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [editing, setEditing] = useState<Draft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [login, setLogin] = useState({ username: '', password: '' });

  async function load() {
    const r = await api('GET');
    if (r.status === 401) return setState('login');
    if (r.status === 503) { setMsg(r.data.error); return setState('setup'); }
    if (!r.ok) { setMsg(r.data.error || 'Could not load cases.'); return setState('error'); }
    setUser(r.data.user); setStore(r.data.store); setCases(r.data.cases); setState('ready');
  }
  useEffect(() => { load(); }, []);

  async function doLogin(e: React.FormEvent) {
    e.preventDefault(); setMsg('');
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(login) });
    const data = await res.json().catch(() => ({}));
    if (res.ok) { setLogin({ username: '', password: '' }); load(); } else setMsg(data.error || 'Could not sign in.');
  }
  async function doLogout() { await fetch('/api/admin/logout', { method: 'POST' }); setCases([]); setState('login'); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true); setErrors({}); setNotice('');
    const creating = !editing.case_id;
    const r = await api(creating ? 'POST' : 'PATCH', editing);
    setSaving(false);
    if (r.status === 401) return setState('login');
    if (r.ok) {
      const c = r.data.case as Case;
      setCases((list) => creating ? [c, ...list] : list.map((x) => (x.case_id === c.case_id ? c : x)));
      setEditing(null);
      setNotice(creating ? `Case ${c.case_id} created. Give this number to ${c.first_name}.` : `Saved. ${c.first_name}'s tracker now shows “${stageLabel(c.stage)}”.`);
    } else {
      if (r.data.errors) setErrors(r.data.errors);
      setNotice(r.data.error || 'Please check the highlighted fields.');
    }
  }

  const counts = useMemo(() => Object.fromEntries(caseStages.map((s) => [s.key, cases.filter((c) => c.stage === s.key).length])), [cases]);
  const shown = cases.filter((c) => (stageFilter === 'all' || c.stage === stageFilter) && (!q || `${c.case_id} ${c.first_name} ${c.service} ${c.country}`.toLowerCase().includes(q.toLowerCase())));

  if (state === 'loading') return <p className="card p-8 text-center text-muted">Loading…</p>;
  if (state === 'setup') return <div className="card p-8"><h2 className="font-display text-2xl font-bold uppercase text-navy">Staff login is not set up</h2><p className="mt-2 text-muted">{msg} See “Case tracker and case manager” in the README.</p></div>;
  if (state === 'error') return <div className="card p-8"><p className="text-ink">{msg}</p><button type="button" onClick={load} className="btn btn-red btn-sm mt-4">Try again</button></div>;

  if (state === 'login') {
    return (
      <form onSubmit={doLogin} className="card mx-auto grid w-full max-w-md gap-4 p-8">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white"><Icon name="shield" className="h-6 w-6" /></span>
        <h2 className="font-display text-3xl font-extrabold uppercase text-navy">Staff sign in</h2>
        <div className="field"><label htmlFor="cm-user">Username</label><input id="cm-user" className="input" autoComplete="username" value={login.username} onChange={(e) => setLogin((l) => ({ ...l, username: e.target.value }))} /></div>
        <div className="field"><label htmlFor="cm-pass">Password</label><input id="cm-pass" type="password" className="input" autoComplete="current-password" value={login.password} onChange={(e) => setLogin((l) => ({ ...l, password: e.target.value }))} /></div>
        {msg && <p role="alert" className="text-sm font-semibold text-red-700">{msg}</p>}
        <button type="submit" className="btn btn-red">Sign In</button>
        <p className="text-xs text-muted">For CanVision staff only. Sessions end after 8 hours.</p>
      </form>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
        <div><p className="text-xs uppercase tracking-widest text-muted">Signed in as</p><p className="font-display text-xl font-bold uppercase text-navy">{user}</p></div>
        <p className="text-xs text-muted">Data: {store}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => { setEditing({ ...emptyDraft }); setErrors({}); setNotice(''); }} className="btn btn-red btn-sm"><Icon name="clipboard" className="h-4 w-4" />New Case</button>
          <button type="button" onClick={doLogout} className="btn btn-sm text-navy ring-1 ring-line">Sign Out</button>
        </div>
      </div>

      {notice && <p role="status" className="rounded-xl bg-[#ecf8f0] p-4 text-sm font-semibold text-ink ring-1 ring-[#bfe5cc]">{notice}</p>}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {caseStages.map((s, i) => (
          <button key={s.key} type="button" aria-pressed={stageFilter === s.key} onClick={() => setStageFilter(stageFilter === s.key ? 'all' : s.key)}
            className={`rounded-xl p-3 text-left ring-1 transition ${stageFilter === s.key ? 'bg-red text-white ring-red' : 'bg-mist text-ink ring-line hover:ring-[#4f7dff]'}`}>
            <span className="block font-display text-2xl font-extrabold tabular-nums">{counts[s.key] || 0}</span>
            <span className="text-[0.7rem] leading-tight">{i + 1}. {s.label}</span>
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
          <label htmlFor="cm-q" className="sr-only">Search cases</label>
          <input id="cm-q" type="search" className="input max-w-sm" placeholder="Search case number, name, service or country" value={q} onChange={(e) => setQ(e.target.value)} />
          <span className="text-sm text-muted">{shown.length} of {cases.length} cases</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead><tr className="text-xs uppercase tracking-widest text-muted"><th className="px-4 py-3">Case</th><th className="px-4 py-3">Client</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Stage</th><th className="px-4 py-3">Updated</th><th className="px-4 py-3"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {shown.map((c) => (
                <tr key={c.case_id} className="border-t border-line">
                  <td className="px-4 py-3 font-mono font-semibold text-navy">{c.case_id}</td>
                  <td className="px-4 py-3 text-ink">{c.first_name}<span className="block text-xs text-muted">Phone ••{c.phone_last4.slice(-2)}</span></td>
                  <td className="px-4 py-3 text-ink">{c.service}<span className="block text-xs text-muted">{c.country}</span></td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#4f7dff]/15 px-2.5 py-1 text-xs font-semibold text-[#9db6ff]">{stageIndex(c.stage) + 1}. {stageLabel(c.stage)}</span>
                  </td>
                  <td className="px-4 py-3 text-muted tabular-nums">{c.updated_at}{c.updated_by && <span className="block text-xs">by {c.updated_by}</span>}</td>
                  <td className="px-4 py-3 text-right"><button type="button" onClick={() => { setEditing({ ...c }); setErrors({}); setNotice(''); }} className="btn btn-sm btn-navy">Update</button></td>
                </tr>
              ))}
              {!shown.length && <tr><td colSpan={6} className="px-4 py-10 text-center text-muted">{cases.length ? 'No cases match your search.' : 'No cases yet. Click “New Case” to add your first client.'}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={editing.case_id ? `Update case ${editing.case_id}` : 'New case'} onClick={(e) => e.target === e.currentTarget && setEditing(null)}>
          <form onSubmit={save} className="flex h-full w-full max-w-lg flex-col gap-4 overflow-y-auto bg-[#071434] p-6 text-[#e7ecf8] shadow-2xl ring-1 ring-white/10 [--color-ink:#e7ecf8] [--color-line:rgb(255_255_255/.12)] [--color-mist:rgb(255_255_255/.05)] [--color-muted:#9fb0d0]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold uppercase">{editing.case_id ? `Update ${editing.case_id}` : 'New case'}</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Icon name="close" className="h-5 w-5" /></button>
            </div>
            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-semibold">Stage shown to the client</legend>
              {caseStages.map((s, i) => (
                <label key={s.key} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 ring-1 ring-white/10 has-[:checked]:bg-[#4f7dff]/20 has-[:checked]:ring-[#4f7dff]">
                  <input type="radio" name="stage" value={s.key} checked={editing.stage === s.key} onChange={() => setEditing({ ...editing, stage: s.key })} className="accent-[#4f7dff]" />
                  <span className="text-sm"><strong>{i + 1}. {s.label}</strong><span className="block text-xs text-[#9fb0d0]">{s.text}</span></span>
                </label>
              ))}
            </fieldset>
            <div className="field"><label htmlFor="cm-next">Client’s next step</label><input id="cm-next" className="input !bg-white/5 !text-white" maxLength={300} value={editing.next_step || ''} onChange={(e) => setEditing({ ...editing, next_step: e.target.value })} placeholder="E.g. Book your biometrics appointment" /></div>
            <div className="field"><label htmlFor="cm-note">Message from our team</label><textarea id="cm-note" className="input min-h-20 !bg-white/5 !text-white" maxLength={600} value={editing.status_note || ''} onChange={(e) => setEditing({ ...editing, status_note: e.target.value })} placeholder="Short update the client will see. No sensitive details." /></div>
            <div className="field"><label htmlFor="cm-gov">Official government tracker link (optional)</label><input id="cm-gov" className="input !bg-white/5 !text-white" value={editing.official_tracker || ''} onChange={(e) => setEditing({ ...editing, official_tracker: e.target.value })} placeholder="https://" aria-invalid={!!errors.official_tracker || undefined} />{errors.official_tracker && <span className="field-error">{errors.official_tracker}</span>}</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="field"><label htmlFor="cm-name">First name</label><input id="cm-name" className="input !bg-white/5 !text-white" maxLength={60} value={editing.first_name} onChange={(e) => setEditing({ ...editing, first_name: e.target.value })} aria-invalid={!!errors.first_name || undefined} />{errors.first_name && <span className="field-error">{errors.first_name}</span>}</div>
              <div className="field"><label htmlFor="cm-phone">Phone – last 4 digits</label><input id="cm-phone" className="input font-mono !bg-white/5 !text-white" inputMode="numeric" maxLength={4} value={editing.phone_last4} onChange={(e) => setEditing({ ...editing, phone_last4: e.target.value.replace(/\D/g, '').slice(0, 4) })} aria-invalid={!!errors.phone_last4 || undefined} />{errors.phone_last4 && <span className="field-error">{errors.phone_last4}</span>}</div>
              <div className="field"><label htmlFor="cm-svc">Service</label><select id="cm-svc" className="input !bg-white/5 !text-white" value={editing.service} onChange={(e) => setEditing({ ...editing, service: e.target.value })}>{services.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div className="field"><label htmlFor="cm-cty">Country</label><select id="cm-cty" className="input !bg-white/5 !text-white" value={editing.country} onChange={(e) => setEditing({ ...editing, country: e.target.value })}>{countries.map((s) => <option key={s}>{s}</option>)}</select></div>
            </div>
            {notice && !Object.keys(errors).length && <p role="alert" className="text-sm font-semibold text-[#ff7a82]">{notice}</p>}
            <div className="mt-auto flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn btn-red flex-1">{saving ? 'Saving…' : editing.case_id ? 'Save Update' : 'Create Case'}</button>
              <button type="button" onClick={() => setEditing(null)} className="btn text-white ring-1 ring-white/20">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
