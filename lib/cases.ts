import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { caseStages } from './caseStages';

// ============================================================
// CLIENT CASE TRACKER — data access (server only).
// Cases come from Supabase when SUPABASE_URL and SUPABASE_SERVICE_KEY are
// set, otherwise from the private file data/cases.json (never sent to browsers).
// ============================================================

export const stages = caseStages;
export type StageKey = (typeof caseStages)[number]['key'];

export type CaseRecord = {
  case_id: string;
  phone_last4: string;
  first_name: string;
  service: string;
  country: string;
  stage: StageKey;
  status_note?: string;
  next_step?: string;
  updated_at: string; // ISO date
  official_tracker?: string;
};

export type PublicCase = Omit<CaseRecord, 'phone_last4'>;

export const normaliseCaseId = (v: string) => v.toUpperCase().replace(/\s+/g, '').replace(/[^A-Z0-9-]/g, '').slice(0, 24);
export const validCaseId = (v: string) => /^[A-Z]{2,4}-[A-Z0-9]{2,8}-[A-Z0-9]{2,8}$/.test(v);

const DEMO: CaseRecord = {
  case_id: 'CV-DEMO-0001', phone_last4: '1111', first_name: 'Demo', service: 'Student Visa', country: 'Canada',
  stage: 'review', status_note: 'This is a sample case for testing the tracker.', next_step: 'Upload your updated bank statement.',
  updated_at: new Date().toISOString().slice(0, 10), official_tracker: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-status.html',
};

async function fromSupabase(caseId: string): Promise<CaseRecord | null> {
  const url = `${process.env.SUPABASE_URL!.replace(/\/$/, '')}/rest/v1/cases?case_id=eq.${encodeURIComponent(caseId)}&select=*&limit=1`;
  const key = process.env.SUPABASE_SERVICE_KEY!;
  const res = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: 'no-store' });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  const rows = (await res.json()) as CaseRecord[];
  return rows[0] || null;
}

async function fromFile(caseId: string): Promise<CaseRecord | null> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'cases.json'), 'utf8');
    const list = JSON.parse(raw) as CaseRecord[];
    return list.find((c) => c.case_id.toUpperCase() === caseId) || null;
  } catch {
    return null;
  }
}

/** Returns the case only when both the case number and phone digits match. */
export async function lookupCase(caseIdInput: string, phoneLast4: string): Promise<PublicCase | null> {
  const caseId = normaliseCaseId(caseIdInput);
  const digits = phoneLast4.replace(/\D/g, '').slice(-4);
  if (!validCaseId(caseId) || digits.length !== 4) return null;

  let rec: CaseRecord | null = null;
  if (caseId === DEMO.case_id && (process.env.NODE_ENV === 'development' || process.env.CASE_TRACKER_DEMO === 'true')) rec = DEMO;
  else if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY) rec = await fromSupabase(caseId);
  else rec = await fromFile(caseId);

  if (!rec) return null;
  // Compare in constant time to avoid leaking which digits matched.
  const a = String(rec.phone_last4 || '').padStart(4, '0');
  let diff = a.length ^ digits.length;
  for (let i = 0; i < Math.max(a.length, digits.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (digits.charCodeAt(i) || 0);
  if (diff !== 0) return null;
  // Never send the phone digits or staff names to the browser.
  const { phone_last4: _p, ...rest } = rec as CaseRecord & { updated_by?: string };
  const { updated_by: _u, ...pub } = rest;
  return pub;
}

export const trackerConfigured = () => Boolean((process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY) || process.env.CASE_TRACKER_FILE === 'true');
