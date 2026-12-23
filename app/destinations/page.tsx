import type { Metadata } from 'next';
import Link from 'next/link';
import CTABand from '@/components/CTABand';
import DestinationCard from '@/components/DestinationCard';
import Flag from '@/components/Flag';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { destinations } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Destinations – Study, Work & Immigration Worldwide',
  description:
    'Explore study, work, visitor and immigration options for Canada, Australia, the UK, the USA, New Zealand, Europe and other countries with CanVision Immigration & Consultancy.',
  alternates: { canonical: '/destinations' },
  openGraph: { url: '/destinations' },
};

const countryParam: Record<string, string> = {
  canada: 'Canada', australia: 'Australia', uk: 'United Kingdom', usa: 'United States',
  'new-zealand': 'New Zealand', europe: 'Europe', 'other-countries': 'Other Countries',
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero crumb="Destinations" title={<>Explore Your Opportunities <span className="text-red">Around the World</span></>} text="The world is full of opportunities. CanVision Immigration & Consultancy provides personalized guidance for individuals exploring education, employment, travel and immigration pathways across different countries." />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => <DestinationCard key={d.slug} d={d} />)}
            <div className="reveal flex flex-col justify-center gap-3 rounded-[1.25rem] bg-navy p-7 text-white">
              <Icon name="compass" className="h-10 w-10 text-red" />
              <p className="font-display text-3xl font-extrabold uppercase leading-none">Your Destination. Your Dreams. Our Guidance.</p>
            </div>
          </div>

          <div className="mt-12 flex gap-4 rounded-2xl border-l-4 border-red bg-mist p-6">
            <Icon name="shield" className="h-7 w-7 shrink-0 text-navy" />
            <p className="text-muted"><strong className="text-navy">Every country is different.</strong> Visa categories, eligibility and requirements differ between countries and visa types, and they can change at any time. The information below is a general overview only. Always check the official government website, linked in each section, for current rules.</p>
          </div>
        </div>
      </section>

      <section className="bg-mist pb-20">
        <div className="container-x flex flex-col gap-8">
          {destinations.map((d) => (
            <article key={d.slug} id={d.slug} className="card reveal grid scroll-mt-32 overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
              <Photo src={d.image} alt={d.imageAlt} className="min-h-56 lg:min-h-full" sizes="(min-width: 1024px) 45vw, 100vw">
                <Flag code={d.flag} className="h-20 w-40" />
              </Photo>
              <div className="flex flex-col gap-5 p-7 md:p-10">
                <div className="flex items-center gap-4">
                  <Flag code={d.flag} className="h-8 w-16 shrink-0" />
                  <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] font-extrabold uppercase leading-none text-navy">{d.name}</h2>
                </div>
                <p className="text-lg text-muted">{d.intro}</p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 text-ink"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-red" strokeWidth={2.6} />{p}</li>
                  ))}
                </ul>
                {d.official && (
                  <div className="rounded-xl bg-mist p-4 text-sm">
                    <p className="font-semibold text-navy">Official government information:</p>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {d.official.map((o) => (
                        <li key={o.href}><a href={o.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-red-700 underline hover:text-red">{o.label}<Icon name="external" className="h-3.5 w-3.5" /></a></li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <Link href={`/contact?country=${encodeURIComponent(countryParam[d.slug])}#enquiry`} className="btn btn-red">Ask About {d.slug === 'other-countries' ? 'Another Country' : d.name}</Link>
                  <Link href="/appointment" className="btn text-navy ring-2 ring-line hover:ring-navy">Book Consultation</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABand title="Your Destination. Your Dreams. Our Guidance." />
    </>
  );
}
