import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// Canada Express Entry – Comprehensive Ranking System (CRS)
// Grid as published by IRCC, including the Labour Market Integration
// factor that took effect on 3 November 2026.
// Edit the tables below if IRCC changes the grid.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'canada-crs',
  title: 'Express Entry Comprehensive Ranking System',
  version: 'CRS grid with Labour Market Integration factor (effective 3 November 2026)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'IRCC – CRS criteria (grid)', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/criteria-comprehensive-ranking-system/grid.htm' },
    { label: 'IRCC – Changes to Express Entry for high-wage occupations', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/10/changes-to-express-entry-for-high-wage-occupations.html' },
  ],
  notes: [
    'Canadian work experience points and high-wage job offer points are not combined. You receive whichever gives more points.',
    'High-wage occupation points need at least 1 year of eligible Canadian work in TEER 0–3, generally within the last 10 years. Which occupations count, and the median wage, are set by IRCC.',
    'A CRS score does not guarantee an Invitation to Apply. Cut-off scores change with every draw.',
  ],
};

export type Education = 'none' | 'secondary' | 'one-year' | 'two-year' | 'bachelor' | 'two-or-more' | 'masters' | 'phd';
export const educationOptions: { value: Education; label: string }[] = [
  { value: 'none', label: 'Less than secondary school' },
  { value: 'secondary', label: 'Secondary school (high school) diploma' },
  { value: 'one-year', label: 'One-year post-secondary program' },
  { value: 'two-year', label: 'Two-year post-secondary program' },
  { value: 'bachelor', label: "Bachelor's degree or 3+ year program" },
  { value: 'two-or-more', label: 'Two or more credentials (one is 3+ years)' },
  { value: 'masters', label: "Master's or professional degree" },
  { value: 'phd', label: 'Doctoral degree (PhD)' },
];

export type WageTier = 'none' | '1.3' | '1.5' | '2';
export const wageTierOptions: { value: WageTier; label: string }[] = [
  { value: 'none', label: 'Not in a high-wage occupation' },
  { value: '1.3', label: 'High-wage occupation, at least 1.3× median wage' },
  { value: '1.5', label: 'High-wage occupation, at least 1.5× median wage' },
  { value: '2', label: 'High-wage occupation, at least 2× median wage' },
];

export type CrsInput = {
  age: number;
  withSpouse: boolean; // spouse/partner coming to Canada and not a Canadian citizen/PR
  education: Education;
  canadianEducation: 'none' | 'one-two' | 'three-plus';
  firstLang: [number, number, number, number]; // CLB per ability (L, R, W, S) in first official language
  secondLang: [number, number, number, number] | null; // CLB/NCLC in second official language
  firstLangIsFrench: boolean;
  canadianWorkYears: number; // 0–5+
  highWageWork: WageTier; // 12+ months Canadian work in a high-wage occupation
  jobOffer: WageTier; // qualifying high-wage job offer
  foreignWorkYears: number; // 0, 1-2 (enter 1 or 2), 3+
  certificateOfQualification: boolean;
  provincialNomination: boolean;
  sibling: boolean;
  spouse?: { education: Education; lang: [number, number, number, number]; canadianWorkYears: number };
};

const ageTable: Record<number, [number, number]> = {
  18: [90, 99], 19: [95, 105], 30: [95, 105], 31: [90, 99], 32: [85, 94], 33: [80, 88], 34: [75, 83], 35: [70, 77],
  36: [65, 72], 37: [60, 66], 38: [55, 61], 39: [50, 55], 40: [45, 50], 41: [35, 39], 42: [25, 28], 43: [15, 17], 44: [5, 6],
};
export function agePoints(age: number, withSpouse: boolean) {
  if (age < 18 || age >= 45) return 0;
  if (age >= 20 && age <= 29) return withSpouse ? 100 : 110;
  const row = ageTable[age];
  return row ? row[withSpouse ? 0 : 1] : 0;
}

