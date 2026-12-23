import Link from 'next/link';
import type { Destination } from '@/lib/content';
import Flag from './Flag';
import Icon from './Icon';
import Photo from './Photo';

export default function DestinationCard({ d, href }: { d: Destination; href?: string }) {
  return (
    <article className="card reveal group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Photo src={d.image} alt={d.imageAlt} className="aspect-[16/9]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw">
        <Flag code={d.flag} className="h-14 w-28 float-y" />
      </Photo>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <Flag code={d.flag} className="h-5 w-10 shrink-0" />
          <h3 className="font-display text-2xl font-bold uppercase leading-none text-navy">{d.name}</h3>
        </div>
        <p className="text-[0.97rem] text-muted">{d.blurb}</p>
        <Link href={href || (d.slug === 'other-countries' ? '/destinations#other-countries' : `/destinations/${d.slug}`)} className="mt-auto inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider text-navy hover:text-red" aria-label={`Explore more about ${d.name}`}>
          Explore More <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
