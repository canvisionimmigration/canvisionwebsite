import type { Metadata } from 'next';
import Link from 'next/link';
import CTABand from '@/components/CTABand';
import Flag from '@/components/Flag';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import type { FlagCode } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Immigration Tools & Calculators – CRS, Points, CLB, Checklists',
  description: 'Free immigration calculators and tools: Canada CRS, FSW 67 points, PNP, Australia, New Zealand, UK and Germany points, USA assessments, CLB/NCLC converters, processing times and document checklists.',
  alternates: { canonical: '/tools' },
};

const tools: { href: string; title: string; text: string; flag?: FlagCode; icon?: 'clipboard' | 'calendar' | 'chat' | 'compass' | 'globe' | 'graduation' | 'shield' | 'star' }[] = [
  { href: '/tools/pathway-finder', title: 'Find Your Immigration Pathway', text: 'Six questions, personalised starting points.', icon: 'globe' },
  { href: '/tools/canada-crs-calculator', title: 'Canada CRS Calculator', text: 'Express Entry score with the 3 November 2026 grid.', flag: 'ca' },
  { href: '/tools/canada-fsw-calculator', title: 'Canada FSW 67-Point Calculator', text: 'Federal Skilled Worker selection grid out of 100.', flag: 'ca' },
  { href: '/tools/canada-pnp-assessment', title: 'Canada PNP Assessment', text: 'Stream types to research by province.', flag: 'ca' },
  { href: '/tools/australia-points-calculator', title: 'Australia Skilled Points Calculator', text: 'Points for subclasses 189, 190 and 491.', flag: 'au' },
  { href: '/tools/new-zealand-points-calculator', title: 'New Zealand SMC Calculator', text: 'Skilled Migrant Category 6-point system.', flag: 'nz' },
  { href: '/tools/uk-visa-calculator', title: 'UK Skilled Worker Eligibility', text: '70-point check with current salary rules.', flag: 'gb' },
  { href: '/tools/usa-visa-assessment', title: 'USA Visa Eligibility Assessments', text: 'Student, visitor, work, family and green card.', flag: 'us' },
  { href: '/tools/germany-opportunity-card', title: 'Germany Opportunity Card Points', text: 'Chancenkarte job-seeker points system.', flag: 'eu' },
  { href: '/tools/clb-calculator', title: 'CLB Calculator – IELTS General & PTE Core', text: 'Convert English test scores to CLB.', icon: 'chat' },
  { href: '/tools/french-clb-calculator', title: 'French CLB Calculator – TEF & TCF Canada', text: 'Convert French test scores to NCLC.', icon: 'chat' },
  { href: '/tools/processing-times', title: 'Processing Time Checker', text: 'Official processing time sources by country.', icon: 'calendar' },
  { href: '/tools/document-checklists', title: 'Smart Document Checklist', text: 'A personalised checklist for your visa.', icon: 'clipboard' },
  { href: '/tools/visa-refusal-analysis', title: 'Visa Refusal Analysis', text: 'Understand a refusal before reapplying.', icon: 'shield' },
  { href: '/tools/interview-practice', title: 'Visa Interview Practice', text: 'Practise questions and get feedback.', icon: 'chat' },
  { href: '/tools/sop-assistant', title: 'SOP & Study Plan Assistant', text: 'Organise and polish your own statement.', icon: 'graduation' },
  { href: '/glossary', title: 'Immigration Glossary', text: 'CRS, LMIA, PNP and more in plain English.', icon: 'star' },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero crumb="Tools" title={<>CanVision Immigration <span className="text-red">Tools &amp; Calculators</span></>} text="Free calculators and tools built on published government rules. Every tool shows its source, the date we last checked it, and its limitations." />
      <section className="section bg-mist">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} className="card reveal group flex flex-col gap-3 p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                {t.flag ? <Flag code={t.flag} className="h-7 w-14" /> : <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white"><Icon name={t.icon!} className="h-6 w-6" /></span>}
                <h2 className="font-display text-2xl font-bold uppercase leading-tight text-navy group-hover:text-red">{t.title}</h2>
                <p className="text-muted">{t.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider text-navy">Open tool <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-10 rounded-2xl border border-line bg-white p-5 text-sm text-muted">These tools give estimates and general guidance only. They are not official assessments and do not guarantee any visa or outcome. Rules change, so each tool shows the date it was last checked against official sources.</p>
        </div>
      </section>
      <CTABand title="Want an expert to check your result?" />
    </>
  );
}
