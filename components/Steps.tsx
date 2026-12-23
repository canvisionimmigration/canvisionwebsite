import { steps } from '@/lib/content';

export default function Steps() {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="reveal relative flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-red">Step {i + 1}</span>
          <span className="absolute right-5 top-3 font-display text-6xl font-extrabold leading-none text-navy/8" aria-hidden="true">{i + 1}</span>
          <h3 className="font-display text-2xl font-bold uppercase text-navy">{s.title}</h3>
          <p className="text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
