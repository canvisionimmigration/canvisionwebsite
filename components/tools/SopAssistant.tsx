'use client';

import { useState } from 'react';
import Icon from '../Icon';

// Builds an outline from the student's OWN answers. Nothing is invented.
// Optional AI step improves grammar and clarity only (see /api/ai-assist).

const sections = [
  { key: 'intro', title: 'Introduction', prompt: 'Who you are and what you want to study', placeholder: 'E.g. I am applying for a Master of Data Science at …' },
  { key: 'education', title: 'Educational background', prompt: 'Your qualifications, main subjects and results', placeholder: 'E.g. I completed a B.Tech in Computer Science from … in 2024 with …' },
  { key: 'work', title: 'Work experience', prompt: 'Any relevant jobs or internships (leave blank if none)', placeholder: 'E.g. I worked as a junior analyst at … for 2 years, where I …' },
  { key: 'course', title: 'Why this course', prompt: 'How the course connects to your background and goals', placeholder: 'E.g. The modules in machine learning and … build on my …' },
  { key: 'institution', title: 'Why this institution and country', prompt: 'What you researched and why you chose them', placeholder: 'E.g. I chose this university because … and this country because …' },
  { key: 'career', title: 'Career goals', prompt: 'Your plans after the course', placeholder: 'E.g. After graduating, I plan to …' },
  { key: 'finance', title: 'Funding', prompt: 'How your studies will be funded (in general terms)', placeholder: 'E.g. My studies will be funded by my parents’ savings and an education loan.' },
] as const;

type Key = (typeof sections)[number]['key'];

export default function SopAssistant() {
  const [v, setV] = useState<Record<Key, string>>({ intro: '', education: '', work: '', course: '', institution: '', career: '', finance: '' });
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  function buildOutline() {
    const parts = sections.map((s) => `${s.title.toUpperCase()}\n${v[s.key].trim() || `[Add: ${s.prompt.toLowerCase()}]`}`);
    setDraft(parts.join('\n\n'));
    setMsg('Outline created from your answers. Edit it below.');
  }

  async function improve() {
    setBusy(true); setMsg('');
    try {
      const res = await fetch('/api/ai-assist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ task: 'improve-writing', text: draft }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.text) { setDraft(data.text); setMsg('Grammar and clarity improved. Check every sentence is still true and in your own words.'); }
      else setMsg(data.configured === false ? 'AI editing is not switched on yet. You can still edit and download your draft.' : data.error || 'AI editing is unavailable right now.');
    } catch { setMsg('AI editing could not be reached. You can still edit and download your draft.'); }
    finally { setBusy(false); }
  }

  function download(ext: 'txt' | 'doc') {
    const content = ext === 'doc' ? `<html><body><pre style="font-family:Calibri,Arial;font-size:12pt;white-space:pre-wrap">${draft.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c] as string)}</pre></body></html>` : draft;
    const blob = new Blob([content], { type: ext === 'doc' ? 'application/msword' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `statement-of-purpose.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copy() {
    try { await navigator.clipboard.writeText(draft); setMsg('Copied to clipboard.'); } catch { setMsg('Copy is blocked in this browser. Select the text and copy it manually.'); }
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line"><strong className="text-navy">Your story, your words.</strong> This assistant organises what you write. It never invents qualifications, jobs, money or experiences. Submitting false information can lead to refusal and bans.</div>
      <div className="card grid gap-5 p-6">
        {sections.map((s, i) => (
          <div key={s.key} className="field">
            <label htmlFor={`sop-${s.key}`}><span className="text-red">{i + 1}.</span> {s.title} <span className="font-normal text-muted">– {s.prompt}</span></label>
            <textarea id={`sop-${s.key}`} className="input min-h-20" value={v[s.key]} maxLength={1500} onChange={(e) => setV((x) => ({ ...x, [s.key]: e.target.value }))} placeholder={s.placeholder} />
          </div>
        ))}
        <button type="button" onClick={buildOutline} className="btn btn-red w-fit">Build My Outline</button>
      </div>
      {draft && (
        <div className="card grid gap-4 p-6">
          <div className="field">
            <label htmlFor="sop-draft">Your draft (edit freely)</label>
            <textarea id="sop-draft" className="input min-h-96 font-[inherit] leading-relaxed" value={draft} onChange={(e) => setDraft(e.target.value)} />
          </div>
          <p className="text-xs text-muted tabular-nums">{draft.trim().split(/\s+/).filter(Boolean).length} words. Many institutions ask for 500–1,000 words; check their guidance.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy || draft.trim().length < 20} onClick={improve} className="btn btn-navy btn-sm"><Icon name="star" className="h-4 w-4" />{busy ? 'Improving…' : 'Improve grammar & clarity'}</button>
            <button type="button" onClick={() => download('doc')} className="btn btn-sm text-navy ring-2 ring-line">Download Word</button>
            <button type="button" onClick={() => download('txt')} className="btn btn-sm text-navy ring-2 ring-line">Download text</button>
            <button type="button" onClick={copy} className="btn btn-sm text-navy ring-2 ring-line">Copy</button>
          </div>
          {msg && <p role="status" className="text-sm text-ink">{msg}</p>}
        </div>
      )}
    </div>
  );
}
