import type { Metadata } from 'next';
import Link from 'next/link';
import CTABand from '@/components/CTABand';
import Disclaimer from '@/components/Disclaimer';
import EligibilityCheck from '@/components/EligibilityCheck';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import SectionHeading from '@/components/SectionHeading';
import { services } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our Services – Student, Work, Visitor Visas & PR Guidance',
  description:
    'Student visa consultancy, work visa guidance, visitor visa assistance, permanent residency guidance and immigration consultation from CanVision in Tarn Taran, Punjab.',
  alternates: { canonical: '/services' },
  openGraph: { url: '/services' },
};

const serviceMap: Record<string, string> = {
  'student-visas': 'Student Visa', 'work-visas': 'Work Visa', 'visitor-visas': 'Visitor Visa',
  'permanent-residency': 'Permanent Residency', 'immigration-consultation': 'Immigration Consultation',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Our Services" title={<>Our Immigration &amp; <span className="text-red">Consultancy</span> Services</>} text="Every international journey is different. At CanVision Immigration & Consultancy, we provide personalized guidance for students, professionals, visitors and families exploring opportunities abroad." />

      {/* Jump links */}
      <nav aria-label="Services on this page" className="sticky top-[76px] z-20 border-b border-line bg-white/95 backdrop-blur md:top-[80px]">
        <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-red hover:text-red">
              <Icon name={s.icon} className="h-4 w-4" />{s.title}
            </a>
          ))}
          <a href="#pre-assessment" className="shrink-0 rounded-full bg-red px-4 py-2 text-sm font-semibold text-white">Pre-Assessment</a>
        </div>
      </nav>

      <section className="section">
        <div className="container-x flex flex-col gap-16 md:gap-24">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-44 items-center gap-10 lg:grid-cols-2">
              <div className={`reveal ${i % 2 ? 'lg:order-2' : ''}`}>
                <Photo src={s.image} alt={s.imageAlt} className="aspect-[4/3] rounded-3xl shadow-[var(--shadow-lift)]" sizes="(min-width: 1024px) 50vw, 100vw">
                  <div className="flex flex-col items-center gap-3 text-white">
                    <span className="grid h-24 w-24 place-items-center rounded-3xl bg-red shadow-xl"><Icon name={s.icon} className="h-12 w-12" /></span>
                    <span className="font-display text-2xl font-bold uppercase tracking-wider">{s.title}</span>
                  </div>
                </Photo>
              </div>
              <div className="min-w-0">
                <span className="eyebrow flex items-center gap-2"><Icon name={s.icon} className="h-5 w-5" />Service {i + 1} · {s.title}</span>
                <h2 className="h-section mt-3">{s.heading}</h2>
                <p className="mt-4 text-lg text-muted">{s.body}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 rounded-xl bg-mist p-3.5 text-ink">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red text-white"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?service=${encodeURIComponent(serviceMap[s.slug])}#enquiry`} className="btn btn-red">{s.cta}</Link>
                  {s.slug !== 'immigration-consultation' && <Link href="/appointment" className="btn text-navy ring-2 ring-line hover:ring-navy">Book Consultation</Link>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pre-assessment" className="section scroll-mt-40 bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Free self-check" title="Visa pre-assessment" text="Answer six quick questions for a preliminary guide to your options. Nothing you enter here is sent or stored." />
            <p className="-mt-4 rounded-xl border border-line bg-white p-4 text-sm text-muted">This is not an official eligibility determination or a guarantee. Only the relevant government authority can decide your eligibility.</p>
          </div>
          <EligibilityCheck />
        </div>
        <div className="container-x mt-12"><Disclaimer /></div>
      </section>

      <CTABand />
    </>
  );
}
