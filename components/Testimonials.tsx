import { testimonials } from '@/lib/site';
import SectionHeading from './SectionHeading';

// Shows genuine testimonials from lib/site.ts.
// When the list is empty: hidden on the live site, and a clearly-marked
// sample appears only during local development (npm run dev).
export default function Testimonials() {
  const isDev = process.env.NODE_ENV === 'development';
  const items = testimonials.length
    ? testimonials
    : isDev
      ? [
          { name: 'SAMPLE – Client name', detail: 'Development placeholder only', quote: 'Replace this with a genuine client review in lib/site.ts. This sample is never shown on the live website.' },
          { name: 'SAMPLE – Client name', detail: 'Development placeholder only', quote: 'Only publish reviews from real clients who have given permission.' },
        ]
      : [];
  if (!items.length) return null;

  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow="Client stories" title="What our clients say" center />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <figure key={i} className="card reveal flex flex-col gap-4 p-7">
              <span className="font-display text-6xl leading-none text-red" aria-hidden="true">“</span>
              <blockquote className="-mt-6 text-lg text-ink">{t.quote}</blockquote>
              <figcaption className="mt-auto">
                <span className="block font-bold text-navy">{t.name}</span>
                <span className="text-sm text-muted">{t.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
