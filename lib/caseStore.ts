import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { caseStages } from './caseStages';
import type { CaseRecord } from './cases';

// Read/write access to cases for the staff case manager.
// Uses Supabase when configured (recommended, works on any hosting).
// Otherwise uses data/cases.json, which only works on hosting with a
// writable disk (a VPS or your own server, not Vercel or Cloudflare).

export type StaffCase = CaseRecord & { updated_by?: string };
const FILE = path.join(process.cwd(), 'data', 'cases.json');
const useSupabase = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);
const sb = (q: string, init: RequestInit = {}) => {
  const key = process.env.SUPABASE_SERVICE_KEY!;
  return fetch(`${process.env.SUPABASE_URL!.replace(/\/$/, '')}/rest/v1/cases${q}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=representation', ...(init.headers || {}) },
  });
};
const onWorkers = () => typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers';
const needSupabase = () => { if (onWorkers()) throw new Error('Cloudflare has no writable disk. Set SUPABASE_URL and SUPABASE_SERVICE_KEY to store cases.'); };
async function readFile(): Promise<StaffCase[]> {
  needSupabase();
  try { return JSON.parse(await fs.readFile(FILE, 'utf8')); } catch { return []; }
}
async function writeFile(list: StaffCase[]) {
  needSupabase();
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
}

export const storeName = () => (useSupabase() ? 'Supabase database' : 'Server file (data/cases.json)');

export async function listCases(): Promise<StaffCase[]> {
  if (useSupabase()) {
    const r = await sb('?select=*&order=updated_at.desc&limit=500');
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
    return r.json();
  }
  return (await readFile()).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

export async function nextCaseId() {
  const year = new Date().getFullYear();
  const all = await listCases();
  const n = all.map((c) => c.case_id.match(new RegExp(`^CV-${year}-(\\d+)$`))?.[1]).filter(Boolean).map(Number);
  return `CV-${year}-${String((n.length ? Math.max(...n) : 0) + 1).padStart(4, '0')}`;
}

export type CaseInput = Partial<Omit<StaffCase, 'case_id' | 'updated_at'>>;

export function validateCase(input: Record<string, unknown>, creating: boolean) {
  const str = (k: string, max = 300) => (typeof input[k] === 'string' ? (input[k] as string).trim().slice(0, max) : undefined);
  const data: CaseInput = {
    first_name: str('first_name', 60), phone_last4: str('phone_last4', 4), service: str('service', 80), country: str('country', 60),
    stage: str('stage', 20) as StaffCase['stage'] | undefined, status_note: str('status_note', 600), next_step: str('next_step', 300), official_tracker: str('official_tracker', 300),
  };
  const errors: Record<string, string> = {};
  const need = (k: keyof CaseInput, msg: string) => { if (creating && !data[k]) errors[k] = msg; };
  need('first_name', 'Enter the client’s first name.');
  need('phone_last4', 'Enter the last 4 digits of the client’s phone.');
  need('service', 'Enter the service.');
  need('country', 'Enter the country.');
  if (data.phone_last4 !== undefined && data.phone_last4 !== '' && !/^\d{4}$/.test(data.phone_last4)) errors.phone_last4 = 'Use exactly 4 digits.';
  if (data.stage && !caseStages.some((s) => s.key === data.stage)) errors.stage = 'Choose a valid stage.';
  if (data.official_tracker && !/^https:\/\//.test(data.official_tracker)) errors.official_tracker = 'Use a full https:// link.';
  Object.keys(data).forEach((k) => (data as Record<string, unknown>)[k] === undefined && delete (data as Record<string, unknown>)[k]);
  return { data, errors };
}

export async function createCase(input: CaseInput, user: string): Promise<StaffCase> {
  const rec: StaffCase = {
    case_id: await nextCaseId(), first_name: input.first_name!, phone_last4: input.phone_last4!, service: input.service!, country: input.country!,
    stage: input.stage || 'consultation', status_note: input.status_note || '', next_step: input.next_step || '', official_tracker: input.official_tracker || '',
    updated_at: new Date().toISOString().slice(0, 10), updated_by: user,
  };
  if (useSupabase()) {
    const r = await sb('', { method: 'POST', body: JSON.stringify(rec) });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
    return (await r.json())[0];
  }
  const list = await readFile();
  list.push(rec);
  await writeFile(list);
  return rec;
}

export async function updateCase(caseId: string, input: CaseInput, user: string): Promise<StaffCase | null> {
  const patch = { ...input, updated_at: new Date().toISOString().slice(0, 10), updated_by: user };
  if (useSupabase()) {
    const r = await sb(`?case_id=eq.${encodeURIComponent(caseId)}`, { method: 'PATCH', body: JSON.stringify(patch) });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
    return (await r.json())[0] || null;
  }
  const list = await readFile();
  const i = list.findIndex((c) => c.case_id === caseId);
  if (i < 0) return null;
  list[i] = { ...list[i], ...patch } as StaffCase;
  await writeFile(list);
  return list[i];
}
