export default function SectionHeading({ eyebrow, title, text, center = false, id }: { eyebrow?: string; title: React.ReactNode; text?: React.ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`mb-10 flex max-w-3xl flex-col gap-3 md:mb-12 ${center ? 'mx-auto items-center text-center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id} className="h-section">{title}</h2>
      {text && <p className="text-lg text-muted">{text}</p>}
    </div>
  );
}
