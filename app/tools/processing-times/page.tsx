import type { Metadata } from 'next';
import Link from 'next/link';
import Flag from '@/components/Flag';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import type { FlagCode } from '@/lib/content';
import { processing } from '@/lib/processing';

export const metadata: Metadata = {
  title: 'Immigration Visa Processing Time Checker – Official Sources',
  description: 'Find official visa processing times for Canada, Australia, the USA, New Zealand, the UK and Europe. Links to government processing time tools.',
  alternates: { canonical: '/tools/processing-times' },
};

const flagFor: Record<string, FlagCode> = { canada: 'ca', australia: 'au', usa: 'us', 'new-zealand': 'nz', uk: 'gb', europe: 'eu' };
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function ProcessingPage() {
  return (
    <>
      <PageHero crumb="Processing Times" title={<>Immigration Visa <span className="text-red">Processing Time Checker</span></>} text="Processing times change every week. We link you straight to each government's own processing time tool, so you always see the current official estimate." />
      <section className="section bg-mist">
        <div className="container-x">
          <nav aria-label="Countries" className="mb-8 flex flex-wrap gap-2">
            {processing.map((c) => <a key={c.key} href={`#${c.key}`} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-line hover:ring-navy"><Flag code={flagFor[c.key]} className="h-4 w-8" />{c.name}</a>)}
          </nav>
          <div className="mb-8 flex gap-4 rounded-2xl border-l-4 border-red bg-white p-5 text-sm text-muted">
            <Icon name="shield" className="h-6 w-6 shrink-0 text-navy" />
            <p><strong className="text-navy">Estimates, not guarantees.</strong> Official processing times are based on recent applications and can change. A complete application helps avoid delays, but no one can guarantee a decision date.</p>
          </div>
          <div className="grid gap-6">
            {processing.map((c) => (
              <article key={c.key} id={c.key} className="card scroll-mt-32 p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3"><Flag code={flagFor[c.key]} className="h-8 w-16" /><h2 className="font-display text-3xl font-extrabold uppercase text-navy">{c.name}</h2></div>
                  <span className="text-xs text-muted">Links last checked {fmt(c.lastChecked)}</span>
                </div>
                <p className="mt-3 text-muted">{c.intro}</p>
                <ul className="mt-5 grid gap-3 md:grid-cols-2">
                  {c.sources.map((s) => (
                    <li key={s.category + s.href} className="flex flex-col gap-1 rounded-xl bg-mist p-4">
                      <span className="text-xs font-semibold uppercase tracking-widest text-muted">{s.category}</span>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 font-semibold text-navy underline hover:text-red">{s.label}<Icon name="external" className="mt-1 h-3.5 w-3.5 shrink-0" /></a>
                      {s.note && <span className="text-sm text-muted">{s.note}</span>}
                    </li>
                  ))}
                </ul>
                <div className="mt-5"><Link href={c.key === 'europe' ? '/destinations/europe' : `/destinations/${c.key}`} className="text-sm font-semibold text-red-700 underline">More about {c.name} →</Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
