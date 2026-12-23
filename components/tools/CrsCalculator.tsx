'use client';

import { useMemo, useState } from 'react';
import { calculateCrs, educationOptions, wageTierOptions, type Education, type WageTier } from '@/lib/rules/canada-crs';
import Breakdown from './Breakdown';
import { emptyLang, Group, LanguageInput, langLevels, NumberInput, Select, Toggle, type LangState } from './inputs';

const years = (max: number, label = 'year') => Array.from({ length: max + 1 }, (_, i) => ({ value: String(i), label: i === 0 ? `None or less than 1 ${label}` : i === max ? `${i} ${label}s or more` : `${i} ${label}${i > 1 ? 's' : ''}` }));

export default function CrsCalculator() {
  const [age, setAge] = useState(29);
  const [married, setMarried] = useState(false);
  const [spouseComing, setSpouseComing] = useState(true);
  const [education, setEducation] = useState<Education>('bachelor');
  const [cdnEdu, setCdnEdu] = useState<'none' | 'one-two' | 'three-plus'>('none');
  const [firstIsFrench, setFirstIsFrench] = useState(false);
  const [english, setEnglish] = useState<LangState>(emptyLang('ielts'));
  const [french, setFrench] = useState<LangState>(emptyLang('tef'));
  const [noFrench, setNoFrench] = useState(true);
  const [cdnWork, setCdnWork] = useState(0);
  const [highWage, setHighWage] = useState<WageTier>('none');
  const [offer, setOffer] = useState<WageTier>('none');
  const [foreignWork, setForeignWork] = useState(0);
  const [coq, setCoq] = useState(false);
  const [pnp, setPnp] = useState(false);
  const [sibling, setSibling] = useState(false);
  const [spEdu, setSpEdu] = useState<Education>('bachelor');
  const [spLang, setSpLang] = useState<LangState>(emptyLang('ielts'));
  const [spNoLang, setSpNoLang] = useState(true);
  const [spWork, setSpWork] = useState(0);

  const withSpouse = married && spouseComing;
  const result = useMemo(() => {
    const en = langLevels(english);
    const fr = noFrench ? null : langLevels(french);
    const first = firstIsFrench && fr ? fr : en;
    const second = firstIsFrench ? en : fr;
    return calculateCrs({
      age: Number.isFinite(age) ? age : 0, withSpouse, education, canadianEducation: cdnEdu,
      firstLang: first, secondLang: second, firstLangIsFrench: firstIsFrench && !!fr,
      canadianWorkYears: cdnWork, highWageWork: highWage, jobOffer: offer, foreignWorkYears: foreignWork,
      certificateOfQualification: coq, provincialNomination: pnp, sibling,
      spouse: withSpouse ? { education: spEdu, lang: spNoLang ? [0, 0, 0, 0] : langLevels(spLang), canadianWorkYears: spWork } : undefined,
    });
  }, [age, withSpouse, education, cdnEdu, english, french, noFrench, firstIsFrench, cdnWork, highWage, offer, foreignWork, coq, pnp, sibling, spEdu, spLang, spNoLang, spWork]);

  const enEntered = english.mode === 'clb' || Object.values(english.scores).every(Number.isFinite);

  return (
    <div className="grid gap-6">
      <Group title="1. About you">
        <NumberInput label="Your age" value={age} min={16} max={70} onChange={setAge} help="Age on the date of your Express Entry profile or invitation." />
        <Select label="Marital status" value={married ? 'yes' : 'no'} onChange={(v) => setMarried(v === 'yes')} options={[{ value: 'no', label: 'Single, divorced or widowed' }, { value: 'yes', label: 'Married or common-law' }]} />
        {married && (
          <div className="sm:col-span-2">
            <Toggle label="My spouse or partner will come with me to Canada and is not a Canadian citizen or permanent resident" checked={spouseComing} onChange={setSpouseComing} help="If not, you are scored as a single applicant." />
          </div>
        )}
      </Group>

      <Group title="2. Education" cols={1}>
        <Select label="Highest level of education" value={education} onChange={setEducation} options={educationOptions} help="Foreign education needs an Educational Credential Assessment (ECA)." />
        <Select label="Education completed in Canada" value={cdnEdu} onChange={setCdnEdu} options={[{ value: 'none', label: 'None' }, { value: 'one-two', label: '1 or 2-year credential' }, { value: 'three-plus', label: '3-year or longer credential (or Master’s/PhD)' }]} />
      </Group>

      <Group title="3. Language" cols={1}>
        <Select label="First official language" value={firstIsFrench ? 'fr' : 'en'} onChange={(v) => setFirstIsFrench(v === 'fr')} options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }]} help="Usually the language you scored higher in." />
        <div>
          <p className="mb-2 font-semibold text-navy">English results</p>
          <LanguageInput value={english} onChange={setEnglish} language="English" />
        </div>
        <div>
          <p className="mb-2 font-semibold text-navy">French results</p>
          <LanguageInput value={french} onChange={setFrench} language="French" allowNone none={noFrench} onNone={setNoFrench} />
        </div>
      </Group>

      <Group title="4. Work experience">
        <Select label="Skilled work experience in Canada (last 10 years)" value={String(cdnWork)} onChange={(v) => setCdnWork(Number(v))} options={years(5)} />
        <Select label="Skilled foreign work experience (last 10 years)" value={String(foreignWork)} onChange={(v) => setForeignWork(Number(v))} options={[{ value: '0', label: 'None or less than 1 year' }, { value: '1', label: '1 or 2 years' }, { value: '3', label: '3 years or more' }]} />
        <div className="sm:col-span-2">
          <Select label="12+ months of Canadian work in a high-wage occupation" value={highWage} onChange={setHighWage} options={wageTierOptions} help="New from 3 November 2026. TEER 0–3 work in an occupation IRCC lists as high-wage." />
        </div>
        <div className="sm:col-span-2">
          <Select label="Qualifying job offer in a high-wage occupation" value={offer} onChange={setOffer} options={wageTierOptions} help="An LMIA is no longer needed. You get job offer points or Canadian work points, whichever is higher." />
        </div>
        <div className="sm:col-span-2"><Toggle label="I have a certificate of qualification from a Canadian province or territory (skilled trades)" checked={coq} onChange={setCoq} /></div>
      </Group>

      {withSpouse && (
        <Group title="5. Your spouse or partner" cols={1}>
          <Select label="Spouse’s highest level of education" value={spEdu} onChange={setSpEdu} options={educationOptions} />
          <div><p className="mb-2 font-semibold text-navy">Spouse’s language results (first official language)</p><LanguageInput value={spLang} onChange={setSpLang} language="English" allowNone none={spNoLang} onNone={setSpNoLang} /></div>
          <Select label="Spouse’s skilled work experience in Canada" value={String(spWork)} onChange={(v) => setSpWork(Number(v))} options={years(5)} />
        </Group>
      )}

      <Group title={`${withSpouse ? 6 : 5}. Additional points`} cols={1}>
        <Toggle label="I have a provincial or territorial nomination" checked={pnp} onChange={setPnp} help="+600 points" />
        <Toggle label="I have a brother or sister in Canada who is a citizen or permanent resident (18+)" checked={sibling} onChange={setSibling} help="+15 points" />
      </Group>

      {!enEntered && <p className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line">Enter all four English scores (or choose CLB levels) to see your language points.</p>}
      <Breakdown label="Estimated CRS score" total={result.total} max={1200} sections={result.sections} />
    </div>
  );
}
