import type { Metadata } from 'next';
import AppointmentForm from '@/components/AppointmentForm';
import Disclaimer from '@/components/Disclaimer';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { site, telHref } from '@/lib/site';
import { appointmentCategories, countryOptions } from '@/lib/validation';

export const metadata: Metadata = {
  title: 'Book an Appointment – Immigration Consultation in Tarn Taran',
  description: 'Book a free immigration consultation with CanVision. Choose your country, visa category, online or in-person consultation, date and time.',
  alternates: { canonical: '/appointment' },
};

type Props = { searchParams: Promise<{ category?: string; country?: string }> };

export default async function AppointmentPage({ searchParams }: Props) {
  const sp = await searchParams;
  const defaultCategory = (appointmentCategories as readonly string[]).includes(sp.category || '') ? sp.category! : '';
  const defaultCountry = (countryOptions as readonly string[]).includes(sp.country || '') ? sp.country! : '';
  return (
    <>
      <PageHero crumb="Book an Appointment" title={<>Book an <span className="text-red">Appointment</span></>} text="Choose your country, visa category and a time that suits you. Meet us online or at our Tarn Taran office. The first consultation is free." />
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr] [&>*]:min-w-0">
          <aside className="flex flex-col gap-5">
            <div className="card p-6">
              <h2 className="font-display text-2xl font-bold uppercase text-navy">How booking works</h2>
              <ol className="mt-4 grid gap-4">
                {['Choose your details and a preferred time.', 'We receive your request straight away.', 'Our team calls or emails you to confirm.', 'Join online or visit our office.'].map((t, i) => (
                  <li key={t} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red text-sm font-bold text-white">{i + 1}</span><span className="text-ink">{t}</span></li>
                ))}
              </ol>
            </div>
            <div className="card flex items-center gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-white"><Icon name="phone" className="h-6 w-6" /></span>
              <div><p className="text-sm text-muted">Prefer to call?</p><a href={telHref} className="font-display text-2xl font-bold text-navy hover:text-red">{site.phoneDisplay}</a></div>
            </div>
            <Disclaimer />
          </aside>
          <div className="card p-6 md:p-9"><AppointmentForm defaultCategory={defaultCategory} defaultCountry={defaultCountry} /></div>
        </div>
      </section>
    </>
  );
}
