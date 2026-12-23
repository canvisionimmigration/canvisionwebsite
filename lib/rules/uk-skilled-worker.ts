import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// UK – Skilled Worker visa points (70 needed: 50 mandatory + 20 tradeable)
// Thresholds for applicants without earlier Skilled Worker permission
// (options A–E in Home Office guidance).
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'uk-skilled-worker',
  title: 'UK Skilled Worker points',
  version: 'Skilled Worker rules: RQF 6 skill level (from 22 July 2025), B2 English (from 8 January 2026), £41,700 general threshold',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'GOV.UK – Skilled Worker: when you can be paid less', href: 'https://www.gov.uk/skilled-worker-visa/when-you-can-be-paid-less' },
    { label: 'GOV.UK – Skilled Worker: knowledge of English', href: 'https://www.gov.uk/skilled-worker-visa/knowledge-of-english' },
    { label: 'GOV.UK – Skilled Worker caseworker guidance', href: 'https://www.gov.uk/government/publications/skilled-worker-visa-caseworker-guidance' },
  ],
  notes: [
    'Each occupation has its own "going rate". Check the going rate for your occupation code in Appendix Skilled Occupations.',
    'Different thresholds apply to Health and Care workers, listed education jobs, and people who held Skilled Worker permission before 4 April 2024.',
    'Applicants extending a visa first granted at B1 English may still use B1.',
  ],
};

export type UkInput = {
  sponsor: boolean;
  skill: 'rqf6' | 'isl' | 'tsl' | 'transitional' | 'below';
  english: boolean; // meets B2 or exempt
  salary: number;
  goingRate: number;
  route: 'standard' | 'isl' | 'new-entrant' | 'phd' | 'stem-phd';
};

export const skillOptions = [
  { value: 'rqf6', label: 'Graduate-level occupation (RQF 6 or above)' },
  { value: 'isl', label: 'Occupation on the Immigration Salary List' },
  { value: 'tsl', label: 'Occupation on the Temporary Shortage List' },
  { value: 'transitional', label: 'RQF 3–5 occupation, already on this route before 22 July 2025' },
  { value: 'below', label: 'None of these / not sure' },
] as const;

export const routeOptions = [
  { value: 'standard', label: 'Standard salary rules', min: 41700, pct: 1 },
  { value: 'isl', label: 'Job on the Immigration Salary List', min: 33400, pct: 1 },
  { value: 'new-entrant', label: 'New entrant (under 26, student, recent graduate or in professional training)', min: 33400, pct: 0.7 },
  { value: 'phd', label: 'Relevant PhD (non-STEM)', min: 37500, pct: 0.9 },
  { value: 'stem-phd', label: 'Relevant STEM PhD', min: 33400, pct: 0.8 },
] as const;

export function calculateUk(i: UkInput) {
  const r = routeOptions.find((o) => o.value === i.route)!;
  const requiredSalary = Math.max(r.min, Math.ceil(i.goingRate * r.pct));
  const salaryOk = i.goingRate > 0 && i.salary >= requiredSalary && (i.route !== 'isl' || i.skill === 'isl');
  const lines = [
    { label: 'Job offer from a licensed sponsor (Certificate of Sponsorship)', points: i.sponsor ? 20 : 0, max: 20 },
    { label: 'Job at the required skill level', points: i.skill !== 'below' ? 20 : 0, max: 20 },
    { label: 'English at B2 (or exempt)', points: i.english ? 10 : 0, max: 10 },
    { label: `Salary (needs at least £${requiredSalary.toLocaleString('en-GB')})`, points: salaryOk ? 20 : 0, max: 20, note: `Higher of £${r.min.toLocaleString('en-GB')} or ${Math.round(r.pct * 100)}% of the going rate` },
  ];
  const total = lines.reduce((a, l) => a + l.points, 0);
  const issues: string[] = [];
  if (!i.sponsor) issues.push('You need a job offer from an employer with a Home Office sponsor licence.');
  if (i.skill === 'below') issues.push('Most new applicants need a graduate-level (RQF 6) job, or one on the Immigration Salary List or Temporary Shortage List.');
  if (!i.english) issues.push('New applicants need English at B2 level unless exempt.');
  if (i.route === 'isl' && i.skill !== 'isl') issues.push('The Immigration Salary List rate applies only if your occupation is on that list.');
  if (!salaryOk) issues.push(`Your salary is below the £${requiredSalary.toLocaleString('en-GB')} required for the option you chose.`);
  if (!i.goingRate) issues.push('Enter the going rate for your occupation to check the salary properly.');
  const sections: Section[] = [{ title: 'Skilled Worker points', lines, subtotal: total, max: 70 }];
  return { total, sections, passMark: 70, passes: total >= 70 && !!i.goingRate, issues, requiredSalary };
}
