import type { RuleMeta } from './types';

// ------------------------------------------------------------
// Language test → CLB / NCLC conversion (IRCC equivalency charts)
// Each table row: [CLB level, minimum score]. Scores at or above the
// minimum earn that level. Order: highest level first.
// ------------------------------------------------------------

export const meta: RuleMeta = {
  id: 'clb',
  title: 'IRCC language test equivalency charts',
  version: 'IRCC charts as published (TEF Canada chart for tests taken after 10 Dec 2023)',
  lastVerified: '2026-11-05',
  sources: [
    { label: 'IRCC – Language test equivalency charts', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/standard-requirements/language-requirements/test-equivalency-charts.html' },
  ],
  notes: [
    'Each skill is converted separately. CLB levels are never averaged.',
    'IELTS Academic is not accepted for Canadian economic immigration. Use IELTS General Training.',
    'French results are expressed as NCLC (Niveaux de compétence linguistique canadiens), the French equivalent of CLB.',
  ],
};

export type Skill = 'listening' | 'reading' | 'writing' | 'speaking';
export const skills: Skill[] = ['listening', 'reading', 'writing', 'speaking'];
export const skillLabel: Record<Skill, string> = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };

type Table = Record<Skill, [number, number][]>;

export type TestId = 'ielts' | 'pte' | 'celpip' | 'tef' | 'tcf';

export const tests: Record<TestId, { name: string; language: 'English' | 'French'; scale: Record<Skill, { min: number; max: number; step: number }>; table?: Table; note?: string }> = {
  ielts: {
    name: 'IELTS General Training',
    language: 'English',
    scale: { listening: { min: 0, max: 9, step: 0.5 }, reading: { min: 0, max: 9, step: 0.5 }, writing: { min: 0, max: 9, step: 0.5 }, speaking: { min: 0, max: 9, step: 0.5 } },
    table: {
      listening: [[10, 8.5], [9, 8.0], [8, 7.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.5]],
      reading: [[10, 8.0], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.0], [5, 4.0], [4, 3.5]],
      writing: [[10, 7.5], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.0]],
      speaking: [[10, 7.5], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.0]],
    },
  },
  pte: {
    name: 'PTE Core',
    language: 'English',
    note: 'PTE Core only. PTE Academic is not accepted for Canadian economic immigration.',
    scale: { listening: { min: 10, max: 90, step: 1 }, reading: { min: 10, max: 90, step: 1 }, writing: { min: 10, max: 90, step: 1 }, speaking: { min: 10, max: 90, step: 1 } },
    table: {
      listening: [[10, 89], [9, 82], [8, 71], [7, 60], [6, 50], [5, 39], [4, 28]],
      reading: [[10, 88], [9, 78], [8, 69], [7, 60], [6, 51], [5, 42], [4, 33]],
      writing: [[10, 90], [9, 88], [8, 79], [7, 69], [6, 60], [5, 51], [4, 41]],
      speaking: [[10, 89], [9, 84], [8, 76], [7, 68], [6, 59], [5, 51], [4, 42]],
    },
  },
  celpip: {
    name: 'CELPIP-General',
    language: 'English',
    note: 'CELPIP-General levels are equal to CLB levels (level 10–12 = CLB 10).',
    scale: { listening: { min: 1, max: 12, step: 1 }, reading: { min: 1, max: 12, step: 1 }, writing: { min: 1, max: 12, step: 1 }, speaking: { min: 1, max: 12, step: 1 } },
  },
  tef: {
    name: 'TEF Canada',
    language: 'French',
    note: 'Chart for tests taken after 10 December 2023 (scores out of 699). For your Express Entry profile, IRCC asks you to enter the "Équivalence ancien score" values shown on your result.',
    scale: { listening: { min: 0, max: 699, step: 1 }, reading: { min: 0, max: 699, step: 1 }, writing: { min: 0, max: 699, step: 1 }, speaking: { min: 0, max: 699, step: 1 } },
    table: {
      listening: [[10, 546], [9, 503], [8, 462], [7, 434], [6, 393], [5, 352], [4, 306]],
      reading: [[10, 546], [9, 503], [8, 462], [7, 434], [6, 393], [5, 352], [4, 306]],
      writing: [[10, 558], [9, 512], [8, 472], [7, 428], [6, 379], [5, 330], [4, 268]],
      speaking: [[10, 556], [9, 518], [8, 494], [7, 456], [6, 422], [5, 387], [4, 328]],
    },
  },
  tcf: {
    name: 'TCF Canada',
    language: 'French',
    note: 'Listening and reading are scored out of 699; writing and speaking out of 20.',
    scale: { listening: { min: 0, max: 699, step: 1 }, reading: { min: 0, max: 699, step: 1 }, writing: { min: 0, max: 20, step: 1 }, speaking: { min: 0, max: 20, step: 1 } },
    table: {
      listening: [[10, 549], [9, 523], [8, 503], [7, 458], [6, 398], [5, 369], [4, 331]],
      reading: [[10, 549], [9, 524], [8, 499], [7, 453], [6, 406], [5, 375], [4, 342]],
      writing: [[10, 16], [9, 14], [8, 12], [7, 10], [6, 7], [5, 6], [4, 4]],
      speaking: [[10, 16], [9, 14], [8, 12], [7, 10], [6, 7], [5, 6], [4, 4]],
    },
  },
};

/** Returns the CLB/NCLC level (0 means below level 4). */
export function toClb(test: TestId, skill: Skill, score: number): number {
  if (!Number.isFinite(score)) return 0;
  if (test === 'celpip') return Math.max(0, Math.min(10, Math.floor(score)));
  const table = tests[test].table![skill];
  for (const [level, min] of table) if (score >= min) return level;
  return 0;
}

export function convertAll(test: TestId, scores: Record<Skill, number>) {
  return Object.fromEntries(skills.map((s) => [s, toClb(test, s, scores[s])])) as Record<Skill, number>;
}

export const clbLabel = (n: number, french = false) => (n >= 4 ? `${french ? 'NCLC' : 'CLB'} ${n}` : `Below ${french ? 'NCLC' : 'CLB'} 4`);
