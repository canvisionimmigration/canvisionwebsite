'use client';

import { useMemo, useState } from 'react';
import { auEducationOptions, calculateAu, partnerOptions, type AuInput, type Subclass } from '@/lib/rules/australia-points';
import Breakdown from './Breakdown';
import { Group, NumberInput, Select, Toggle } from './inputs';

const yearsOpt = (bands: [string, string][]) => bands.map(([value, label]) => ({ value, label }));

export default function AuCalculator() {
  const [i, setI] = useState<AuInput>({ subclass: '189', age: 30, english: 'competent', overseasYears: 0, australianYears: 0, education: 'bachelor', specialist: false, australianStudy: false, professionalYear: false, ccl: false, regionalStudy: false, partner: 'single-or-citizen' });
  const set = <K extends keyof AuInput>(k: K) => (v: AuInput[K]) => setI((s) => ({ ...s, [k]: v }));
  const r = useMemo(() => calculateAu({ ...i, age: Number.isFinite(i.age) ? i.age : 0 }), [i]);
  return (
    <div className="grid gap-6">
      <Group title="1. Visa and personal details">
        <Select<Subclass> label="Visa subclass" value={i.subclass} onChange={set('subclass')} options={[{ value: '189', label: 'Skilled Independent (189)' }, { value: '190', label: 'Skilled Nominated (190) – state nomination' }, { value: '491', label: 'Skilled Work Regional (491) – regional' }]} />
        <NumberInput label="Age at invitation" value={i.age} min={16} max={60} onChange={set('age')} />
        <div className="sm:col-span-2">
          <Select label="English language level" value={i.english} onChange={set('english')} options={[{ value: 'competent', label: 'Competent (e.g. IELTS 6 each band)' }, { value: 'proficient', label: 'Proficient (e.g. IELTS 7 each band)' }, { value: 'superior', label: 'Superior (e.g. IELTS 8 each band)' }]} help="Equivalent scores apply for other accepted tests." />
        </div>
      </Group>
      <Group title="2. Skilled employment (last 10 years)">
        <Select label="Overseas skilled employment" value={String(i.overseasYears)} onChange={(v) => set('overseasYears')(Number(v))} options={yearsOpt([['0', 'Less than 3 years'], ['3', '3–4 years'], ['5', '5–7 years'], ['8', '8–10 years']])} />
        <Select label="Australian skilled employment" value={String(i.australianYears)} onChange={(v) => set('australianYears')(Number(v))} options={yearsOpt([['0', 'Less than 1 year'], ['1', '1–2 years'], ['3', '3–4 years'], ['5', '5–7 years'], ['8', '8–10 years']])} />
        <p className="text-xs text-muted sm:col-span-2">Combined employment points are capped at 20.</p>
      </Group>
      <Group title="3. Qualifications and other factors" cols={1}>
        <Select label="Highest qualification" value={i.education} onChange={set('education')} options={auEducationOptions} />
        <Toggle label="Australian Masters by research or Doctorate in a STEM field (specialist education)" checked={i.specialist} onChange={set('specialist')} help="+10" />
        <Toggle label="Met the Australian study requirement (at least 2 academic years in Australia)" checked={i.australianStudy} onChange={set('australianStudy')} help="+5" />
        <Toggle label="Completed a Professional Year in Australia (last 4 years)" checked={i.professionalYear} onChange={set('professionalYear')} help="+5" />
        <Toggle label="Credentialled community language (NAATI CCL)" checked={i.ccl} onChange={set('ccl')} help="+5" />
        <Toggle label="Studied in regional Australia" checked={i.regionalStudy} onChange={set('regionalStudy')} help="+5" />
        <Select label="Partner" value={i.partner} onChange={set('partner')} options={partnerOptions} />
      </Group>
      <Breakdown label={`Estimated points – subclass ${i.subclass}`} total={r.total} passMark={65} passes={r.passes} sections={r.sections} issues={r.issues}>
        <p className="mt-5 rounded-xl border border-line p-4 text-sm text-muted">The points test is only one requirement. You also need an eligible occupation, a positive skills assessment and an invitation. Invitation scores are often higher than 65 and differ by occupation.</p>
      </Breakdown>
    </div>
  );
}
