'use client';

import type { Section } from '@/lib/rules/types';
import Icon from '../Icon';

export default function Breakdown({ total, label, max, passMark, passes, sections, issues = [], improve = [], children }: {
  total: number; label: string; max?: number; passMark?: number; passes?: boolean; sections: Section[]; issues?: string[]; improve?: string[]; children?: React.ReactNode;
}) {
  const calcDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <div className="card overflow-hidden" aria-live="polite">
      <div className="flex flex-wrap items-end justify-between gap-4 bg-navy px-6 py-6 text-white md:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{label}</p>
          <p className="font-display text-6xl font-extrabold leading-none tabular-nums">{total}{max ? <span className="text-2xl text-white/50"> / {max}</span> : null}</p>
        </div>
        {passMark !== undefined && (
          <span className={`rounded-full px-4 py-2 text-sm font-bold ${passes ? 'bg-[#1f8a4c] text-white' : 'bg-white/10 text-white'}`}>
            {passes ? `Meets the ${passMark}-point threshold` : `Needs ${passMark} points${issues.length ? ' and other requirements' : ''}`}
          </span>
        )}
      </div>
      <div className="p-6 md:p-8">
        {sections.map((s) => (
          <div key={s.title} className="mb-6 last:mb-0">
            <div className="mb-2 flex items-baseline justify-between gap-3 border-b border-line pb-2">
              <h3 className="font-display text-lg font-bold uppercase text-navy">{s.title}</h3>
              <span className="font-display text-xl font-bold tabular-nums text-navy">{s.subtotal}{s.max ? <span className="text-sm text-muted"> / {s.max}</span> : null}</span>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {s.lines.map((l) => (
                  <tr key={l.label} className="border-b border-line/60 last:border-0">
                    <td className="py-2 pr-3 text-ink">{l.label}{l.note && <span className="block text-xs text-muted">{l.note}</span>}</td>
                    <td className="w-20 py-2 text-right font-semibold tabular-nums text-navy">{l.points}{l.max ? <span className="font-normal text-muted">/{l.max}</span> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        {issues.length > 0 && (
          <div className="mt-6 rounded-xl bg-[#fff6e8] p-4 ring-1 ring-[#f1d6a6]">
            <p className="flex items-center gap-2 font-semibold text-[#8a5300]"><Icon name="compass" className="h-5 w-5" />Eligibility points to check</p>
            <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm text-ink">{issues.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        )}
        {improve.length > 0 && (
          <div className="mt-4 rounded-xl bg-mist p-4">
            <p className="font-semibold text-navy">Where more points may be available</p>
            <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm text-ink">{improve.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        )}
        {children}
        <p className="mt-6 text-xs text-muted">Calculated on {calcDate}. This is an estimate only, not an official result or a guarantee.</p>
      </div>
    </div>
  );
}
