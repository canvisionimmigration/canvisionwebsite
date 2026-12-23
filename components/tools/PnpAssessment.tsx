'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '../Icon';
import { Group, Select, Toggle } from './inputs';

// Provincial Nominee Programs have different streams and rules in each
// province. This tool does NOT give a score. It shows which common stream
// types may be worth researching, then points to official sources.

const provinces = ['Not sure yet', 'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia', 'Ontario', 'Prince Edward Island', 'Saskatchewan', 'Yukon'].map((p) => ({ value: p, label: p }));

type Ans = { province: string; education: string; teer: string; experience: string; clb: string; jobOffer: boolean; studied: boolean; workedThere: boolean; family: boolean; expressEntry: boolean };

export default function PnpAssessment() {
  const [a, setA] = useState<Ans>({ province: 'Not sure yet', education: 'bachelor', teer: '0-3', experience: '1-2', clb: '7', jobOffer: false, studied: false, workedThere: false, family: false, expressEntry: false });
  const set = <K extends keyof Ans>(k: K) => (v: Ans[K]) => setA((s) => ({ ...s, [k]: v }));
  const [done, setDone] = useState(false);

  const streams: { name: string; why: string }[] = [];
  if (a.expressEntry) streams.push({ name: 'Express Entry–aligned (enhanced) streams', why: 'You have or plan an Express Entry profile. A nomination through these streams adds 600 CRS points.' });
  if (a.jobOffer) streams.push({ name: 'Employer job offer / skilled worker streams', why: 'Many provinces have streams for people with a job offer from an employer in that province.' });
  if (a.studied) streams.push({ name: 'International graduate streams', why: 'Several provinces have streams for graduates of their own colleges and universities.' });
  if (a.workedThere) streams.push({ name: 'In-province work experience streams', why: 'Some streams favour people already working in the province.' });
  if (a.family) streams.push({ name: 'Connection to the province', why: 'Some provinces consider close family in the province as a connection factor.' });
  if (a.teer === '4-5') streams.push({ name: 'Semi-skilled or occupation-specific streams', why: 'Some provinces run streams for in-demand jobs in TEER 4 and 5, usually with a job offer.' });
  if (!streams.length) streams.push({ name: 'In-demand occupation streams', why: 'Some provinces invite people in specific in-demand occupations, sometimes without a job offer. Availability changes often.' });

  const flags: string[] = [];
  if (Number(a.clb) < 5) flags.push('Most PNP streams need a minimum language level, commonly CLB 4–7 depending on the stream and occupation.');
  if (a.experience === '0') flags.push('Most skilled streams need relevant work experience, often at least 1–2 years.');
  if (!a.jobOffer && !a.expressEntry) flags.push('Without a job offer or Express Entry profile, your options may be limited to targeted streams.');

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line">There is <strong className="text-navy">no single PNP score</strong>. Each province and stream has its own eligibility and selection rules, and some use their own points grids. This assessment only suggests which kinds of streams to research.</div>
      <Group title="1. Your profile">
        <div className="sm:col-span-2"><Select label="Province or territory of interest" value={a.province} onChange={set('province')} options={provinces} help="Quebec runs its own immigration system and is not part of the PNP." /></div>
        <Select label="Highest education" value={a.education} onChange={set('education')} options={[{ value: 'secondary', label: 'Secondary school' }, { value: 'diploma', label: 'Diploma or certificate' }, { value: 'bachelor', label: "Bachelor's degree" }, { value: 'masters', label: "Master's or higher" }]} />
        <Select label="Occupation level (NOC TEER)" value={a.teer} onChange={set('teer')} options={[{ value: '0-3', label: 'TEER 0–3 (management, professional, technical, skilled trades)' }, { value: '4-5', label: 'TEER 4–5 (intermediate or entry-level)' }, { value: 'unknown', label: 'Not sure' }]} />
        <Select label="Work experience in your occupation" value={a.experience} onChange={set('experience')} options={[{ value: '0', label: 'Less than 1 year' }, { value: '1-2', label: '1–2 years' }, { value: '3+', label: '3 years or more' }]} />
        <Select label="Language ability (lowest CLB)" value={a.clb} onChange={set('clb')} options={['4', '5', '6', '7', '8', '9'].map((n) => ({ value: n, label: `CLB ${n}${n === '9' ? '+' : ''}` })).concat([{ value: '0', label: 'No test yet' }])} />
      </Group>
      <Group title="2. Connection to the province" cols={1}>
        <Toggle label="I have a job offer from an employer in this province" checked={a.jobOffer} onChange={set('jobOffer')} />
        <Toggle label="I studied in this province" checked={a.studied} onChange={set('studied')} />
        <Toggle label="I have worked in this province" checked={a.workedThere} onChange={set('workedThere')} />
        <Toggle label="I have close family living in this province" checked={a.family} onChange={set('family')} />
        <Toggle label="I have (or plan to create) an Express Entry profile" checked={a.expressEntry} onChange={set('expressEntry')} />
      </Group>
      <button type="button" onClick={() => setDone(true)} className="btn btn-red w-fit">See Preliminary Results</button>
      {done && (
        <div className="card overflow-hidden" aria-live="polite">
          <div className="bg-navy px-6 py-5 text-white"><p className="font-display text-2xl font-bold uppercase">Stream types to research{a.province !== 'Not sure yet' ? ` – ${a.province}` : ''}</p></div>
          <div className="grid gap-4 p-6">
            {streams.map((s) => (
              <div key={s.name} className="flex gap-3 rounded-xl bg-mist p-4">
                <Icon name="compass" className="mt-0.5 h-5 w-5 shrink-0 text-red" />
                <div><p className="font-semibold text-navy">{s.name}</p><p className="text-sm text-ink">{s.why}</p></div>
              </div>
            ))}
            {flags.length > 0 && <ul className="grid list-disc gap-1 rounded-xl bg-[#fff6e8] p-4 pl-8 text-sm text-ink ring-1 ring-[#f1d6a6]">{flags.map((f) => <li key={f}>{f}</li>)}</ul>}
            <p className="text-sm text-muted">Each province publishes its streams, requirements and intake dates on its own official website. Start from IRCC’s list of provincial and territorial programs.</p>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html" target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">IRCC – Provincial Nominee Program <Icon name="external" className="h-4 w-4" /></a>
              <Link href="/appointment?category=Permanent%20Residency%20Consultation&country=Canada" className="btn btn-red btn-sm">Book a PNP Consultation</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
