'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { glossary, type Term } from '@/lib/glossary';
import Icon from './Icon';

const countries: (Term['country'] | 'All')[] = ['All', 'General', 'Canada', 'Australia', 'USA', 'New Zealand', 'UK', 'Europe'];

export default function GlossarySearch() {
  const [q, setQ] = useState('');
  const [c, setC] = useState<(typeof countries)[number]>('All');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return glossary
      .filter((t) => (c === 'All' || t.country === c) && (!s || `${t.term} ${t.full || ''} ${t.text}`.toLowerCase().includes(s)))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q, c]);
  return (
    <div className="grid gap-6">
      <div className="card flex flex-col gap-4 p-5 md:flex-row md:items-center">
        <label htmlFor="gl-q" className="sr-only">Search the glossary</label>
        <div className="relative flex-1">
          <Icon name="compass" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input id="gl-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a term, e.g. CRS, LMIA, biometrics" className="input !pl-11" autoComplete="off" />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by country">
          {countries.map((x) => <button key={x} type="button" aria-pressed={c === x} onClick={() => setC(x)} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${c === x ? 'bg-navy text-white' : 'bg-mist text-navy hover:bg-sky'}`}>{x}</button>)}
        </div>
      </div>
      <p className="text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? 'term' : 'terms'}</p>
      <dl className="grid gap-4 md:grid-cols-2">
        {list.map((t) => (
          <div key={t.term} id={t.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="card flex flex-col gap-2 p-6">
            <div className="flex items-start justify-between gap-3">
              <dt className="font-display text-2xl font-bold uppercase leading-none text-navy">{t.term}{t.full && <span className="mt-1 block font-sans text-sm font-semibold normal-case text-muted">{t.full}</span>}</dt>
              <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-navy">{t.country}</span>
            </div>
            <dd className="text-ink">{t.text}</dd>
            {t.example && <dd className="rounded-lg bg-mist px-3 py-2 text-sm text-muted"><strong className="text-navy">Example: </strong>{t.example}</dd>}
            {t.link && <dd><Link href={t.link} className="text-sm font-semibold text-red-700 underline">Related tool →</Link></dd>}
          </div>
        ))}
      </dl>
      {!list.length && <p className="card p-6 text-center text-muted">No terms match “{q}”. Try another word, or ask the CanVision AI Assistant.</p>}
    </div>
  );
}
