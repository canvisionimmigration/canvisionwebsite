// Decorative globe lines and dashed flight routes used behind navy sections.
export default function FlightPaths({ plane = false }: { plane?: boolean }) {
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#fff" strokeOpacity="0.07">
          <circle cx="980" cy="250" r="330" />
          <ellipse cx="980" cy="250" rx="150" ry="330" />
          <ellipse cx="980" cy="250" rx="260" ry="330" />
          <path d="M650 250h660M680 120h600M680 380h600" />
        </g>
        <g fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="5 9">
          <path d="M-60 380 C 300 80, 760 40, 1300 140" />
          <path d="M-60 470 C 380 260, 820 280, 1300 380" strokeOpacity="0.1" />
        </g>
        <g fill="#D71920">
          <circle cx="180" cy="260" r="4" /><circle cx="640" cy="98" r="4" /><circle cx="1040" cy="112" r="4" />
        </g>
      </svg>
      {plane && (
        <svg className="plane-fly pointer-events-none absolute left-0 top-0 h-9 w-9 text-white/70" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" />
        </svg>
      )}
    </>
  );
}
