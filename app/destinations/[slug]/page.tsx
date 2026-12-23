import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CTABand from '@/components/CTABand';
import Disclaimer from '@/components/Disclaimer';
import FAQ, { FAQSchema } from '@/components/FAQ';
import Flag from '@/components/Flag';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { checklistsFor } from '@/lib/checklists';
import { countryPage, countryPages } from '@/lib/countries';
import { processing } from '@/lib/processing';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return countryPages.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = countryPage((await params).slug);
  if (!c) return {};
  return { title: c.title, description: c.description, alternates: { canonical: `/destinations/${c.slug}` }, openGraph: { url: `/destinations/${c.slug}` } };
}

const countryParam: Record<string, string> = { canada: 'Canada', australia: 'Australia', usa: 'United States', 'new-zealand': 'New Zealand', uk: 'United Kingdom', europe: 'Europe' };
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function CountryPage({ params }: Props) {
  const c = countryPage((await params).slug);
  if (!c) notFound();
  const lists = checklistsFor(c.slug);
  const proc = processing.find((p) => p.key === c.slug);
  const book = `/appointment?country=${encodeURIComponent(countryParam[c.slug])}`;

  return (
    <>
      <FAQSchema items={c.faqs} />
      <PageHero crumb={`Destinations / ${c.name}`} title={<span className="flex flex-wrap items-center gap-5"><Flag code={c.flag} className="h-12 w-24" /><span>{c.name} <span className="text-red">Immigration</span></span></span>} text={c.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={book} className="btn btn-red">Book an Appointment</Link>
          {c.tools[0] && <Link href={c.tools[0].href} className="btn btn-outline text-white">{c.tools[0].label}</Link>}
        </div>
      </PageHero>

      {/* On this page */}
      <nav aria-label="On this page" className="sticky top-[76px] z-20 border-b border-line bg-white/95 backdrop-blur md:top-[80px]">
        <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {[['overview', 'Overview'], ['visas', 'Visa categories'], ['tools', 'Calculators'], ['checklists', 'Document checklists'], ['processing', 'Processing times'], ['faq', 'FAQ']].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-red hover:text-red">{label}</a>
          ))}
        </div>
      </nav>

      <section id="overview" className="section scroll-mt-40">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow">Country overview</span>
            <h2 className="h-section mt-3">Living, studying and working in {c.name}</h2>
            <div className="mt-5 space-y-4 text-lg text-muted">{c.overview.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <aside className="card p-6">
            <h3 className="font-display text-xl font-bold uppercase text-navy">Common eligibility factors</h3>
            <ul className="mt-3 grid gap-2.5">{c.eligibility.map((e) => <li key={e} className="flex gap-2.5 text-ink"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-red" strokeWidth={2.8} />{e}</li>)}</ul>
            <p className="mt-4 text-xs text-muted">Eligibility depends on the specific visa category. These are general factors, not a full list of requirements.</p>
          </aside>
        </div>
      </section>

      {c.subCountries && (
        <section className="pb-16">
          <div className="container-x">
            <h2 className="mb-6 font-display text-3xl font-extrabold uppercase text-navy">Country-specific information</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.subCountries.map((s) => (
                <div key={s.name} className="card flex flex-col gap-2 p-5">
                  <h3 className="font-display text-xl font-bold uppercase text-navy">{s.name}</h3>
                  <p className="text-sm text-muted">{s.text}</p>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-red-700 underline">{s.label}<Icon name="external" className="h-3.5 w-3.5" /></a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="visas" className="section scroll-mt-40 bg-mist">
        <div className="container-x">
          <span className="eyebrow">Visa information</span>
          <h2 className="h-section mt-3 mb-10">{c.name} visa categories</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {c.categories.map((v) => (
              <article key={v.id} id={v.id} className="card reveal scroll-mt-40 p-6">
                <h3 className="font-display text-2xl font-bold uppercase text-navy">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="section scroll-mt-40">
        <div className="container-x">
          <span className="eyebrow">Calculators &amp; assessments</span>
          <h2 className="h-section mt-3 mb-8">Check your {c.name} options</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.tools.map((t) => (
              <Link key={t.href} href={t.href} className="card group flex flex-col gap-2 p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <h3 className="font-display text-2xl font-bold uppercase text-navy group-hover:text-red">{t.label}</h3>
                <p className="text-muted">{t.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider text-navy">Open <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="checklists" className="section scroll-mt-40 bg-mist">
        <div className="container-x">
          <span className="eyebrow">Document checklists</span>
          <h2 className="h-section mt-3 mb-8">{c.name} document checklists</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lists.map((l) => (
              <Link key={l.id} href={`/tools/document-checklists?visa=${l.id}`} className="card group flex items-start gap-4 p-5 transition hover:shadow-[var(--shadow-lift)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white group-hover:bg-red"><Icon name="clipboard" className="h-5 w-5" /></span>
                <span><span className="block font-semibold text-navy">{l.visa}</span><span className="text-sm text-muted">{l.items.length} items · interactive</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {proc && (
        <section id="processing" className="section scroll-mt-40">
          <div className="container-x">
            <span className="eyebrow">Processing times</span>
            <h2 className="h-section mt-3">How long it takes</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted">{proc.intro}</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {proc.sources.map((s) => (
                <li key={s.category + s.href} className="rounded-xl bg-mist p-4">
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted">{s.category}</span>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 font-semibold text-navy underline hover:text-red">{s.label}<Icon name="external" className="mt-1 h-3.5 w-3.5 shrink-0" /></a>
                  {s.note && <span className="block text-sm text-muted">{s.note}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">We link to official estimates instead of publishing our own. Links last checked {fmt(proc.lastChecked)}.</p>
          </div>
        </section>
      )}

      <section id="faq" className="section scroll-mt-40 bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="h-section mt-3">{c.name} questions</h2>
            <div className="card mt-6 p-5 text-sm">
              <p className="font-semibold text-navy">Official sources</p>
              <ul className="mt-2 grid gap-1.5">{c.official.map((o) => <li key={o.href}><a href={o.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 text-red-700 underline">{o.label}<Icon name="external" className="mt-0.5 h-3.5 w-3.5 shrink-0" /></a></li>)}</ul>
            </div>
          </div>
          <FAQ items={c.faqs} />
        </div>
        <div className="container-x mt-12"><Disclaimer /></div>
      </section>

      <CTABand title={`Plan your move to ${c.name} with us`} button="Book an Appointment" href={book} />
    </>
  );
}
