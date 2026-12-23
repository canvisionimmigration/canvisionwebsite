import type { RuleMeta, Section } from './types';

// ------------------------------------------------------------
// Germany – Opportunity Card (Chancenkarte) points system
// 6 points needed, plus basic requirements.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'germany-opportunity-card',
  title: 'Germany Opportunity Card (Chancenkarte)',
  version: 'Points system under §20a Residence Act (Skilled Immigration Act)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'Make it in Germany – Skilled Immigration Act', href: 'https://www.make-it-in-germany.com/en/visa-residence/skilled-immigration-act' },
    { label: 'Make it in Germany – Opportunity Card at a glance (PDF)', href: 'https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Chancenkarte_zur_Jobsuche_EN.pdf' },
  ],
  notes: [
    'If your qualification is fully recognised in Germany, you can get the card without points.',
    'Basic requirements: a state-recognised degree or vocational qualification (at least 2 years of training), and German at A1 or English at B2.',
    'You must show you can support yourself, for example with a blocked account. The official 2026 figure is €1,091 per month.',
  ],
};

export type DeInput = {
  qualification: boolean;
  basicLanguage: boolean; // German A1 or English B2
  partialRecognition: boolean;
  shortageOccupation: boolean;
  experience: 'none' | '2in5' | '5in7';
  german: 'none' | 'a1a2' | 'b1' | 'b2';
  englishC1: boolean;
  age: number;
  previousStay: boolean;
  partnerEligible: boolean;
};

export function calculateDe(i: DeInput) {
  const lines = [
    { label: 'Partial recognition of your qualification', points: i.partialRecognition ? 4 : 0, max: 4 },
    { label: 'Work experience in your field', points: i.experience === '5in7' ? 3 : i.experience === '2in5' ? 2 : 0, max: 3 },
    { label: 'Qualification in a shortage occupation', points: i.shortageOccupation ? 1 : 0, max: 1 },
    { label: 'German language', points: i.german === 'b2' ? 3 : i.german === 'b1' ? 2 : i.german === 'a1a2' ? 1 : 0, max: 3 },
    { label: 'English C1 or higher', points: i.englishC1 ? 1 : 0, max: 1 },
    { label: `Age (${i.age})`, points: i.age < 35 ? 2 : i.age <= 40 ? 1 : 0, max: 2 },
    { label: 'Previous stay in Germany (6+ months in last 5 years)', points: i.previousStay ? 1 : 0, max: 1 },
    { label: 'Spouse or partner also eligible and applying', points: i.partnerEligible ? 1 : 0, max: 1 },
  ];
  const total = lines.reduce((a, l) => a + l.points, 0);
  const issues: string[] = [];
  if (!i.qualification) issues.push('You need a state-recognised degree or a vocational qualification with at least 2 years of training.');
  if (!i.basicLanguage) issues.push('You need German at level A1 or English at level B2.');
  const sections: Section[] = [{ title: 'Opportunity Card points', lines, subtotal: total, max: 14 }];
  return { total, sections, passMark: 6, passes: total >= 6 && issues.length === 0, issues };
}
