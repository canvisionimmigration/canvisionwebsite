import Link from 'next/link';
import type { Service } from '@/lib/content';
import Icon from './Icon';

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card reveal group flex flex-col gap-4 p-7 transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-white transition group-hover:bg-red">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="font-display text-2xl font-bold uppercase text-navy">{service.title}</h3>
      <p className="text-muted">{service.summary}</p>
      <p className="font-script text-lg text-red">{service.tagline}</p>
      <Link href={`/services#${service.slug}`} className="mt-auto inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider text-navy hover:text-red" aria-label={`Learn more about ${service.title}`}>
        Learn More <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </article>
  );
}
