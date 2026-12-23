import Image from 'next/image';

// Shows a real photo when `src` is set. Until photos are added, it shows a
// branded illustration so the layout never has a broken image.
export default function Photo({ src, alt, children, className = '', sizes = '(min-width: 1024px) 33vw, 100vw' }: { src?: string; alt: string; children?: React.ReactNode; className?: string; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden bg-navy ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,var(--color-navy-600),var(--color-navy)_60%)]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeOpacity="0.1">
              <circle cx="320" cy="120" r="150" /><ellipse cx="320" cy="120" rx="70" ry="150" /><path d="M170 120h300M180 60h280M180 180h280" />
            </g>
            <path d="M-20 200 C 120 60, 260 40, 420 80" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 7" />
          </svg>
          <div className="absolute inset-0 grid place-items-center">{children}</div>
        </div>
      )}
    </div>
  );
}
