import type { Metadata } from 'next';
import Link from 'next/link';
import CTABand from '@/components/CTABand';
import Disclaimer from '@/components/Disclaimer';
import Flag from '@/components/Flag';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import SectionHeading from '@/components/SectionHeading';
import { values } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Us – Immigration Consultancy in Tarn Taran',
  description:
    'Learn about CanVision Immigration & Consultancy in Tarn Taran, Punjab: our mission, vision and values, and our personalized approach to immigration and study abroad guidance.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Us" title={<>About <span className="text-red">CanVision</span> Immigration &amp; Consultancy</>} text="Personalized guidance for individuals and families exploring opportunities around the world." />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-lg text-muted">
            <span className="eyebrow">Who we are</span>
            <p className="text-ink">At CanVision Immigration &amp; Consultancy, we believe that international opportunities can open new doors for individuals and families.</p>
            <p>We are committed to providing personalized guidance and helping clients understand their immigration and international education options.</p>
            <p>Our approach focuses on understanding each client&apos;s goals, providing clear information and offering guidance throughout their journey.</p>
            <p className="font-script text-3xl text-red">Your Future. Our Guidance.</p>
          </div>
          <div className="relative">
            <Photo alt="CanVision consultant guiding a family about studying and living abroad" className="aspect-[4/3] rounded-3xl shadow-[var(--shadow-lift)]" sizes="(min-width: 1024px) 50vw, 100vw">
              <div className="flex flex-col items-center gap-4 text-white">
                <Icon name="handshake" className="h-16 w-16" strokeWidth={1.4} />
                <div className="flex gap-2">{(['ca', 'au', 'gb', 'us', 'nz', 'eu'] as const).map((c) => <Flag key={c} code={c} className="h-6 w-12" />)}</div>
              </div>
            </Photo>
            <div className="card absolute -bottom-6 left-6 right-6 flex items-center gap-4 p-5 sm:left-auto sm:w-72">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red text-white"><Icon name="pin" className="h-6 w-6" /></span>
              <div><p className="font-display text-lg font-bold uppercase text-navy">Based in Tarn Taran</p><p className="text-sm text-muted">Serving clients across Punjab and beyond</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-3xl bg-navy p-8 text-white md:p-10">
            <Icon name="compass" className="h-10 w-10 text-red" />
            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase">Our Mission</h2>
            <p className="mt-3 text-lg text-white/80">To provide accessible, personalized and professional immigration guidance to individuals and families exploring opportunities around the world.</p>
          </div>
          <div className="card reveal p-8 md:p-10">
            <Icon name="globe" className="h-10 w-10 text-red" />
            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase text-navy">Our Vision</h2>
            <p className="mt-3 text-lg text-muted">To become a trusted international consultancy known for professional guidance, transparency and client-focused service.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for" center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card reveal flex flex-col gap-3 p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white"><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className="font-display text-2xl font-bold uppercase text-navy">{v.title}</h3>
                <p className="text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Why CanVision?</span>
            <h2 className="h-section mt-3">No one-size-fits-all plans</h2>
          </div>
          <div className="space-y-4 text-lg text-muted">
            <p>Two people applying for the same country can need completely different advice. Your education, work history, finances, family situation and long-term goals all matter.</p>
            <p>That is why we start by listening. We take time to understand your requirements, then explain the options that may suit you, what each one involves, and what documents you will need. You make the decision with clear information in hand.</p>
            <ul className="grid gap-3 pt-2 text-ink">
              {['We review your full profile before suggesting a pathway', 'We explain the requirements of each option in plain language', 'We point you to official government sources', 'We never promise outcomes that only governments can decide'].map((t) => (
                <li key={t} className="flex gap-3"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-red" strokeWidth={2.6} />{t}</li>
              ))}
            </ul>
            <Link href="/services" className="btn btn-navy mt-4">View Our Services</Link>
          </div>
        </div>
        <div className="container-x mt-12"><Disclaimer /></div>
      </section>

      <CTABand title="Let's Plan Your International Future Together!" button="Contact Our Team" href="/contact" />
    </>
  );
}
