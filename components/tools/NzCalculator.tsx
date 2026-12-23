'use client';

import { useMemo, useState } from 'react';
import { calculateNz, incomeOptions, qualOptions, regOptions, type NzInput } from '@/lib/rules/nz-smc';
import Breakdown from './Breakdown';
import { Group, NumberInput, Select, Toggle } from './inputs';

export default function NzCalculator() {
  const [i, setI] = useState<NzInput>({ qualification: 'intl-bachelor', registration: 'none', income: 'none', nzWorkYears: 0, age: 30, hasJobOffer: true });
  const set = <K extends keyof NzInput>(k: K) => (v: NzInput[K]) => setI((s) => ({ ...s, [k]: v }));
  const r = useMemo(() => calculateNz({ ...i, age: Number.isFinite(i.age) ? i.age : 0 }), [i]);
  return (
    <div className="grid gap-6">
      <Group title="1. Basic requirements">
        <NumberInput label="Your age" value={i.age} min={16} max={70} onChange={set('age')} />
        <div className="self-end"><Toggle label="I have a skilled job or job offer with an accredited NZ employer" checked={i.hasJobOffer} onChange={set('hasJobOffer')} /></div>
      </Group>
      <Group title="2. Skill category (only the highest one counts)" cols={1}>
        <Select label="Qualification" value={i.qualification} onChange={set('qualification')} options={qualOptions} help="Overseas qualifications need an International Qualification Assessment." />
        <Select label="New Zealand occupational registration" value={i.registration} onChange={set('registration')} options={regOptions} />
        <Select label="Income from your NZ job or offer" value={i.income} onChange={set('income')} options={incomeOptions} help="At verification, 3× the SMC wage threshold was NZD $105.00 per hour." />
      </Group>
      <Group title="3. Skilled work in New Zealand" cols={1}>
        <Select label="Skilled work experience in New Zealand" value={String(i.nzWorkYears)} onChange={(v) => set('nzWorkYears')(Number(v) as NzInput['nzWorkYears'])} options={[{ value: '0', label: 'Less than 1 year' }, { value: '1', label: '1 year (+1)' }, { value: '1.5', label: '1.5 years (+2)' }, { value: '2', label: '2 years or more (+3)' }]} help="Must be paid at the SMC wage threshold and match your role." />
      </Group>
      <Breakdown label="Skilled resident points" total={r.total} max={6} passMark={6} passes={r.passes} sections={r.sections} issues={r.issues}>
        <p className="mt-5 rounded-xl border border-line p-4 text-sm text-muted">Best skill category used: <strong className="text-navy">{r.best}</strong>. Points cannot be mixed between qualification, registration and income. Two other SMC routes, the Skilled Work Experience and Trades and Technician pathways, do not use points.</p>
      </Breakdown>
    </div>
  );
}
