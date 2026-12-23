import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// New Zealand – Skilled Migrant Category (SMC) Resident Visa, points pathway
// 6 points needed. Points come from ONE category (qualification,
// occupational registration OR income), plus up to 3 points for
// skilled work in New Zealand.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'nz-smc',
  title: 'Skilled Migrant Category – skilled resident points',
  version: 'SMC 6-point system (current Immigration New Zealand instructions)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'Immigration New Zealand – Skilled Migrant Category Resident Visa', href: 'https://www.immigration.govt.nz/visas/skilled-migrant-category-resident-visa/' },
    { label: 'Immigration New Zealand – SMC wage threshold', href: 'https://www.immigration.govt.nz/live/resident-visas-to-live-in-new-zealand/skilled-residence-pathways-in-new-zealand/skilled-migrant-category-pathway-to-residence/pay-rates-for-the-skilled-migrant-category-resident-visa/' },
  ],
  notes: [
    'You cannot add qualification, registration and income points together. Only your best single category counts, plus NZ skilled work points.',
    'You also need a skilled job or job offer with an accredited employer (30+ hours a week), pay at or above the SMC wage threshold, English, health and character requirements, and to be 55 or younger.',
    'Two other routes exist that do not use points: the Skilled Work Experience pathway and the Trades and Technician pathway.',
    'The SMC wage threshold changes. At verification, 3× the threshold was NZD $105.00 per hour.',
  ],
};

export type NzInput = {
  qualification: 'none' | 'intl-bachelor' | 'intl-honours' | 'intl-masters' | 'nz-bachelor' | 'nz-honours' | 'nz-masters' | 'nz-masters-30wk' | 'doctorate';
  registration: 'none' | '2' | '4' | '5' | '6';
  income: 'none' | '1.5' | '2' | '3';
  nzWorkYears: 0 | 1 | 1.5 | 2;
  age: number;
  hasJobOffer: boolean;
};

export const qualOptions = [
  { value: 'none', label: 'No eligible qualification (or level 7 non-degree)', points: 0 },
  { value: 'intl-bachelor', label: "Bachelor's degree (level 7) – overseas", points: 4 },
  { value: 'intl-honours', label: 'Honours / postgraduate diploma (level 8) – overseas', points: 4 },
  { value: 'intl-masters', label: "Master's degree (level 9) – overseas", points: 5 },
  { value: 'nz-bachelor', label: "Bachelor's degree (level 7) – New Zealand", points: 5 },
  { value: 'nz-honours', label: 'Honours / postgraduate diploma (level 8) – New Zealand', points: 5 },
  { value: 'nz-masters', label: "Master's degree (level 9) – New Zealand", points: 5 },
  { value: 'nz-masters-30wk', label: "Master's (level 9) in NZ, 30+ weeks full-time, with a bachelor's", points: 6 },
  { value: 'doctorate', label: 'Doctoral degree (level 10) – NZ or overseas', points: 6 },
] as const;
export const regOptions = [
  { value: 'none', label: 'No NZ occupational registration', points: 0 },
  { value: '2', label: 'Registration needing 2 years of training or experience', points: 3 },
  { value: '4', label: 'Registration needing 4 years', points: 4 },
  { value: '5', label: 'Registration needing 5 years', points: 5 },
  { value: '6', label: 'Registration needing 6 years', points: 6 },
] as const;
export const incomeOptions = [
  { value: 'none', label: 'Below 1.5× the SMC wage threshold', points: 0 },
  { value: '1.5', label: 'At least 1.5× the SMC wage threshold', points: 3 },
  { value: '2', label: 'At least 2× the SMC wage threshold', points: 4 },
  { value: '3', label: 'At least 3× the SMC wage threshold', points: 6 },
] as const;
const nzWork = (y: number) => (y >= 2 ? 3 : y >= 1.5 ? 2 : y >= 1 ? 1 : 0);

export function calculateNz(i: NzInput) {
  const q = qualOptions.find((o) => o.value === i.qualification)!.points;
  const r = regOptions.find((o) => o.value === i.registration)!.points;
  const inc = incomeOptions.find((o) => o.value === i.income)!.points;
  const best = Math.max(q, r, inc);
  const bestName = best === 0 ? 'none' : best === q ? 'qualification' : best === r ? 'occupational registration' : 'income';
  const work = best > 0 ? nzWork(i.nzWorkYears) : 0;
  const total = Math.min(6, best + work);
  const lines = [
    { label: 'Qualification points', points: q, note: bestName === 'qualification' ? 'Counted' : 'Not counted' },
    { label: 'Occupational registration points', points: r, note: bestName === 'occupational registration' ? 'Counted' : 'Not counted' },
    { label: 'Income points', points: inc, note: bestName === 'income' ? 'Counted' : 'Not counted' },
    { label: 'Skilled work in New Zealand (max 3)', points: work, note: best === 0 ? 'Only adds to a skill category' : undefined },
  ];
  const sections: Section[] = [{ title: 'Skilled resident points', lines, subtotal: total, max: 6 }];
  const issues: string[] = [];
  if (i.age > 55) issues.push('You must be 55 or younger when you apply.');
  if (!i.hasJobOffer) issues.push('You need a skilled job or job offer with an accredited New Zealand employer.');
  return { total, best: bestName, sections, passMark: 6, passes: total >= 6 && issues.length === 0, issues };
}
