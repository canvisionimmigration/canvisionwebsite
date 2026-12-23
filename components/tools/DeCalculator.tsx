'use client';

import { useMemo, useState } from 'react';
import { calculateDe, type DeInput } from '@/lib/rules/germany-opportunity-card';
import Breakdown from './Breakdown';
import { Group, NumberInput, Select, Toggle } from './inputs';

export default function DeCalculator() {
  const [i, setI] = useState<DeInput>({ qualification: true, basicLanguage: true, partialRecognition: false, shortageOccupation: false, experience: 'none', german: 'none', englishC1: false, age: 30, previousStay: false, partnerEligible: false });
  const set = <K extends keyof DeInput>(k: K) => (v: DeInput[K]) => setI((s) => ({ ...s, [k]: v }));
  const r = useMemo(() => calculateDe({ ...i, age: Number.isFinite(i.age) ? i.age : 99 }), [i]);
  return (
    <div className="grid gap-6">
      <Group title="1. Basic requirements" cols={1}>
        <Toggle label="I have a degree or a vocational qualification (at least 2 years of training) recognised by the state where I got it" checked={i.qualification} onChange={set('qualification')} />
        <Toggle label="I have German at A1 level or English at B2 level" checked={i.basicLanguage} onChange={set('basicLanguage')} />
      </Group>
      <Group title="2. Points">
        <div className="sm:col-span-2 grid gap-3">
          <Toggle label="My qualification is partially recognised in Germany" checked={i.partialRecognition} onChange={set('partialRecognition')} help="+4" />
          <Toggle label="My qualification is in a shortage occupation in Germany" checked={i.shortageOccupation} onChange={set('shortageOccupation')} help="+1" />
        </div>
        <Select label="Work experience in your field" value={i.experience} onChange={set('experience')} options={[{ value: 'none', label: 'Less than 2 years in the last 5' }, { value: '2in5', label: '2+ years in the last 5 years (+2)' }, { value: '5in7', label: '5+ years in the last 7 years (+3)' }]} />
        <Select label="German language level" value={i.german} onChange={set('german')} options={[{ value: 'none', label: 'None' }, { value: 'a1a2', label: 'A1–A2 (+1)' }, { value: 'b1', label: 'B1 (+2)' }, { value: 'b2', label: 'B2 or higher (+3)' }]} />
        <NumberInput label="Your age" value={i.age} min={16} max={70} onChange={set('age')} help="Under 35: +2. 35–40: +1." />
        <div className="self-end"><Toggle label="English C1 or higher" checked={i.englishC1} onChange={set('englishC1')} help="+1" /></div>
        <div className="sm:col-span-2 grid gap-3">
          <Toggle label="I stayed in Germany legally for 6+ months in the last 5 years (not as a tourist)" checked={i.previousStay} onChange={set('previousStay')} help="+1" />
          <Toggle label="My spouse or partner also qualifies and is applying with me" checked={i.partnerEligible} onChange={set('partnerEligible')} help="+1" />
        </div>
      </Group>
      <Breakdown label="Opportunity Card points" total={r.total} max={14} passMark={6} passes={r.passes} sections={r.sections} issues={r.issues}>
        <p className="mt-5 rounded-xl border border-line p-4 text-sm text-muted">If your qualification is fully recognised in Germany, you can apply without points. You also need proof of funds and health insurance.</p>
      </Breakdown>
    </div>
  );
}
