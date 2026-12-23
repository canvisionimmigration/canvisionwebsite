import Link from 'next/link';
import type { RuleMeta } from '@/lib/rules/types';
import Icon from '../Icon';
import PageHero from '../PageHero';

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function ToolLayout({ crumb, title, text, steps, meta, disclaimer, children, related }: {
  crumb: string; title: React.ReactNode; text: string; steps: string[]; meta?: RuleMeta; disclaimer: string; children: React.ReactNode;
  related?: { href: string; label: string }[];
}) {
  return (
    <>
      <PageHero crumb={crumb} title={title} text={text}>
        <p className="mt-6"><Link href="/tools" className="text-sm font-semibold text-white/70 underline hover:text-white">← All immigration tools</Link></p>
      </PageHero>
      <section className="section bg-mist">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">{children}</div>
          <aside className="flex flex-col gap-5 lg:sticky lg:top-36">
            <div className="card p-6">
              <h2 className="font-display text-xl font-bold uppercase text-navy">How to use</h2>
              <ol className="mt-3 grid gap-2.5 text-sm text-ink">
                {steps.map((s, i) => <li key={s} className="flex gap-2.5"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span>{s}</li>)}
              </ol>
            </div>
            {meta && (
              <div className="card p-6 text-sm">
                <h2 className="font-display text-xl font-bold uppercase text-navy">Rules and sources</h2>
                <dl className="mt-3 grid gap-2">
                  <div><dt className="font-semibold text-navy">Rules version</dt><dd className="text-muted">{meta.version}</dd></div>
                  <div><dt className="font-semibold text-navy">Last checked</dt><dd className="text-muted">{fmt(meta.lastVerified)}</dd></div>
                </dl>
                <p className="mt-3 font-semibold text-navy">Official sources</p>
                <ul className="mt-1 grid gap-1.5">
                  {meta.sources.map((s) => (
                    <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 text-red-700 underline hover:text-red">{s.label}<Icon name="external" className="mt-0.5 h-3.5 w-3.5 shrink-0" /></a></li>
                  ))}
                </ul>
                {meta.notes && meta.notes.length > 0 && (
                  <>
                    <p className="mt-4 font-semibold text-navy">Important limitations</p>
                    <ul className="mt-1 grid list-disc gap-1.5 pl-4 text-muted">{meta.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                  </>
                )}
              </div>
            )}
            <div className="rounded-2xl border border-line bg-white p-5 text-sm text-muted">
              <p><strong className="text-navy">Disclaimer: </strong>{disclaimer}</p>
            </div>
            <div className="rounded-2xl bg-navy p-6 text-white">
              <p className="font-display text-2xl font-bold uppercase leading-tight">Want an expert review?</p>
              <p className="mt-2 text-sm text-white/75">We can check your profile and explain your options.</p>
              <Link href="/appointment" className="btn btn-red btn-sm mt-4">Book Consultation</Link>
            </div>
            {related && related.length > 0 && (
              <div className="card p-6 text-sm">
                <h2 className="font-display text-xl font-bold uppercase text-navy">Related</h2>
                <ul className="mt-2 grid gap-1.5">{related.map((r) => <li key={r.href}><Link href={r.href} className="text-navy underline hover:text-red">{r.label}</Link></li>)}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

export const standardDisclaimer =
  'This tool gives an estimate based on the answers you enter and the published rules on the date shown. It is not an official assessment, legal advice or a guarantee of any visa, invitation or outcome. Only the relevant government authority can decide your eligibility.';
