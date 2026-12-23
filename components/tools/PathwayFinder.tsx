'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';
import { Group, Select } from './inputs';

type A = { current: string; destination: string; education: string; experience: string; goal: string; timeline: string };
type Res = { title: string; href: string; why: string };

const dests: Record<string, { page: string; tool?: Res; study: string; work: string; pr: string; visit: string }> = {
  Canada: { page: '/destinations/canada', tool: { title: 'Canada CRS Calculator', href: '/tools/canada-crs-calculator', why: 'Estimate your Express Entry score.' }, study: 'Study permit', work: 'Work permit (employer-specific or open)', pr: 'Express Entry or a Provincial Nominee Program', visit: 'Visitor visa or Super Visa (parents and grandparents)' },
  Australia: { page: '/destinations/australia', tool: { title: 'Australia Points Calculator', href: '/tools/australia-points-calculator', why: 'Check the points test for 189, 190 and 491.' }, study: 'Student visa (subclass 500)', work: 'Employer-sponsored visas', pr: 'Skilled visas (189, 190, 491) or employer-sponsored permanent visas', visit: 'Visitor visa (subclass 600)' },
  'United States': { page: '/destinations/usa', tool: { title: 'USA Visa Assessments', href: '/tools/usa-visa-assessment', why: 'Five preliminary assessments by route.' }, study: 'F-1 student visa', work: 'H-1B, L-1 or O-1 work visas', pr: 'Employment-based or family-based green card', visit: 'B-1/B-2 visitor visa' },
  'New Zealand': { page: '/destinations/new-zealand', tool: { title: 'NZ SMC Points Calculator', href: '/tools/new-zealand-points-calculator', why: 'Check the 6-point skilled resident system.' }, study: 'Student visa', work: 'Accredited Employer Work Visa', pr: 'Skilled Migrant Category or Green List pathways', visit: 'Visitor visa' },
  'United Kingdom': { page: '/destinations/uk', tool: { title: 'UK Skilled Worker Calculator', href: '/tools/uk-visa-calculator', why: 'Check the 70-point Skilled Worker requirements.' }, study: 'Student visa, then possibly the Graduate visa', work: 'Skilled Worker visa', pr: 'Settlement (ILR) after a qualifying period', visit: 'Standard Visitor visa' },
  Europe: { page: '/destinations/europe', tool: { title: 'Germany Opportunity Card Points', href: '/tools/germany-opportunity-card', why: 'Check the Chancenkarte job-seeker points.' }, study: 'National student visa (country-specific)', work: 'EU Blue Card or national work permit', pr: 'Long-term residence after lawful residence', visit: 'Schengen short-stay visa' },
};

