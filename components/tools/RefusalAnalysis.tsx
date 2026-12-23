'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';
import { Group, Select, Toggle } from './inputs';

// Runs entirely in the browser. Nothing typed here is sent or stored.

const reasons = [
  { id: 'funds', label: 'Not enough proof of funds', explain: 'The officer was not satisfied you can pay for your stay or studies.', next: 'Gather clearer financial evidence: account history, the source of funds, sponsor documents and loan letters.' },
  { id: 'ties', label: 'Not satisfied you will leave at the end of your stay', explain: 'The officer doubted your ties to your home country, such as family, job, property or studies.', next: 'Collect evidence of ties and explain your plans after the visa ends.' },
  { id: 'purpose', label: 'Purpose of visit or study plan not clear', explain: 'The reason for your trip, or how the course fits your background and career, was not convincing.', next: 'Explain clearly why this course, institution and country fit your education and goals.' },
  { id: 'history', label: 'Travel or immigration history', explain: 'Limited travel history or past visa issues affected the decision.', next: 'Be fully open about past applications. Strengthen other parts of the application.' },
  { id: 'documents', label: 'Missing or insufficient documents', explain: 'Required or supporting documents were missing, unclear or not verified.', next: 'Use a complete checklist and check every document before reapplying.' },
  { id: 'genuine', label: 'Genuine student / genuine temporary entrant concerns', explain: 'The officer doubted that your main purpose was genuine study or a temporary stay.', next: 'Show academic progression, research into the course and realistic plans.' },
  { id: 'english', label: 'Language or academic requirements not met', explain: 'Test scores or qualifications did not meet the requirement.', next: 'Check the exact requirement and retake the test if needed.' },
  { id: 'misrep', label: 'Misrepresentation or false documents alleged', explain: 'This is a serious finding that can lead to a ban on applying for several years in some countries.', next: 'Do not reapply until you have had professional advice on your specific case.' },
  { id: 'other', label: 'Other reason', explain: 'A reason not listed here.', next: 'Read the refusal letter carefully. You may be able to request the officer’s notes in some countries.' },
];

export default function RefusalAnalysis() {
  const [country, setCountry] = useState('');
  const [visa, setVisa] = useState('');
  const [when, setWhen] = useState('');
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [reapplied, setReapplied] = useState('');
  const [changes, setChanges] = useState('');
  const [done, setDone] = useState(false);
  const chosen = reasons.filter((r) => picked[r.id]);
  const complete = country && visa && when && chosen.length > 0 && reapplied;

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line"><Icon name="shield" className="mr-1 inline h-4 w-4 text-navy" /> Private: your answers stay on this device and are not sent to us. Please don’t include names, passport or application numbers.</div>
      <Group title="1. About the refusal">
        <Select label="Which country refused the visa?" value={country} onChange={(v) => { setCountry(v); setDone(false); }} options={[{ value: '', label: 'Choose' }, ...['Canada', 'Australia', 'United States', 'New Zealand', 'United Kingdom', 'Schengen / Europe', 'Other'].map((v) => ({ value: v, label: v }))]} />
        <Select label="Type of visa" value={visa} onChange={(v) => { setVisa(v); setDone(false); }} options={[{ value: '', label: 'Choose' }, ...['Student', 'Visitor / tourist', 'Work', 'Permanent residence', 'Family / spouse', 'Other'].map((v) => ({ value: v, label: v }))]} />
        <Select label="When did you receive the refusal?" value={when} onChange={(v) => { setWhen(v); setDone(false); }} options={[{ value: '', label: 'Choose' }, ...['Less than 1 month ago', '1–6 months ago', '6–12 months ago', 'More than a year ago'].map((v) => ({ value: v, label: v }))]} />
        <Select label="Have you applied again since?" value={reapplied} onChange={(v) => { setReapplied(v); setDone(false); }} options={[{ value: '', label: 'Choose' }, ...['No', 'Yes, refused again', 'Yes, still waiting'].map((v) => ({ value: v, label: v }))]} />
      </Group>
      <Group title="2. Reasons given in the refusal letter" cols={1}>
        {reasons.map((r) => <Toggle key={r.id} label={r.label} checked={!!picked[r.id]} onChange={(v) => { setPicked((p) => ({ ...p, [r.id]: v })); setDone(false); }} />)}
      </Group>
      <Group title="3. What has changed since?" cols={1}>
        <div className="field">
          <label htmlFor="rf-changes">Describe any changes (optional)</label>
          <textarea id="rf-changes" className="input min-h-24" value={changes} maxLength={1500} onChange={(e) => { setChanges(e.target.value); setDone(false); }} placeholder="For example: new bank statements, a higher IELTS score, a new job, a clearer study plan." />
        </div>
      </Group>
      <button type="button" disabled={!complete} onClick={() => setDone(true)} className="btn btn-red w-fit">Create My Summary</button>
      {!complete && <p className="-mt-3 text-xs text-muted">Answer the questions and choose at least one reason.</p>}
      {done && (
        <article className="card overflow-hidden" aria-live="polite">
          <header className="bg-navy px-6 py-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Preliminary refusal summary</p>
            <h2 className="font-display text-2xl font-bold uppercase">{country} · {visa} visa · refused {when.toLowerCase()}</h2>
          </header>
          <div className="grid gap-5 p-6">
            {chosen.map((r) => (
              <section key={r.id} className={`rounded-xl p-4 ${r.id === 'misrep' ? 'bg-[#fff1f1] ring-1 ring-[#f5c2c4]' : 'bg-mist'}`}>
                <h3 className="font-semibold text-navy">{r.label}</h3>
                <p className="mt-1 text-sm text-ink"><strong>What it usually means: </strong>{r.explain}</p>
                <p className="mt-1 text-sm text-ink"><strong>Possible next step: </strong>{r.next}</p>
              </section>
            ))}
            <section className="rounded-xl border border-line p-4 text-sm text-ink">
              <h3 className="font-semibold text-navy">Your situation</h3>
              <ul className="mt-2 grid list-disc gap-1 pl-5">
                {reapplied === 'Yes, refused again' && <li>A second refusal usually means the same concerns were not resolved. A detailed review before any new application is important.</li>}
                {reapplied === 'Yes, still waiting' && <li>You have a pending application. Wait for the decision before planning further steps.</li>}
                {when === 'Less than 1 month ago' && <li>Some countries have deadlines for reviews or appeals that start from the refusal date. Check your letter now.</li>}
                {changes.trim() ? <li>You noted these changes: “{changes.trim().slice(0, 300)}”. A new application should clearly show how they answer each refusal reason.</li> : <li>Reapplying without new evidence often leads to the same result. Think about what has genuinely changed.</li>}
              </ul>
            </section>
            <p className="text-sm text-muted"><strong className="text-navy">This is a preliminary summary, not legal advice or a prediction.</strong> We cannot promise that a new application will be approved. Each case depends on the full refusal letter and your documents.</p>
            <Link href="/appointment?category=Immigration%20Assessment" className="btn btn-red w-fit">Book a Refusal Review</Link>
          </div>
        </article>
      )}
    </div>
  );
}
