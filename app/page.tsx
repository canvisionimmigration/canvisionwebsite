import type { Metadata } from 'next';
import Link from 'next/link';
import CTABand from '@/components/CTABand';
import DestinationCard from '@/components/DestinationCard';
import FAQ, { FAQSchema } from '@/components/FAQ';
import Flag from '@/components/Flag';
import FlightPaths from '@/components/FlightPaths';
import HeroScene from '@/components/HeroScene';
import Icon from '@/components/Icon';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import Steps from '@/components/Steps';
import Testimonials from '@/components/Testimonials';
import { destinations, faqs, services, whyChoose } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Immigration Consultant in Tarn Taran` },
  description:
    'Trusted immigration guidance in Tarn Taran, Punjab for student visas, work visas, visitor visas and permanent residency. Book a free consultation with CanVision.',
  alternates: { canonical: '/' },
};

const heroTicker: { flag: 'ca' | 'au' | 'gb' | 'us' | 'nz' | 'eu' | 'world'; name: string }[] = [
  { flag: 'ca', name: 'Canada' }, { flag: 'au', name: 'Australia' }, { flag: 'gb', name: 'United Kingdom' }, { flag: 'us', name: 'United States' },
  { flag: 'nz', name: 'New Zealand' }, { flag: 'eu', name: 'Europe' }, { flag: 'world', name: 'Worldwide' },
];

export default function HomePage() {
  return (
    <>
      <FAQSchema items={faqs} />

      {/* HERO */}
      <section className="scanlines relative overflow-hidden bg-[#050f2b] text-white">
        <div className="aurora" aria-hidden="true" />
        <div className="grid-floor" aria-hidden="true" />
        <FlightPaths plane />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {[[8, 22, 2.6, 0], [18, 70, 3.4, 1], [34, 12, 2.2, 0.6], [52, 82, 3.8, 1.4], [66, 18, 2.8, 0.3], [78, 60, 3.2, 2], [90, 30, 2.4, 1.1], [44, 46, 4, 0.8], [26, 88, 3, 1.7], [84, 86, 2.6, 0.5]].map(([x, y, tw, td], k) => (
            <span key={k} className="twinkle absolute h-1 w-1 rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, ['--tw' as string]: `${tw}s`, ['--td' as string]: `${td}s` }} />
          ))}
        </div>
        <div className="container-x relative grid items-center gap-12 pb-24 pt-32 md:pt-40 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <p className="enter inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/15 backdrop-blur">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-red" /></span>
              Free consultation · Tarn Taran, Punjab
            </p>
            <p className="enter mt-5 font-script text-[clamp(1.6rem,3.5vw,2.4rem)] text-white">Welcome to</p>
            <h1 className="enter enter-2 mt-1 font-display text-[clamp(2.6rem,7.5vw,5.6rem)] font-extrabold uppercase leading-[0.9]">
              <span className="text-red">Can</span><span className="text-shimmer">Vision</span> Immigration <span className="block text-white/90">&amp; Consultancy</span>
            </h1>
            <p className="enter enter-3 mt-6 font-display text-[clamp(1.4rem,2.8vw,2rem)] font-bold uppercase tracking-wide text-white">
              Your Journey to a Brighter Future Starts Here!
            </p>
            <p className="enter enter-3 mt-3 max-w-xl text-lg text-white/75">
              Your trusted partner for international study, work, visitor visa and immigration guidance.
            </p>
            <div className="enter enter-4 mt-8 flex flex-wrap gap-3">
              <Link href="/appointment" className="btn btn-red">Book Free Consultation</Link>
              <Link href="/services" className="btn btn-outline text-white">Explore Our Services</Link>
            </div>
            <dl className="enter enter-4 mt-10 grid max-w-lg grid-cols-3 gap-3">
              {[['6+', 'Destination regions'], ['5', 'Visa services'], ['16', 'Free online tools']].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 backdrop-blur">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-extrabold leading-none text-white">{n}</dd>
                  <dd className="mt-1 text-xs text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="enter-pass relative">
            <HeroScene />
          </div>
        </div>
        {/* Destination ticker */}
        <div className="relative border-y border-white/10 bg-white/[0.03] py-3 backdrop-blur" aria-label="Destinations we guide clients to">
          <div className="flex overflow-hidden">
            <ul className="marquee flex shrink-0 items-center gap-10 pr-10">
              {[...heroTicker, ...heroTicker].map((t, k) => (
                <li key={k} className="flex shrink-0 items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/70" aria-hidden={k >= heroTicker.length || undefined}>
                  <Flag code={t.flag} className="h-5 w-10" />{t.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES STRIP (like the banner) */}
      <section className="relative z-10 mt-8">
        <div className="container-x">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-[var(--shadow-lift)] ring-1 ring-line sm:grid-cols-5">
            {services.map((s) => (
              <li key={s.slug} className="bg-white last:col-span-2 sm:last:col-span-1">
                <Link href={`/services#${s.slug}`} className="flex h-full flex-col items-center gap-2 px-3 py-5 text-center transition hover:bg-mist">
                  <Icon name={s.icon} className="h-8 w-8 text-navy" />
                  <span className="font-display text-base font-bold uppercase leading-tight text-navy">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WELCOME */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Welcome to CanVision</span>
            <h2 className="h-section mt-3">Your Future. <span className="text-red">Our Guidance.</span></h2>
            <div className="mt-6 space-y-4 text-lg text-muted">
              <p>At CanVision Immigration &amp; Consultancy, we understand that moving abroad is an important decision. Whether your goal is international education, career opportunities, visiting family or exploring permanent residency, we are here to help you understand your options.</p>
              <p>We provide personalized guidance according to your goals and circumstances.</p>
            </div>
            <Link href="/about" className="btn btn-navy mt-8">About CanVision</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: 'graduation', t: 'Students', d: 'Study abroad at colleges and universities.' },
              { icon: 'briefcase', t: 'Professionals', d: 'International work and career pathways.' },
              { icon: 'plane', t: 'Visitors', d: 'Tourism, family and business visits.' },
              { icon: 'home', t: 'Families', d: 'Permanent residency and settlement.' },
            ].map((c, i) => (
              <div key={c.t} className={`card reveal flex min-w-0 flex-col gap-3 p-5 sm:p-6 ${i % 2 ? 'translate-y-6' : ''}`}>
                <Icon name={c.icon as 'graduation'} className="h-8 w-8 text-red" />
                <p className="font-display text-base font-bold uppercase text-navy sm:text-xl">{c.t}</p>
                <p className="text-sm text-muted">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="How we can help you" text="Personalized guidance for students, professionals, visitors and families." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
            <div className="reveal flex flex-col justify-center gap-4 rounded-[1.25rem] bg-navy p-7 text-white">
              <p className="font-display text-3xl font-extrabold uppercase leading-none">Not sure where to start?</p>
              <p className="text-white/75">Take our two-minute pre-assessment, or talk to our team.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/services#pre-assessment" className="btn btn-red btn-sm">Start Pre-Assessment</Link>
                <Link href="/appointment" className="btn btn-outline btn-sm text-white">Book Consultation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our destinations" title="Explore Opportunities Around the World" text="Guidance for destinations worldwide. Every country has its own rules, so we help you compare your options." center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => <DestinationCard key={d.slug} d={d} />)}
            <Link href="/destinations" className="reveal group flex flex-col items-start justify-end gap-3 rounded-[1.25rem] bg-red p-7 text-white transition hover:bg-red-700">
              <Icon name="globe" className="h-10 w-10" />
              <p className="font-display text-3xl font-extrabold uppercase leading-none">One Consultancy. Worldwide Opportunities.</p>
              <span className="inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider">All destinations <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose CanVision?" title="Guidance built around you" center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => (
              <div key={w.title} className="card reveal flex gap-5 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red/10 text-red"><Icon name={w.icon} className="h-6 w-6" /></span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-navy">{w.title}</h3>
                  <p className="mt-1 text-muted">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Four simple steps" text="A clear process from your first conversation to your application." />
          <Steps />
        </div>
      </section>

      <Testimonials />

      {/* FAQ */}
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="h-section mt-3">Frequently asked questions</h2>
            <p className="mt-4 text-lg text-muted">Can&apos;t find your answer? Ask the CanVision AI Assistant, or contact our team.</p>
            <Link href="/contact" className="btn btn-navy mt-6">Contact Us</Link>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <CTABand title="Ready to start your international journey?" />
    </>
  );
}
