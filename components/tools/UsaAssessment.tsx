'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';

// Five separate preliminary assessments. The U.S. has no general points
// system, so these never produce a score — only routes worth discussing.

type Q = { id: string; text: string; options: string[] };
type Assessment = { id: string; title: string; intro: string; questions: Q[]; evaluate: (a: Record<string, string>) => { routes: string[]; check: string[] }; official: { label: string; href: string } };

const assessments: Assessment[] = [
  {
    id: 'student', title: 'Student Visa', intro: 'For academic study (F-1) or vocational study (M-1).',
    official: { label: 'U.S. Department of State – Student visa', href: 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html' },
    questions: [
      { id: 'admission', text: 'Do you have admission from a SEVP-certified school?', options: ['Yes, with an I-20', 'Applied, waiting', 'Not yet'] },
      { id: 'type', text: 'What kind of program?', options: ['Degree or academic program', 'Vocational or technical program', 'English language program'] },
      { id: 'funds', text: 'Can you show funds for the first year of tuition and living costs?', options: ['Yes', 'Partly', 'No'] },
      { id: 'ties', text: 'Do you have plans and ties to return home after your studies?', options: ['Yes, clearly', 'Not sure'] },
    ],
    evaluate: (a) => ({
      routes: [a.type === 'Vocational or technical program' ? 'M-1 vocational student visa' : 'F-1 academic student visa'],
      check: [
        ...(a.admission !== 'Yes, with an I-20' ? ['You need a Form I-20 from a SEVP-certified school before applying.'] : []),
        ...(a.funds !== 'Yes' ? ['You must show you can pay for at least the first year of studies.'] : []),
        ...(a.ties !== 'Yes, clearly' ? ['Student visas are non-immigrant visas. Be ready to explain your ties to home at the interview.'] : []),
      ],
    }),
  },
  {
    id: 'visitor', title: 'Visitor Visa', intro: 'For tourism, family visits (B-2) or business meetings (B-1).',
    official: { label: 'U.S. Department of State – Visitor visa', href: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' },
    questions: [
      { id: 'purpose', text: 'Main purpose of your visit?', options: ['Tourism or visiting family', 'Business meetings or conferences', 'Medical treatment', 'Work or study (paid or full-time)'] },
      { id: 'funds', text: 'Can you pay for the trip?', options: ['Yes', 'A relative will pay', 'No'] },
      { id: 'ties', text: 'Do you have a job, business, property or family to return to?', options: ['Yes', 'Some', 'No'] },
      { id: 'history', text: 'Have you travelled internationally before?', options: ['Yes, including the U.S.', 'Yes, other countries', 'No'] },
    ],
    evaluate: (a) => ({
      routes: a.purpose === 'Work or study (paid or full-time)' ? ['A visitor visa does not allow paid work or full-time study. Look at work or student visas instead.'] : [a.purpose === 'Business meetings or conferences' ? 'B-1 business visitor visa' : 'B-2 tourist / visitor visa'],
      check: [
        ...(a.ties !== 'Yes' ? ['Officers assume visitors intend to immigrate unless they show strong ties to home.'] : []),
        ...(a.funds === 'No' ? ['You need to show how the trip will be paid for.'] : []),
        ...(a.history === 'No' ? ['Limited travel history is common. Strong ties and clear plans become more important.'] : []),
      ],
    }),
  },
  {
    id: 'employment', title: 'Employment Visa', intro: 'Temporary work visas such as H-1B, L-1 and O-1.',
    official: { label: 'USCIS – Temporary (nonimmigrant) workers', href: 'https://www.uscis.gov/working-in-the-united-states/temporary-nonimmigrant-workers' },
    questions: [
      { id: 'degree', text: 'Highest education?', options: ["Bachelor's or higher", 'Diploma', 'Secondary school'] },
      { id: 'employer', text: 'Do you have a U.S. employer willing to sponsor you?', options: ['Yes', 'No'] },
      { id: 'company', text: 'Have you worked for at least 1 year for a company with a U.S. office?', options: ['Yes, as a manager or specialist', 'Yes, other role', 'No'] },
      { id: 'ability', text: 'Do you have national or international awards or recognition in your field?', options: ['Yes', 'No'] },
    ],
    evaluate: (a) => {
      const routes: string[] = [];
      if (a.employer === 'Yes' && a.degree === "Bachelor's or higher") routes.push('H-1B specialty occupation (subject to annual registration and selection)');
      if (a.company === 'Yes, as a manager or specialist') routes.push('L-1 intracompany transfer');
      if (a.ability === 'Yes') routes.push('O-1 extraordinary ability');
      if (!routes.length) routes.push('Your profile may not match the main work visas yet. A consultation can review other routes.');
      return { routes, check: a.employer === 'No' ? ['Most U.S. work visas need an employer to file a petition with USCIS.'] : [] };
    },
  },
  {
    id: 'family', title: 'Family-Based Immigration', intro: 'Green cards through a U.S. citizen or permanent resident relative.',
    official: { label: 'USCIS – Family of U.S. citizens', href: 'https://www.uscis.gov/family/family-of-us-citizens' },
    questions: [
      { id: 'status', text: 'Your relative in the U.S. is a…', options: ['U.S. citizen', 'Green card holder (permanent resident)'] },
      { id: 'relation', text: 'They are your…', options: ['Spouse', 'Parent (you are under 21, unmarried)', 'Parent (you are 21+ or married)', 'Child aged 21+', 'Brother or sister'] },
      { id: 'income', text: 'Can your relative meet the Affidavit of Support income requirement (or find a joint sponsor)?', options: ['Yes', 'Not sure'] },
    ],
    evaluate: (a) => {
      const c = a.status === 'U.S. citizen';
      const map: Record<string, string> = {
        Spouse: c ? 'Immediate relative (IR1/CR1) – no annual limit' : 'F2A – spouse of a permanent resident (Visa Bulletin applies)',
        'Parent (you are under 21, unmarried)': c ? 'Immediate relative (IR2) – no annual limit' : 'F2A – child of a permanent resident',
        'Parent (you are 21+ or married)': c ? 'F1 or F3 preference category (Visa Bulletin applies)' : 'F2B (if unmarried); married children of permanent residents are not eligible',
        'Child aged 21+': c ? 'Immediate relative – parent of a U.S. citizen (IR5)' : 'Not available: permanent residents cannot petition for parents',
        'Brother or sister': c ? 'F4 – siblings of U.S. citizens (long waiting times)' : 'Not available: permanent residents cannot petition for siblings',
      };
      return { routes: [map[a.relation] || 'Discuss your relationship with us'], check: a.income !== 'Yes' ? ['The petitioner must show enough income on Form I-864, or use a joint sponsor.'] : [] };
    },
  },
  {
    id: 'greencard', title: 'Employment-Based Green Card', intro: 'Permanent residence in EB-1, EB-2 or EB-3 categories.',
    official: { label: 'USCIS – Green card for employment-based immigrants', href: 'https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-employment-based-immigrants' },
    questions: [
      { id: 'degree', text: 'Highest education?', options: ["Master's or higher", "Bachelor's plus 5 years' progressive experience", "Bachelor's", 'Less than a bachelor’s'] },
      { id: 'employer', text: 'Do you have a U.S. employer offering a permanent job?', options: ['Yes', 'No'] },
      { id: 'ability', text: 'Do you have major awards, publications or international recognition?', options: ['Yes', 'No'] },
      { id: 'impact', text: 'Is your work of national importance to the U.S. (e.g. research, health, technology)?', options: ['Yes', 'Not sure'] },
    ],
    evaluate: (a) => {
      const routes: string[] = [];
      if (a.ability === 'Yes') routes.push('EB-1A extraordinary ability (no employer needed)');
      if ((a.degree === "Master's or higher" || a.degree.startsWith("Bachelor's plus")) && a.impact === 'Yes') routes.push('EB-2 National Interest Waiver (no employer or PERM needed)');
      if (a.employer === 'Yes') routes.push(a.degree === "Master's or higher" || a.degree.startsWith("Bachelor's plus") ? 'EB-2 advanced degree (usually with PERM labor certification)' : 'EB-3 skilled worker or professional (with PERM labor certification)');
      if (!routes.length) routes.push('Most employment green cards need a U.S. employer, or strong evidence of extraordinary ability or national interest.');
      return { routes, check: ['Waiting times depend on your country of birth and category. Check the Visa Bulletin.'] };
    },
  },
];

export default function UsaAssessment() {
  const [active, setActive] = useState(assessments[0].id);
  const [answers, setAnswers] = useState<Record<string, Record<string, string>>>({});
  const [show, setShow] = useState<Record<string, boolean>>({});
  const A = assessments.find((x) => x.id === active)!;
  const ans = answers[active] || {};
  const complete = A.questions.every((q) => ans[q.id]);
  const res = complete ? A.evaluate(ans) : null;

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-line">The United States <strong className="text-navy">does not have a general immigration points system</strong>. These assessments do not give a score. They show routes that may be worth discussing.</div>
      <div role="tablist" aria-label="Choose an assessment" className="flex flex-wrap gap-2">
        {assessments.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === active} onClick={() => setActive(x.id)} className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${x.id === active ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line hover:ring-navy'}`}>{x.title}</button>
        ))}
      </div>
      <div className="card p-6">
        <h2 className="font-display text-2xl font-bold uppercase text-navy">{A.title} assessment</h2>
        <p className="mt-1 text-muted">{A.intro}</p>
        <div className="mt-5 grid gap-5">
          {A.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="mb-2 font-semibold text-ink">{q.text}</legend>
              <div className="flex flex-wrap gap-2">
                {q.options.map((o) => (
                  <button key={o} type="button" aria-pressed={ans[q.id] === o} onClick={() => setAnswers((s) => ({ ...s, [active]: { ...(s[active] || {}), [q.id]: o } }))}
                    className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${ans[q.id] === o ? 'border-navy bg-navy text-white' : 'border-line bg-mist text-ink hover:border-navy'}`}>{o}</button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <button type="button" disabled={!complete} onClick={() => setShow((s) => ({ ...s, [active]: true }))} className="btn btn-red mt-6">See Possible Pathways</button>
        {!complete && <p className="mt-2 text-xs text-muted">Answer all questions to continue.</p>}
      </div>
      {res && show[active] && (
        <div className="card overflow-hidden" aria-live="polite">
          <div className="bg-navy px-6 py-5 text-white"><p className="font-display text-2xl font-bold uppercase">Possible pathways to discuss</p></div>
          <div className="grid gap-4 p-6">
            <ul className="grid gap-3">{res.routes.map((r) => <li key={r} className="flex gap-3 rounded-xl bg-mist p-4"><Icon name="compass" className="mt-0.5 h-5 w-5 shrink-0 text-red" /><span className="font-semibold text-navy">{r}</span></li>)}</ul>
            {res.check.length > 0 && <ul className="grid list-disc gap-1 rounded-xl bg-[#fff6e8] p-4 pl-8 text-sm text-ink ring-1 ring-[#f1d6a6]">{res.check.map((c) => <li key={c}>{c}</li>)}</ul>}
            <p className="text-sm text-muted">This is a preliminary guide, not a determination of eligibility. Requirements are set by the U.S. Department of State and USCIS.</p>
            <div className="flex flex-wrap gap-3">
              <a href={A.official.href} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">{A.official.label} <Icon name="external" className="h-4 w-4" /></a>
              <Link href="/appointment?country=United%20States" className="btn btn-red btn-sm">Book a Consultation</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
