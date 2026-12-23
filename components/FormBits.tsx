'use client';

import type { ReactNode } from 'react';
import { site, telHref, mailHref } from '@/lib/site';
import Icon from './Icon';

export function Field({ id, label, error, children, className = '', optional }: { id: string; label: string; error?: string; children: ReactNode; className?: string; optional?: boolean }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}{!optional && <span className="text-red" aria-hidden="true"> *</span>}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      {children}
      {error && <span id={`${id}-error`} className="field-error" role="alert">{error}</span>}
    </div>
  );
}

export const aria = (id: string, error?: string) => ({
  id,
  name: id,
  'aria-invalid': error ? (true as const) : undefined,
  'aria-describedby': error ? `${id}-error` : undefined,
});

/** Hidden spam trap. Real visitors never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Company<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}

export function SuccessBox({ title, children, onReset }: { title: string; children: ReactNode; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-start gap-4 rounded-2xl bg-[#ecf8f0] p-7 ring-1 ring-[#bfe5cc]">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1f8a4c] text-white"><Icon name="check" className="h-6 w-6" strokeWidth={2.6} /></span>
      <h3 className="font-display text-2xl font-bold uppercase text-navy">{title}</h3>
      <div className="text-ink">{children}</div>
      <button type="button" onClick={onReset} className="font-semibold text-red underline">Send another request</button>
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-xl bg-[#fff1f1] p-4 text-sm text-red-700 ring-1 ring-[#f5c2c4]">
      <p className="font-semibold">{message}</p>
      <p className="mt-1 text-ink">You can also reach us directly: <a href={telHref} className="font-semibold underline">{site.phoneDisplay}</a> · <a href={mailHref} className="font-semibold underline">{site.email}</a></p>
    </div>
  );
}

export async function postJson(url: string, body: unknown): Promise<{ ok: boolean; errors?: Record<string, string>; error?: string }> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, errors: data.errors, error: data.error || (data.errors ? 'Please check the highlighted fields.' : `Something went wrong (error ${res.status}).`) };
  } catch {
    return { ok: false, error: 'We could not reach our server. Please check your internet connection and try again.' };
  }
}
