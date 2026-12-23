import Link from 'next/link';
import { site, telHref } from '@/lib/site';
import FlightPaths from './FlightPaths';
import Icon from './Icon';

export default function CTABand({ title = "Let's Plan Your International Future Together!", button = 'Book Free Consultation', href = '/appointment' }: { title?: string; button?: string; href?: string }) {
  return (
    <section className="grid-dots relative overflow-hidden bg-[#050f2b] text-white">
      <div className="aurora" aria-hidden="true" />
      <FlightPaths />
      <div className="container-x relative flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-script text-2xl text-white/90">{site.tagline}</p>
          <h2 className="mt-2 max-w-2xl font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold uppercase leading-none">{title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={href} className="btn btn-red">{button}</Link>
          <a href={telHref} className="btn btn-outline text-white"><Icon name="phone" className="h-5 w-5" />Call Now</a>
        </div>
      </div>
    </section>
  );
}