export default function PathwayFinder() {
  const [a, setA] = useState<A>({ current: 'India', destination: '', education: '', experience: '', goal: '', timeline: '' });
  const [done, setDone] = useState(false);
  const set = <K extends keyof A>(k: K) => (v: A[K]) => { setA((s) => ({ ...s, [k]: v })); setDone(false); };
  const complete = Object.values(a).every(Boolean);

  const targets = a.destination === 'Not sure' ? Object.keys(dests) : [a.destination];
  const pathways = targets.filter((t) => dests[t]).map((t) => {
    const d = dests[t];
    const route = a.goal === 'Study' ? d.study : a.goal === 'Work' ? d.work : a.goal === 'Permanent residency' ? d.pr : d.visit;
    return { country: t, route, page: d.page };
  });
  const resources: Res[] = [];
  const one = dests[a.destination];
  if (one?.tool && (a.goal === 'Permanent residency' || a.goal === 'Work')) resources.push(one.tool);
  if (a.destination === 'Canada' || a.destination === 'Not sure') resources.push({ title: 'CLB Calculator', href: '/tools/clb-calculator', why: 'See your English level in CLB terms.' });
  resources.push({ title: 'Smart Document Checklist', href: '/tools/document-checklists', why: 'Start collecting the documents you will need.' });
  if (a.goal === 'Study') resources.push({ title: 'SOP & Study Plan Assistant', href: '/tools/sop-assistant', why: 'Organise your statement of purpose.' });
  resources.push({ title: 'Visa Interview Practice', href: '/tools/interview-practice', why: 'Practise common interview questions.' });
  resources.push({ title: 'Processing Time Checker', href: '/tools/processing-times', why: 'Check official processing times before you plan.' });
  const notes: string[] = [];
  if (a.timeline === 'Within 3 months') notes.push('Many applications take longer than 3 months once tests, documents and processing are included. Start your documents now.');
  if (a.experience === 'None' && (a.goal === 'Work' || a.goal === 'Permanent residency')) notes.push('Most work and skilled residence routes need relevant work experience. Studying first is one route some people consider.');
  if (a.education === 'Secondary school' && a.goal === 'Permanent residency') notes.push('Points-based residence programs usually reward post-secondary qualifications.');

  return (
    <div className="grid gap-6">
      <Group title="Tell us about you">
        <Select label="Your current country" value={a.current} onChange={set('current')} options={['India', 'Canada', 'Australia', 'United Kingdom', 'United States', 'New Zealand', 'Other'].map((v) => ({ value: v, label: v }))} />
        <Select label="Preferred destination" value={a.destination} onChange={set('destination')} options={[{ value: '', label: 'Choose' }, ...['Canada', 'Australia', 'United States', 'New Zealand', 'United Kingdom', 'Europe', 'Not sure'].map((v) => ({ value: v, label: v }))]} />
        <Select label="Education level" value={a.education} onChange={set('education')} options={[{ value: '', label: 'Choose' }, ...['Secondary school', 'Diploma', "Bachelor's degree", "Master's or higher"].map((v) => ({ value: v, label: v }))]} />
        <Select label="Work experience" value={a.experience} onChange={set('experience')} options={[{ value: '', label: 'Choose' }, ...['None', '1–2 years', '3–5 years', 'More than 5 years'].map((v) => ({ value: v, label: v }))]} />
        <Select label="Primary goal" value={a.goal} onChange={set('goal')} options={[{ value: '', label: 'Choose' }, ...['Study', 'Work', 'Permanent residency', 'Visit family or travel'].map((v) => ({ value: v, label: v }))]} />
        <Select label="Preferred timeline" value={a.timeline} onChange={set('timeline')} options={[{ value: '', label: 'Choose' }, ...['Within 3 months', '3–6 months', '6–12 months', 'More than a year'].map((v) => ({ value: v, label: v }))]} />
      </Group>
      <button type="button" disabled={!complete} onClick={() => setDone(true)} className="btn btn-red w-fit">Find My Pathway</button>
      {!complete && <p className="-mt-3 text-xs text-muted">Answer all six questions to continue.</p>}
      {done && (
        <div className="grid gap-6" aria-live="polite">
          <div className="card overflow-hidden">
            <div className="bg-navy px-6 py-5 text-white"><p className="font-display text-2xl font-bold uppercase">Possible pathways to research</p></div>
            <ul className="grid gap-3 p-6 md:grid-cols-2">
              {pathways.map((p) => (
                <li key={p.country} className="flex flex-col gap-1 rounded-xl bg-mist p-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted">{p.country}</span>
                  <span className="font-semibold text-navy">{p.route}</span>
                  <Link href={p.page} className="text-sm text-red-700 underline">About {p.country} →</Link>
                </li>
              ))}
            </ul>
            {notes.length > 0 && <ul className="mx-6 mb-6 grid list-disc gap-1 rounded-xl bg-[#fff6e8] p-4 pl-8 text-sm text-ink ring-1 ring-[#f1d6a6]">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
          </div>
          <div className="card p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-navy">Your resources</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {resources.map((r) => (
                <li key={r.href}><Link href={r.href} className="flex items-start gap-3 rounded-xl border border-line p-4 hover:border-red"><Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-red" /><span><span className="block font-semibold text-navy">{r.title}</span><span className="text-sm text-muted">{r.why}</span></span></Link></li>
              ))}
            </ul>
          </div>
          <p className="rounded-xl border border-line bg-white p-4 text-sm text-muted"><strong className="text-navy">This is not an eligibility decision.</strong> It suggests where to start researching, based on six answers. Your real options depend on the full details of your profile and the current rules of each country.</p>
          <Link href="/appointment" className="btn btn-red w-fit">Book a Free Consultation</Link>
        </div>
      )}
    </div>
  );
}
