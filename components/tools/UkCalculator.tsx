'use client';

import { useMemo, useState } from 'react';
import { calculateUk, routeOptions, skillOptions, type UkInput } from '@/lib/rules/uk-skilled-worker';
import Breakdown from './Breakdown';
import { Group, NumberInput, Select, Toggle } from './inputs';

export default function UkCalculator() {
  const [i, setI] = useState<UkInput>({ sponsor: true, skill: 'rqf6', english: true, salary: 42000, goingRate: 0, route: 'standard' });
  const set = <K extends keyof UkInput>(k: K) => (v: UkInput[K]) => setI((s) => ({ ...s, [k]: v }));
  const r = useMemo(() => calculateUk({ ...i, salary: Number.isFinite(i.salary) ? i.salary : 0, goingRate: Number.isFinite(i.goingRate) ? i.goingRate : 0 }), [i]);
  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line">This checker is for the <strong className="text-navy">Skilled Worker visa</strong> only, for applicants without earlier Skilled Worker permission. Student, visitor and family visas do not use these points.</div>
      <Group title="1. Mandatory requirements (50 points)" cols={1}>
        <Toggle label="I have a job offer from a UK employer with a sponsor licence (Certificate of Sponsorship)" checked={i.sponsor} onChange={set('sponsor')} help="20 points" />
        <Select label="Skill level of the job" value={i.skill} onChange={set('skill')} options={skillOptions} help="20 points" />
        <Toggle label="I meet English at B2 level, or I am exempt" checked={i.english} onChange={set('english')} help="10 points. Exemptions include nationals of majority English-speaking countries." />
      </Group>
      <Group title="2. Salary (20 points)">
        <NumberInput label="Annual salary offered" value={i.salary} min={0} step={100} suffix="£ per year" onChange={set('salary')} />
        <NumberInput label="Going rate for your occupation" value={i.goingRate} min={0} step={100} suffix="£ per year" onChange={set('goingRate')} help="Find it in Appendix Skilled Occupations using your occupation code." />
        <div className="sm:col-span-2"><Select label="Salary option" value={i.route} onChange={set('route')} options={routeOptions} /></div>
      </Group>
      <Breakdown label="Skilled Worker points" total={r.total} max={70} passMark={70} passes={r.passes} sections={r.sections} issues={r.issues}>
        <p className="mt-5 rounded-xl border border-line p-4 text-sm text-muted">Health and Care Worker roles, listed education jobs and people who held Skilled Worker permission before 4 April 2024 have different thresholds. Book a consultation to check your exact situation.</p>
      </Breakdown>
    </div>
  );
}