const eduTable: Record<Education, [number, number]> = {
  none: [0, 0], secondary: [28, 30], 'one-year': [84, 90], 'two-year': [91, 98], bachelor: [112, 120], 'two-or-more': [119, 128], masters: [126, 135], phd: [140, 150],
};

function firstLangPerAbility(clb: number, withSpouse: boolean) {
  if (clb >= 10) return withSpouse ? 32 : 34;
  if (clb === 9) return withSpouse ? 29 : 31;
  if (clb === 8) return withSpouse ? 22 : 23;
  if (clb === 7) return withSpouse ? 16 : 17;
  if (clb === 6) return withSpouse ? 8 : 9;
  if (clb >= 4) return 6;
  return 0;
}
function secondLangPerAbility(clb: number) {
  if (clb >= 9) return 6;
  if (clb >= 7) return 3;
  if (clb >= 5) return 1;
  return 0;
}
function canadianWorkPoints(years: number, withSpouse: boolean) {
  const y = Math.min(5, Math.floor(years));
  const t = withSpouse ? [0, 35, 46, 56, 63, 70] : [0, 40, 53, 64, 72, 80];
  return t[Math.max(0, y)];
}
const highWageWorkPts: Record<WageTier, number> = { none: 0, '1.3': 20, '1.5': 40, '2': 70 };
const jobOfferPts: Record<WageTier, number> = { none: 0, '1.3': 50, '1.5': 70, '2': 100 };

const spouseEdu: Record<Education, number> = { none: 0, secondary: 2, 'one-year': 6, 'two-year': 7, bachelor: 8, 'two-or-more': 9, masters: 10, phd: 10 };
const spouseLang = (c: number) => (c >= 9 ? 5 : c >= 7 ? 3 : c >= 5 ? 1 : 0);
const spouseWork = (y: number) => [0, 5, 7, 8, 9, 10][Math.max(0, Math.min(5, Math.floor(y)))];

