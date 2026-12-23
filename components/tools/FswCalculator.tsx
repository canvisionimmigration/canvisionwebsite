'use client';

import { useMemo, useState } from 'react';
import { calculateFsw, fswEducationOptions, type FswEducation } from '@/lib/rules/canada-fsw';
import Breakdown from './Breakdown';
import { emptyLang, Group, LanguageInput, langLevels, NumberInput, Select, Toggle, type LangState } from './inputs';

export default function FswCalculator() {
  const [fr, setFr] = useState(false);
  const [first, setFirst] = useState<LangState>(emptyLang('ielts'));
  const [second, setSecond] = useState(false);
  const [education, setEducation] = useState<FswEducation>('bachelor');
  const [work, setWork] = useState(1);
  const [age, setAge] = useState(29);
  const [ae, setAe] = useState(false);
  const [ad, setAd] = useState({ spouseLang: false, ownStudy: false, spouseStudy: false, ownWork: false, spouseWork: false, relative: false });
  const t = (k: keyof typeof ad) => (v: boolean) => setAd((a) => ({ ...a, [k]: v }));

  const r = useMemo(() => calculateFsw({ firstLang: langLevels(first), secondLangAll5: second, education, workYears: work, age: Number.isFinite(age) ? age : 0, arrangedEmployment: ae, adaptability: ad }), [first, second, education, work, age, ae, ad]);

  return (
    <div className="grid gap-6">
      <Group title="1. Language" cols={1}>
        <p className="text-sm text-muted">First official language (English or French). You need at least CLB 7 in every ability.</p>
        <Select label="First official language" value={fr ? 'fr' : 'en'} onChange={(v) => { setFr(v === 'fr'); setFirst(emptyLang(v === 'fr' ? 'tef' : 'ielts')); }} options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }]} />
        <LanguageInput value={first} onChange={setFirst} language={fr ? 'French' : 'English'} />
        <Toggle label="I have CLB/NCLC 5 or higher in all four abilities of my second official language" checked={second} onChange={setSecond} help="+4 points" />
      </Group>
      <Group title="2. Education, work and age">
        <div className="sm:col-span-2"><Select label="Highest education (with ECA if foreign)" value={education} onChange={setEducation} options={fswEducationOptions} /></div>
        <Select label="Years of skilled work experience" value={String(work)} onChange={(v) => setWork(Number(v))} options={[{ value: '0', label: 'Less than 1 year' }, { value: '1', label: '1 year' }, { value: '2', label: '2–3 years' }, { value: '4', label: '4–5 years' }, { value: '6', label: '6 years or more' }]} />
        <NumberInput label="Your age" value={age} min={16} max={70} onChange={setAge} />
        <div className="sm:col-span-2"><Toggle label="I have a valid job offer of at least 1 year, full-time, in TEER 0–3 from a Canadian employer" checked={ae} onChange={setAe} help="+10 points, plus 5 adaptability points" /></div>
      </Group>
      <Group title="3. Adaptability (maximum 10)" cols={1}>
        <Toggle label="My spouse or partner has CLB 4+ in all four abilities" checked={ad.spouseLang} onChange={t('spouseLang')} help="+5" />
        <Toggle label="I studied full-time in Canada for at least 2 academic years" checked={ad.ownStudy} onChange={t('ownStudy')} help="+5" />
        <Toggle label="My spouse studied full-time in Canada for at least 2 academic years" checked={ad.spouseStudy} onChange={t('spouseStudy')} help="+5" />
        <Toggle label="I worked full-time in Canada for at least 1 year in a TEER 0–3 job" checked={ad.ownWork} onChange={t('ownWork')} help="+10" />
        <Toggle label="My spouse worked full-time in Canada for at least 1 year" checked={ad.spouseWork} onChange={t('spouseWork')} help="+5" />
        <Toggle label="I or my spouse have a relative in Canada (18+, citizen or PR)" checked={ad.relative} onChange={t('relative')} help="+5" />
      </Group>
      <Breakdown label="FSW selection score" total={r.total} max={100} passMark={67} passes={r.passes} sections={r.sections} issues={r.issues} improve={r.improve}>
        <p className="mt-5 rounded-xl border border-line p-4 text-sm text-muted">Reaching 67 points means you may qualify for the Federal Skilled Worker Program. It is <strong className="text-navy">not</strong> an Express Entry invitation. Invitations are based on your CRS score.</p>
      </Breakdown>
    </div>
  );
}
