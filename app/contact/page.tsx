import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import Disclaimer from '@/components/Disclaimer';
import FAQ from '@/components/FAQ';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import { faqs } from '@/lib/content';
import { addressLine, mailHref, site, telHref } from '@/lib/site';
import { countryOptions, serviceOptions } from '@/lib/validation';

export const metadata: Metadata = {
  title: 'Contact Us – Book a Free Consultation in Tarn Taran',
  description:
    'Contact CanVision Immigration & Consultancy in Tarn Taran, Punjab. Call 778-258-1111, email us or book a free immigration consultation online.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
};

type Props = { searchParams: Promise<{ service?: string; country?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  const defaultService = (serviceOptions as readonly string[]).includes(sp.service || '') ? sp.service! : '';
  const defaultCountry = (countryOptions as readonly string[]).includes(sp.country || '') ? sp.country! : '';
  const hasStreet = Boolean(site.address.street);
  const mapQuery = encodeURIComponent(`${site.name}, ${addressLine}`);

  return (
    <>
      <PageHero crumb="Contact Us" title={<>Let&apos;s Start Your Journey <span className="text-red">Together!</span></>} text="Have questions about studying, working, visiting or settling abroad? Our team is ready to understand your goals and guide you through your available options.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={telHref} className="btn btn-red"><Icon name="phone" className="h-5 w-5" />Call Now</a>
          <a href={mailHref} className="btn btn-outline text-white"><Icon name="mail" className="h-5 w-5" />Email Us</a>
          <a href="/appointment" className="btn btn-outline text-white"><Icon name="calendar" className="h-5 w-5" />Book Consultation</a>
        </div>
      </PageHero>

      <section className="relative z-10 -mt-8">
        <div className="container-x grid gap-4 md:grid-cols-3">
          <a href={telHref} className="card group flex items-center gap-4 p-6 transition hover:-translate-y-1">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-red text-white"><Icon name="phone" className="h-7 w-7" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold uppercase tracking-widest text-muted">Phone</span><span className="block font-display text-2xl font-bold text-navy group-hover:text-red">{site.phoneDisplay}</span></span>
          </a>
          <a href={mailHref} className="card group flex items-center gap-4 p-6 transition hover:-translate-y-1">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-white"><Icon name="mail" className="h-7 w-7" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold uppercase tracking-widest text-muted">Email</span><span className="block break-all font-semibold text-navy group-hover:text-red">{site.email}</span></span>
          </a>
          <div className="card flex items-center gap-4 p-6">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-white"><Icon name="pin" className="h-7 w-7" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold uppercase tracking-widest text-muted">Office</span><span className="block font-semibold text-navy">{addressLine}</span></span>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section scroll-mt-28">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr] [&>*]:min-w-0">
          <div>
            <SectionHeading eyebrow="Consultation form" title="Request a free consultation" text="Tell us about your plans and we will get back to you using your preferred contact method." />
            {site.hours.length > 0 && (
              <div className="card -mt-4 p-6">
                <p className="font-display text-lg font-bold uppercase text-navy">Office hours</p>
                <ul className="mt-2 text-muted">{site.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}</ul>
              </div>
            )}
            <Disclaimer className="mt-6" />
          </div>
          <div className="card p-6 md:p-9"><ContactForm defaultService={defaultService} defaultCountry={defaultCountry} /></div>
        </div>
      </section>

      <section id="book" className="section scroll-mt-28 bg-mist">
        <div className="container-x">
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-navy p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <span className="eyebrow">Online booking</span>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.8rem)] font-extrabold uppercase leading-none">Book an appointment</h2>
              <p className="mt-3 max-w-xl text-white/80">Choose your country, visa category, consultation type, date and time. Online or in person at our Tarn Taran office.</p>
            </div>
            <Link href="/appointment" className="btn btn-red">Book an Appointment</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Visit us" title="Our location" />
            {hasStreet ? (
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="btn btn-navy -mt-4">Open in Google Maps</a>
            ) : (
              <p className="-mt-4 text-lg text-muted">Our office is in Tarn Taran, Punjab, India. Please call {site.phoneDisplay} for directions.</p>
            )}
          </div>
          {hasStreet ? (
            <iframe
              title="Map showing the CanVision office"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-80 w-full rounded-3xl border-0 shadow-[var(--shadow-card)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="grid h-64 place-items-center rounded-3xl bg-navy text-center text-white">
              <div className="flex flex-col items-center gap-3 px-6">
                <Icon name="pin" className="h-10 w-10 text-red" />
                <p className="font-display text-2xl font-bold uppercase">Tarn Taran, Punjab</p>
                <p className="text-sm text-white/70">The map will appear here once the office street address is added.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Before you contact us" center />
          <FAQ items={faqs} />
        </div>
      </section>
    </>
  );
}
