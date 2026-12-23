'use client';

import { useEffect, useId, useState } from 'react';
import { clbLabel, convertAll, skillLabel, skills, tests, type Skill, type TestId } from '@/lib/rules/clb';

export function Select<T extends string>({ label, value, onChange, options, help }: { label: string; value: T; onChange: (v: T) => void; options: readonly { value: T; label: string }[]; help?: string }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {help && <span className="text-xs font-normal text-muted">{help}</span>}
    </div>
  );
}

export function NumberInput({ label, value, onChange, min = 0, max, step = 1, help, suffix }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; help?: string; suffix?: string }) {
  const id = useId();
  // Text input with a numeric keypad. Avoids browser quirks of type="number"
  // (scroll-wheel changes, odd validation) and keeps what the visitor typed.
  const [text, setText] = useState(Number.isFinite(value) ? String(value) : '');
  useEffect(() => {
    const parsed = text.trim() === '' ? NaN : Number(text.replace(/,/g, ''));
    if (!(Number.isNaN(parsed) && Number.isNaN(value)) && parsed !== value) setText(Number.isFinite(value) ? String(value) : '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  const outOfRange = Number.isFinite(value) && ((min !== undefined && value < min) || (max !== undefined && value > max));
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="flex items-center gap-2">
        <input id={id} type="text" inputMode={step < 1 ? 'decimal' : 'numeric'} autoComplete="off" className="input tabular-nums" value={text}
          aria-invalid={outOfRange || undefined}
          onChange={(e) => {
            const t = e.target.value.replace(/[^0-9.,]/g, '');
            setText(t);
            const n = t.trim() === '' ? NaN : Number(t.replace(/,/g, ''));
            onChange(Number.isFinite(n) ? n : NaN);
          }} />
        {suffix && <span className="shrink-0 text-sm font-normal text-muted">{suffix}</span>}
      </div>
      {outOfRange ? <span className="field-error">Enter a number from {min} to {max}.</span> : help && <span className="text-xs font-normal text-muted">{help}</span>}
    </div>
  );
}

export function Toggle({ label, checked, onChange, help }: { label: string; checked: boolean; onChange: (v: boolean) => void; help?: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3.5 has-[:checked]:border-navy has-[:checked]:bg-sky/40">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-navy)]" />
      <span className="text-[0.95rem] font-medium text-ink">{label}{help && <span className="block text-xs font-normal text-muted">{help}</span>}</span>
    </label>
  );
}

export function Group({ title, children, cols = 2 }: { title: string; children: React.ReactNode; cols?: 1 | 2 | 3 }) {
  return (
    <fieldset className="card p-6">
      <legend className="sr-only">{title}</legend>
      <h2 className="mb-4 font-display text-xl font-bold uppercase text-navy">{title}</h2>
      <div className={`grid gap-4 ${cols === 2 ? 'sm:grid-cols-2' : cols === 3 ? 'sm:grid-cols-3' : ''}`}>{children}</div>
    </fieldset>
  );
}

export type LangState = { mode: 'test' | 'clb'; test: TestId; scores: Record<Skill, number>; clb: Record<Skill, number> };

export const emptyLang = (test: TestId): LangState => ({ mode: 'test', test, scores: { listening: NaN, reading: NaN, writing: NaN, speaking: NaN }, clb: { listening: 0, reading: 0, writing: 0, speaking: 0 } });

export function langLevels(s: LangState): [number, number, number, number] {
  const c = s.mode === 'clb' ? s.clb : convertAll(s.test, s.scores);
  return [c.listening, c.reading, c.writing, c.speaking];
}

/** Language results entry: test scores (converted with IRCC charts) or CLB levels directly. */
export function LanguageInput({ value, onChange, language, allowNone = false, none = false, onNone }: { value: LangState; onChange: (v: LangState) => void; language: 'English' | 'French'; allowNone?: boolean; none?: boolean; onNone?: (v: boolean) => void }) {
  const testIds = (Object.keys(tests) as TestId[]).filter((t) => tests[t].language === language);
  const levels = langLevels(value);
  const french = language === 'French';
  return (
    <div className="grid gap-4">
      {allowNone && onNone && <Toggle label={`I have not taken a ${language} test`} checked={none} onChange={onNone} />}
      {!none && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="How do you want to enter results?" value={value.mode} onChange={(m) => onChange({ ...value, mode: m })}
              options={[{ value: 'test', label: 'Test scores' }, { value: 'clb', label: `${french ? 'NCLC' : 'CLB'} levels` }]} />
            {value.mode === 'test' && (
              <Select label="Test" value={value.test} onChange={(t) => onChange({ ...value, test: t, scores: emptyLang(t).scores })} options={testIds.map((t) => ({ value: t, label: tests[t].name }))} />
            )}
          </div>
          {value.mode === 'test' && tests[value.test].note && <p className="text-xs text-muted">{tests[value.test].note}</p>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {skills.map((s, k) => {
              const sc = tests[value.test].scale[s];
              return value.mode === 'test' ? (
                <div key={s}>
                  <NumberInput label={skillLabel[s]} value={value.scores[s]} min={sc.min} max={sc.max} step={sc.step} onChange={(v) => onChange({ ...value, scores: { ...value.scores, [s]: v } })} />
                  <p className={`mt-1 text-xs font-semibold ${levels[k] >= 4 ? 'text-navy' : 'text-muted'}`}>{Number.isFinite(value.scores[s]) ? clbLabel(levels[k], french) : '—'}</p>
                </div>
              ) : (
                <Select key={s} label={skillLabel[s]} value={String(value.clb[s]) as string}
                  onChange={(v) => onChange({ ...value, clb: { ...value.clb, [s]: Number(v) } })}
                  options={[{ value: '0', label: `Below ${french ? 'NCLC' : 'CLB'} 4` }, ...[4, 5, 6, 7, 8, 9, 10].map((n) => ({ value: String(n), label: `${french ? 'NCLC' : 'CLB'} ${n}${n === 10 ? '+' : ''}` }))]} />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