export function calculateCrs(i: CrsInput) {
  const sp = i.withSpouse;
  const sections: Section[] = [];

  // ---- A. Core / human capital
  const langLines = (['Listening', 'Reading', 'Writing', 'Speaking'] as const).map((l, k) => ({ label: `First language – ${l} (CLB ${i.firstLang[k] || '<4'})`, points: firstLangPerAbility(i.firstLang[k], sp) }));
  const second = i.secondLang ? Math.min(sp ? 22 : 24, i.secondLang.reduce((a, c) => a + secondLangPerAbility(c), 0)) : 0;
  const workBase = i.canadianWorkYears >= 1 ? canadianWorkPoints(i.canadianWorkYears, sp) : 0;
  const workHigh = i.canadianWorkYears >= 1 ? highWageWorkPts[i.highWageWork] : 0;
  const offer = jobOfferPts[i.jobOffer];
  const lmiFromWork = workBase + workHigh;
  const lmi = Math.min(sp ? 140 : 150, Math.max(lmiFromWork, offer));
  const lmiNote = offer > lmiFromWork ? 'Job offer points used (higher than Canadian work experience points)' : workHigh ? `${workBase} for work length + ${workHigh} for high-wage occupation` : undefined;
  const coreLines = [
    { label: `Age (${i.age})`, points: agePoints(i.age, sp), max: sp ? 100 : 110 },
    { label: 'Level of education', points: eduTable[i.education][sp ? 0 : 1], max: sp ? 140 : 150 },
    ...langLines,
    { label: 'Second official language', points: second, max: sp ? 22 : 24 },
    { label: 'Labour market integration (Canadian work or high-wage job offer)', points: lmi, max: sp ? 140 : 150, note: lmiNote },
  ];
  const core = coreLines.reduce((a, l) => a + l.points, 0);
  sections.push({ title: 'A. Core / human capital factors', lines: coreLines, subtotal: core, max: sp ? 530 : 570 });

  // ---- B. Spouse factors
  if (sp && i.spouse) {
    const s = i.spouse;
    const lines = [
      { label: 'Spouse – level of education', points: spouseEdu[s.education], max: 10 },
      { label: 'Spouse – first official language', points: s.lang.reduce((a, c) => a + spouseLang(c), 0), max: 20 },
      { label: 'Spouse – Canadian work experience', points: spouseWork(s.canadianWorkYears), max: 10 },
    ];
    sections.push({ title: 'B. Spouse or common-law partner factors', lines, subtotal: lines.reduce((a, l) => a + l.points, 0), max: 40 });
  }

  // ---- C. Skill transferability (max 100)
  const minClb = Math.min(...i.firstLang);
  const allNine = minClb >= 9;
  const allSeven = minClb >= 7;
  const eduCat = ['none', 'secondary'].includes(i.education) ? 0 : ['one-year', 'two-year', 'bachelor'].includes(i.education) ? 1 : 2;
  const eduLang = eduCat === 0 || !allSeven ? 0 : eduCat === 1 ? (allNine ? 25 : 13) : (allNine ? 50 : 25);
  const cw = Math.floor(i.canadianWorkYears);
  const eduWork = eduCat === 0 || cw < 1 ? 0 : eduCat === 1 ? (cw >= 2 ? 25 : 13) : (cw >= 2 ? 50 : 25);
  const fw = Math.floor(i.foreignWorkYears);
  const fwCat = fw >= 3 ? 2 : fw >= 1 ? 1 : 0;
  const fwLang = fwCat === 0 || !allSeven ? 0 : fwCat === 1 ? (allNine ? 25 : 13) : (allNine ? 50 : 25);
  const fwWork = fwCat === 0 || cw < 1 ? 0 : fwCat === 1 ? (cw >= 2 ? 25 : 13) : (cw >= 2 ? 50 : 25);
  const coq = !i.certificateOfQualification || minClb < 5 ? 0 : allSeven ? 50 : 25;
  const eduSub = Math.min(50, eduLang + eduWork);
  const fwSub = Math.min(50, fwLang + fwWork);
  const transLines = [
    { label: 'Education + official language', points: eduLang },
    { label: 'Education + Canadian work experience', points: eduWork },
    { label: 'Education subtotal (max 50)', points: 0, note: `${eduSub} counted` },
    { label: 'Foreign work experience + official language', points: fwLang },
    { label: 'Foreign work + Canadian work experience', points: fwWork },
    { label: 'Foreign work subtotal (max 50)', points: 0, note: `${fwSub} counted` },
    { label: 'Certificate of qualification (trades) + language', points: coq, max: 50 },
  ];
  const trans = Math.min(100, eduSub + fwSub + coq);
  sections.push({ title: 'C. Skill transferability factors', lines: transLines, subtotal: trans, max: 100 });

  // ---- D. Additional points (max 600)
  const french = i.firstLangIsFrench ? i.firstLang : i.secondLang;
  const english = i.firstLangIsFrench ? i.secondLang : i.firstLang;
  const frenchAll7 = !!french && Math.min(...french) >= 7;
  const englishAll5 = !!english && Math.min(...english) >= 5;
  const frenchPts = frenchAll7 ? (englishAll5 ? 50 : 25) : 0;
  const studyPts = i.canadianEducation === 'three-plus' ? 30 : i.canadianEducation === 'one-two' ? 15 : 0;
  const addLines = [
    { label: 'Provincial or territorial nomination', points: i.provincialNomination ? 600 : 0, max: 600 },
    { label: 'Post-secondary education in Canada', points: studyPts, max: 30 },
    { label: 'French-language skills', points: frenchPts, max: 50 },
    { label: 'Brother or sister in Canada', points: i.sibling ? 15 : 0, max: 15 },
  ];
  const add = Math.min(600, addLines.reduce((a, l) => a + l.points, 0));
  sections.push({ title: 'D. Additional points', lines: addLines, subtotal: add, max: 600 });

  const total = sections.reduce((a, s) => a + s.subtotal, 0);
  return { total, sections, max: 1200 };
}
