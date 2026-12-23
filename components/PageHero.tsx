import Link from 'next/link';
import FlightPaths from './FlightPaths';

export default function PageHero({ crumb, title, text, children }: { crumb: string; title: React.ReactNode; text?: string; children?: React.ReactNode }) {
  return (
    <section className="scanlines relative overflow-hidden bg-[#050f2b] text-white">
      <div className="aurora" aria-hidden="true" />
      <div className="grid-floor" aria-hidden="true" />
      <FlightPaths />
      <div className="container-x relative pb-16 pt-32 md:pb-24 md:pt-40">
        <nav aria-label="Breadcrumb" className="enter mb-4 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2 text-red">/</span>
          <span aria-current="page" className="text-white/90">{crumb}</span>
        </nav>
        <h1 className="enter enter-2 max-w-4xl font-display text-[clamp(2.5rem,6.5vw,4.6rem)] font-extrabold uppercase leading-[0.95]">{title}</h1>
        {text && <p className="enter enter-3 mt-5 max-w-2xl text-lg text-white/80">{text}</p>}
        {children}
      </div>
      <div className="neon-line" aria-hidden="true" />
    </section>
  );
}
