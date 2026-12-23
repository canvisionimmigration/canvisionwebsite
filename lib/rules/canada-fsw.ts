import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// Canada – Federal Skilled Worker Program selection grid (out of 100)
// Pass mark: 67. This is an eligibility test, separate from CRS ranking.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'canada-fsw',
  title: 'Federal Skilled Worker six selection factors',
  version: 'FSW selection grid (page updated 3 November 2026)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'IRCC – Six selection factors (FSW)', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html' },
  ],
  notes: [
    'You need at least CLB 7 in all four abilities of your first official language to be eligible.',
    'Meeting 67 points only means you may be eligible to enter the Express Entry pool. It is not an invitation to apply. Profiles are then ranked by CRS score.',
    'From 3 November 2026, an LMIA is no longer required for a qualifying job offer (officers still check that the offer is genuine).',
    'You also need at least 1 year of continuous skilled work (TEER 0–3) in the last 10 years and enough settlement funds unless exempt.',
  ],
};

export type FswEducation = 'secondary' | 'one-year' | 'two-year' | 'bachelor' | 'two-or-more' | 'masters' | 'phd';
export const fswEducationOptions: { value: FswEducation; label: string; points: number }[] = [
  { value: 'secondary', label: 'Secondary school diploma', points: 5 },
  { value: 'one-year', label: 'One-year post-secondary credential', points: 15 },
  { value: 'two-year', label: 'Two-year post-secondary credential', points: 19 },
  { value: 'bachelor', label: "Bachelor's degree or 3+ year credential", points: 21 },
  { value: 'two-or-more', label: 'Two or more credentials (one is 3+ years)', points: 22 },
  { value: 'masters', label: "Master's or professional degree", points: 23 },
  { value: 'phd', label: 'Doctoral degree (PhD)', points: 25 },
];

export type FswInput = {
  firstLang: [number, number, number, number];
  secondLangAll5: boolean;
  education: FswEducation;
  workYears: number;
  age: number;
  arrangedEmployment: boolean;
  adaptability: {
    spouseLang: boolean; ownStudy: boolean; spouseStudy: boolean; ownWork: boolean; spouseWork: boolean; relative: boolean;
  };
};

const perAbility = (c: number) => (c >= 9 ? 6 : c === 8 ? 5 : c === 7 ? 4 : 0);
export function fswAge(age: number) {
  if (age < 18) return 0;
  if (age <= 35) return 12;
  if (age >= 47) return 0;
  return 12 - (age - 35);
}
const workPts = (y: number) => (y >= 6 ? 15 : y >= 4 ? 13 : y >= 2 ? 11 : y >= 1 ? 9 : 0);

export function calculateFsw(i: FswInput) {
  const langEligible = Math.min(...i.firstLang) >= 7;
  const lang = Math.min(24, i.firstLang.reduce((a, c) => a + perAbility(c), 0)) + (i.secondLangAll5 ? 4 : 0);
  const edu = fswEducationOptions.find((e) => e.value === i.education)?.points ?? 0;
  const work = workPts(i.workYears);
  const age = fswAge(i.age);
  const ae = i.arrangedEmployment ? 10 : 0;
  const a = i.adaptability;
  const adaptRaw = (a.spouseLang ? 5 : 0) + (a.ownStudy ? 5 : 0) + (a.spouseStudy ? 5 : 0) + (a.ownWork ? 10 : 0) + (a.spouseWork ? 5 : 0) + (i.arrangedEmployment ? 5 : 0) + (a.relative ? 5 : 0);
  const adapt = Math.min(10, adaptRaw);
  const sections: Section[] = [
    { title: 'Selection factors', max: 100, subtotal: 0, lines: [
      { label: 'Language skills', points: lang, max: 28 },
      { label: 'Education', points: edu, max: 25 },
      { label: 'Skilled work experience', points: work, max: 15 },
      { label: `Age (${i.age})`, points: age, max: 12 },
      { label: 'Arranged employment in Canada', points: ae, max: 10 },
      { label: 'Adaptability', points: adapt, max: 10, note: adaptRaw > 10 ? `${adaptRaw} earned, capped at 10` : undefined },
    ] },
  ];
  const total = sections[0].lines.reduce((s, l) => s + l.points, 0);
  sections[0].subtotal = total;
  const issues: string[] = [];
  if (!langEligible) issues.push('Your first official language must be at least CLB 7 in all four abilities.');
  if (i.workYears < 1) issues.push('You need at least 1 year of continuous skilled work experience.');
  const improve: string[] = [];
  if (Math.min(...i.firstLang) < 9) improve.push('Raising each language ability to CLB 9 gives up to 6 points per ability.');
  if (!i.secondLangAll5) improve.push('CLB/NCLC 5 in all abilities of your second official language adds 4 points.');
  if (adapt < 10) improve.push('Adaptability points are available for study or work in Canada, a relative in Canada, or your spouse’s language level.');
  return { total, sections, max: 100, passMark: 67, passes: total >= 67 && langEligible && i.workYears >= 1, issues, improve };
}
