import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// Australia – Skilled migration points test (subclasses 189, 190, 491)
// Pass mark 65. The Government has announced a future reform, but as of
// the verification date no new points values or start date had been published.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'australia-points',
  title: 'Australian skilled migration points test',
  version: 'Points table for subclasses 189, 190 and 491 (current table; reform announced but not yet in force)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'Home Affairs – Points table (subclass 189)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-table' },
    { label: 'Home Affairs – Points table (subclass 190)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-nominated-190/points-table' },
    { label: 'Home Affairs – Points table (subclass 491)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491/points-table' },
    { label: 'Home Affairs – Official points calculator', href: 'https://immi.homeaffairs.gov.au/help-support/tools/points-calculator' },
  ],
  notes: [
    '65 points is the minimum to lodge an Expression of Interest. Invitations often need higher scores, depending on occupation.',
    'You also need an occupation on the relevant skilled occupation list, a positive skills assessment, and at least Competent English.',
    'Applicants must be under 45 at the time of invitation.',
    'The Australian Government has announced a reform of the points test. Check Home Affairs for the latest table before relying on a score.',
  ],
};

export type Subclass = '189' | '190' | '491';
export type AuInput = {
  subclass: Subclass;
  age: number;
  english: 'competent' | 'proficient' | 'superior';
  overseasYears: number;
  australianYears: number;
  education: 'none' | 'diploma' | 'recognised' | 'bachelor' | 'doctorate';
  specialist: boolean;
  australianStudy: boolean;
  professionalYear: boolean;
  ccl: boolean;
  regionalStudy: boolean;
  partner: 'single-or-citizen' | 'skilled' | 'english-only' | 'none';
};

export const auEducationOptions = [
  { value: 'none', label: 'No qualification recognised for points', points: 0 },
  { value: 'diploma', label: 'Australian diploma or trade qualification', points: 10 },
  { value: 'recognised', label: 'Award or qualification recognised by your assessing authority', points: 10 },
  { value: 'bachelor', label: "Bachelor's or Master's degree", points: 15 },
  { value: 'doctorate', label: 'Doctorate', points: 20 },
] as const;

export const partnerOptions = [
  { value: 'single-or-citizen', label: 'Single, or partner is an Australian citizen or permanent resident', points: 10 },
  { value: 'skilled', label: 'Partner is under 45, has Competent English and a positive skills assessment', points: 10 },
  { value: 'english-only', label: 'Partner has Competent English only', points: 5 },
  { value: 'none', label: 'Partner does not meet the above', points: 0 },
] as const;

export const auAge = (a: number) => (a < 18 || a >= 45 ? 0 : a <= 24 ? 25 : a <= 32 ? 30 : a <= 39 ? 25 : 15);
const overseas = (y: number) => (y >= 8 ? 15 : y >= 5 ? 10 : y >= 3 ? 5 : 0);
const aus = (y: number) => (y >= 8 ? 20 : y >= 5 ? 15 : y >= 3 ? 10 : y >= 1 ? 5 : 0);

export function calculateAu(i: AuInput) {
  const employment = Math.min(20, overseas(i.overseasYears) + aus(i.australianYears));
  const lines = [
    { label: `Age (${i.age})`, points: auAge(i.age), max: 30 },
    { label: 'English language', points: i.english === 'superior' ? 20 : i.english === 'proficient' ? 10 : 0, max: 20 },
    { label: 'Skilled employment (overseas + Australia, max 20)', points: employment, max: 20, note: `${overseas(i.overseasYears)} overseas + ${aus(i.australianYears)} Australia` },
    { label: 'Educational qualifications', points: auEducationOptions.find((e) => e.value === i.education)!.points, max: 20 },
    { label: 'Specialist education (Australian STEM Masters by research or Doctorate)', points: i.specialist ? 10 : 0, max: 10 },
    { label: 'Australian study requirement', points: i.australianStudy ? 5 : 0, max: 5 },
    { label: 'Professional Year in Australia', points: i.professionalYear ? 5 : 0, max: 5 },
    { label: 'Credentialled community language (NAATI CCL)', points: i.ccl ? 5 : 0, max: 5 },
    { label: 'Study in regional Australia', points: i.regionalStudy ? 5 : 0, max: 5 },
    { label: 'Partner skills', points: partnerOptions.find((p) => p.value === i.partner)!.points, max: 10 },
    { label: i.subclass === '190' ? 'State or territory nomination (subclass 190)' : i.subclass === '491' ? 'Regional nomination or family sponsorship (subclass 491)' : 'Nomination (not applicable to subclass 189)', points: i.subclass === '190' ? 5 : i.subclass === '491' ? 15 : 0, max: i.subclass === '491' ? 15 : i.subclass === '190' ? 5 : 0 },
  ];
  const total = lines.reduce((a, l) => a + l.points, 0);
  const sections: Section[] = [{ title: `Points for subclass ${i.subclass}`, lines, subtotal: total, max: 0 }];
  const issues: string[] = [];
  if (i.age < 18 || i.age >= 45) issues.push('Applicants must be aged 18 to 44 when invited. You are not eligible at this age.');
  return { total, sections, passMark: 65, passes: total >= 65 && issues.length === 0, issues };
}
