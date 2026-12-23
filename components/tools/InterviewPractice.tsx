'use client';

import { useEffect, useRef, useState } from 'react';
import { interviewCountries, questionBank, type QType } from '@/lib/interviewQuestions';
import Icon from '../Icon';
import { Select } from './inputs';

type SpeechRec = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null };

/** Simple feedback used when AI feedback is not switched on. */
function basicFeedback(q: string, a: string) {
  const words = a.trim().split(/\s+/).filter(Boolean).length;
  const tips: string[] = [];
  const good: string[] = [];
  if (words < 15) tips.push('Your answer is very short. Aim for 2–4 clear sentences.');
  else if (words > 120) tips.push('Your answer is long. Interview answers work best when short and direct.');
  else good.push('Good length for an interview answer.');
  if (/\d/.test(a)) good.push('You included specific details such as numbers or dates.');
  else tips.push('Add a specific detail, such as a date, amount, duration or name of the course or company.');
  if (/\b(maybe|i think|not sure|probably|i guess)\b/i.test(a)) tips.push('Avoid unsure words like “maybe” or “I think”. Speak confidently about your genuine plans.');
  if (/plan|after|return|career|future/i.test(q) && !/return|job|career|work|business|family|home/i.test(a)) tips.push('Explain your plans clearly, including your career or ties at home.');
  if (/pay|fund|cost|salary/i.test(q) && !/\d|bank|loan|savings|salary|sponsor|parent|father|mother|income/i.test(a)) tips.push('Say who is paying and how, in simple terms.');
  if (!tips.length) tips.push('Practise saying this answer out loud until it feels natural, not memorised.');
  return { good, tips };
}

export default function InterviewPractice() {
  const [country, setCountry] = useState<string>('USA');
  const [type, setType] = useState<QType>('Student');
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [fb, setFb] = useState<{ good: string[]; tips: string[]; ai?: string; note?: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const rec = useRef<SpeechRec | null>(null);

  const list = questionBank[country][type];
  const q = list[idx % list.length];

  useEffect(() => {
    const W = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    setCanSpeak(Boolean(W.SpeechRecognition || W.webkitSpeechRecognition));
  }, []);

  function next(random = false) {
    setIdx((i) => (random ? Math.floor(Math.random() * list.length) : i + 1));
    setAnswer(''); setFb(null);
  }

  function toggleVoice() {
    const W = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    const R = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!R) return;
    if (listening) { rec.current?.stop(); return; }
    const r = new R();
    r.lang = 'en-IN'; r.interimResults = false; r.continuous = true;
    r.onresult = (e) => { const t = Array.from(e.results).map((x) => x[0].transcript).join(' '); setAnswer((a) => (a ? a + ' ' : '') + t); };
    r.onend = () => setListening(false);
    rec.current = r;
    try { r.start(); setListening(true); } catch { setListening(false); }
  }

  async function getFeedback() {
    const basic = basicFeedback(q, answer);
    setLoading(true);
    try {
      const res = await fetch('/api/ai-assist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ task: 'interview-feedback', question: q, answer }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.text) setFb({ ...basic, ai: data.text });
      else setFb({ ...basic, note: data.configured === false ? 'AI feedback is not switched on yet, so this is basic automatic feedback.' : 'AI feedback is unavailable right now, so this is basic automatic feedback.' });
    } catch {
      setFb({ ...basic, note: 'AI feedback could not be reached, so this is basic automatic feedback.' });
    } finally { setLoading(false); }
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line"><strong className="text-navy">Practice only.</strong> These are typical practice questions, not actual or guaranteed government interview questions. Always answer real interviews honestly, based on your own situation.</div>
      <div className="card grid gap-4 p-6 sm:grid-cols-2">
        <Select label="Country" value={country} onChange={(v) => { setCountry(v); setIdx(0); setAnswer(''); setFb(null); }} options={interviewCountries.map((c) => ({ value: c, label: c }))} />
        <Select<QType> label="Interview type" value={type} onChange={(v) => { setType(v); setIdx(0); setAnswer(''); setFb(null); }} options={(['Student', 'Visitor', 'Work'] as QType[]).map((t) => ({ value: t, label: `${t} visa` }))} />
      </div>
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-navy px-6 py-4 text-white">
          <span className="text-sm font-semibold tabular-nums text-white/70">Question {(idx % list.length) + 1} of {list.length}</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => next(true)} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold hover:bg-white/20">Random question</button>
            <button type="button" onClick={() => next()} className="rounded-full bg-red px-3 py-1.5 text-sm font-semibold hover:bg-red-700">Next</button>
          </div>
        </div>
        <div className="grid gap-4 p-6">
          <p className="font-display text-3xl font-bold leading-tight text-navy">“{q}”</p>
          <div className="field">
            <label htmlFor="iv-answer">Your answer</label>
            <textarea id="iv-answer" className="input min-h-32" value={answer} maxLength={3000} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer as you would say it in the interview." />
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={answer.trim().length < 5 || loading} onClick={getFeedback} className="btn btn-red">{loading ? 'Checking…' : 'Get Feedback'}</button>
            {canSpeak && (
              <button type="button" onClick={toggleVoice} aria-pressed={listening} className={`btn ${listening ? 'btn-navy' : 'text-navy ring-2 ring-line'}`}>
                <Icon name="chat" className="h-5 w-5" />{listening ? 'Stop recording' : 'Answer by voice'}
              </button>
            )}
          </div>
          {!canSpeak && <p className="text-xs text-muted">Voice answers work in browsers that support speech recognition, such as Chrome.</p>}
          {fb && (
            <div className="grid gap-3" aria-live="polite">
              {fb.ai && <div className="whitespace-pre-line rounded-xl bg-sky/50 p-4 text-ink"><p className="mb-1 font-semibold text-navy">AI feedback</p>{fb.ai}</div>}
              {fb.good.length > 0 && <ul className="grid gap-1 rounded-xl bg-[#ecf8f0] p-4 text-sm text-ink">{fb.good.map((g) => <li key={g} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#1f8a4c]" strokeWidth={2.6} />{g}</li>)}</ul>}
              <ul className="grid gap-1 rounded-xl bg-[#fff6e8] p-4 text-sm text-ink">{fb.tips.map((t) => <li key={t} className="flex gap-2"><Icon name="compass" className="mt-0.5 h-4 w-4 shrink-0 text-[#c27c0e]" />{t}</li>)}</ul>
              {fb.note && <p className="text-xs text-muted">{fb.note}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
