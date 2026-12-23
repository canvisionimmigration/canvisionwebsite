'use client';

import { useState } from 'react';
import { clbLabel, convertAll, skillLabel, skills, tests, type Skill, type TestId } from '@/lib/rules/clb';
import { NumberInput } from './inputs';

const empty = (): Record<Skill, number> => ({ listening: NaN, reading: NaN, writing: NaN, speaking: NaN });

export function ConversionTable({ test }: { test: TestId }) {
  const t = tests[test];
  if (!t.table) return null;
  const french = t.language === 'French';
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-sm tabular-nums">
        <caption className="mb-2 text-left font-semibold text-navy">{t.name} → {french ? 'NCLC' : 'CLB'} (minimum score for each level)</caption>
        <thead><tr className="bg-mist text-left text-navy"><th className="px-3 py-2">{french ? 'NCLC' : 'CLB'}</th>{skills.map((s) => <th key={s} className="px-3 py-2">{skillLabel[s]}</th>)}</tr></thead>
        <tbody>
          {t.table.listening.map(([level], row) => (
            <tr key={level} className="border-b border-line">
              <td className="px-3 py-2 font-semibold text-navy">{level}{level === 10 ? '+' : ''}</td>
              {skills.map((s) => <td key={s} className="px-3 py-2">{t.table![s][row][1]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ClbConverter({ testsToShow }: { testsToShow: TestId[] }) {
  const [test, setTest] = useState<TestId>(testsToShow[0]);
  const [scores, setScores] = useState(empty());
  const t = tests[test];
  const french = t.language === 'French';
  const levels = convertAll(test, scores);
  const complete = skills.every((s) => Number.isFinite(scores[s]));
  const min = Math.min(...skills.map((s) => levels[s]));
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <div className="card p-6">
        <div role="tablist" aria-label="Choose your test" className="flex flex-wrap gap-2">
          {testsToShow.map((id) => (
            <button key={id} role="tab" type="button" aria-selected={test === id} onClick={() => { setTest(id); setScores(empty()); }}
              className={`rounded-full px-5 py-2.5 font-semibold transition ${test === id ? 'bg-navy text-white' : 'bg-mist text-navy hover:bg-sky'}`}>{tests[id].name}</button>
          ))}
        </div>
        {t.note && <p className="mt-4 text-sm text-muted">{t.note}</p>}
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {skills.map((s) => {
            const sc = t.scale[s];
            return <NumberInput key={s} label={skillLabel[s]} value={scores[s]} min={sc.min} max={sc.max} step={sc.step} onChange={(v) => setScores((x) => ({ ...x, [s]: v }))} help={`${sc.min}–${sc.max}`} />;
          })}
        </div>
      </div>

      <div className="card overflow-hidden" aria-live="polite">
        <div className="bg-navy px-6 py-4 text-white"><p className="font-display text-xl font-bold uppercase">Your {french ? 'NCLC' : 'CLB'} levels (skill by skill)</p></div>
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {skills.map((s) => (
            <div key={s} className="bg-white p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">{skillLabel[s]}</p>
              <p className="mt-1 font-display text-4xl font-extrabold text-navy">{Number.isFinite(scores[s]) ? (levels[s] >= 4 ? levels[s] : '<4') : '—'}</p>
              <p className="text-xs text-muted">{Number.isFinite(scores[s]) ? clbLabel(levels[s], french) : 'Enter score'}</p>
            </div>
          ))}
        </div>
        {complete && (
          <div className="p-6 text-sm">
            <p className="text-ink">Your lowest level is <strong className="text-navy">{clbLabel(min, french)}</strong>. Many programs set a minimum for <em>every</em> skill, so the lowest skill usually decides eligibility. For example, the Federal Skilled Worker Program needs CLB 7 in all four.</p>
            {french && <p className="mt-2 text-muted">NCLC is the French name for the Canadian Language Benchmarks. NCLC 7 is equivalent to CLB 7.</p>}
          </div>
        )}
      </div>
      <div className="card p-6"><ConversionTable test={test} /></div>
    </div>
  );
}
